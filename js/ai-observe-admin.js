/* ============================================================
   AI 听评课 · 管理员模块
   任务管理列表 / 发布·编辑任务 / 任务详情(KPI+3 Tab) / 报课详情 /
   评价量规管理 / 量规搭建器
   依赖 window.AIO（ai-observe.js）
   ============================================================ */
(function () {
  'use strict';
  var AIO = window.AIO;
  if (!AIO) return;
  var esc = AIO.esc, icon = AIO.icon;

  /* ---------------- 数据看板（整体看板 + 任务看板） ---------------- */
  // 跨全部任务的聚合统计
  AIO.dashboardStats = function () {
    var s = { tasks: 0, ongoing: 0, ended: 0, notstarted: 0, people: 0, peopleTotal: 0, sessions: 0, reviewCount: 0, reviewTotal: 0 };
    AIO.tasks.forEach(function (t) {
      s.tasks++;
      if (t.status === 'ongoing') s.ongoing++;
      else if (t.status === 'ended') s.ended++;
      else if (t.status === 'notstarted') s.notstarted++;
      var rs = AIO.reportStats(t);
      s.people += rs.people; s.peopleTotal += rs.peopleTotal; s.sessions += rs.sessions;
      s.reviewCount += t.reviewCount || 0; s.reviewTotal += t.reviewTotal || 0;
    });
    s.reportRate = s.peopleTotal ? Math.round(s.people / s.peopleTotal * 100) : 0;
    s.reviewRate = s.reviewTotal ? Math.round(s.reviewCount / s.reviewTotal * 100) : 0;
    var scored = AIO.courses.filter(function (c) { return c.score != null; });
    s.avgScore = scored.length ? Math.round(scored.reduce(function (a, c) { return a + c.score; }, 0) / scored.length * 10) / 10 : 0;
    return s;
  };

  AIO.dashTab = 'overall';   // 'overall' | 'task'
  AIO.dashTaskId = null;
  function dashStat(label, value, sub) {
    return '<div class="aio-ovstat"><span class="aio-ovstat-l">' + esc(label) + '</span><b class="aio-ovstat-v">' + esc(value) + '</b><i class="aio-ovstat-s">' + esc(sub) + '</i></div>';
  }
  AIO.register('aio-admin-dashboard', {
    render: function () {
      var subtabs = '<div class="aio-subtabs">' +
        '<button class="' + (AIO.dashTab === 'overall' ? 'on' : '') + '" data-act="dashtab" data-tab="overall">整体看板</button>' +
        '<button class="' + (AIO.dashTab === 'task' ? 'on' : '') + '" data-act="dashtab" data-tab="task">任务看板</button>' +
      '</div>';
      var body;
      if (AIO.dashTab === 'overall') {
        var s = AIO.dashboardStats();
        var stats = '<div class="aio-ovstats">' +
          dashStat('听评课任务', s.tasks + ' 个', '进行中 ' + s.ongoing + ' · 已结束 ' + s.ended + ' · 未开始 ' + s.notstarted) +
          dashStat('整体报课完成率', s.reportRate + '%', s.people + '/' + s.peopleTotal + ' 人 · ' + s.sessions + ' 节') +
          dashStat('整体评课完成率', s.reviewRate + '%', s.reviewCount + '/' + s.reviewTotal + ' 条') +
          dashStat('平均综合评分', s.avgScore || '—', '已评分课程均值') +
        '</div>';
        body = stats + '<div id="aioDashOverall" class="aio-dataov"></div>';
      } else {
        var cur = AIO.dashTaskId || (AIO.tasks[0] && AIO.tasks[0].id);
        var opts = AIO.tasks.map(function (t) {
          return '<option value="' + esc(t.id) + '"' + (t.id === cur ? ' selected' : '') + '>' + esc(t.name) + '</option>';
        }).join('');
        body = '<div class="aio-toolbar"><div class="aio-filters">' +
          field('选择任务', '<select class="aio-input" id="aioDashTaskSel">' + opts + '</select>') +
          '</div></div><div id="aioDashTask" class="aio-dataov"></div>';
      }
      return '<div class="aio-page">' + AIO.backBar('数据看板') + '<div class="aio-panel">' + subtabs + body + '</div></div>';
    },
    mount: function () {
      if (AIO.dashTab === 'overall') {
        if (AIO.renderDashboardOverall) AIO.renderDashboardOverall('aioDashOverall');
      } else {
        var t = AIO.taskById(AIO.dashTaskId) || AIO.tasks[0];
        AIO.dashTaskId = t && t.id;
        if (AIO.renderDataOverview) AIO.renderDataOverview('aioDashTask', t);
      }
    }
  });

  /* ---------------- 听评课任务管理列表 ---------------- */
  AIO.register('aio-admin-tasks', {
    render: function () {
      var rows = AIO.tasks.map(function (t) {
        var ops = AIO.lk('task-detail', '详情', { id: t.id });
        ops += AIO.lk('task-edit', '编辑', { id: t.id });
        if (t.status !== 'notstarted') ops += AIO.lk('task-export', '导出', { id: t.id });
        return '<tr>' +
          '<td class="aio-checkcell"><input type="checkbox" class="aio-tk-cb" value="' + t.id + '"></td>' +
          '<td><div class="aio-cell-title">' + esc(t.name) + '</div></td>' +
          '<td class="aio-muted">' + esc(t.start) + '</td><td class="aio-muted">' + esc(t.end) + '</td>' +
          '<td>' + esc(t.publisher) + '</td><td class="aio-muted">' + esc(t.publishTime) + '</td>' +
          '<td>' + AIO.reportStats(t).sessions + ' 节</td><td>' + t.reviewCount + ' 条</td>' +
          '<td>' + AIO.statusTag(t.status) + '</td>' +
          '<td class="aio-ops">' + ops + '</td>' +
        '</tr>';
      }).join('');
      return '<div class="aio-page">' +
        AIO.backBar('听评课任务管理') +
        '<div class="aio-panel">' +
          '<div class="aio-toolbar"><div class="aio-filters">' +
            field('任务名称', '<input class="aio-input" placeholder="搜索任务/发布人">') +
            field('状态', sel(['进行中', '未开始', '已结束'])) +
            field('起止时间', AIO.dateRange()) +
            field('发布人', '<input class="aio-input" placeholder="发布人">') +
            '<button class="aio-btn-ghost" data-act="noop">' + icon('search', 15) + '查询</button>' +
            '<button class="aio-btn-ghost" data-act="noop">我发布的</button>' +
          '</div>' +
          '<div class="aio-ops"><button class="aio-btn-ghost" data-act="batch-export">' + icon('export', 15) + '批量导出</button>' +
          '<button class="aio-btn-primary" data-act="go" data-view="aio-task-publish">' + icon('plus', 16) + '发布听评课任务</button></div></div>' +
          '<div class="aio-tablewrap"><table class="aio-table"><thead><tr>' +
            '<th class="aio-checkcell"><input type="checkbox" data-act="tk-all"></th>' +
            '<th>任务名称</th><th>开始时间</th><th>截止时间</th><th>发布人</th><th>发布时间</th><th>报课节数</th><th>评课条数</th><th>状态</th><th>操作</th>' +
          '</tr></thead><tbody>' + rows + '</tbody></table></div>' +
          '<div class="aio-pager"><span>共 ' + AIO.tasks.length + ' 条</span><div class="aio-pages"><button disabled>‹</button><button class="on">1</button><button disabled>›</button></div></div>' +
        '</div></div>';
    }
  });

  function field(l, inner) { return '<div class="aio-field"><label>' + esc(l) + '</label>' + inner + '</div>'; }
  function sel(arr, ph) { return '<select class="aio-input"><option value="">' + (ph || '全部') + '</option>' + arr.map(function (a) { return '<option>' + esc(a) + '</option>'; }).join('') + '</select>'; }

  /* ---------------- 发布 / 编辑任务 ---------------- */
  AIO.assignDraft = null;
  AIO._editLock = null; // null | 'ongoing' | 'ended'：编辑既有任务时的状态约束（v2 §2.1）
  function noticeBar(lock) {
    var msg = lock === 'ended'
      ? '该任务已结束：仅可修改「截止时间」，保存后任务将重新变为「进行中」。'
      : '该任务进行中：仅可延长截止时间、新增开课/评课老师及配对、修改任务说明；不可更换评价量表或删除已有配对。';
    return '<div class="aio-notice aio-notice-' + (lock === 'ended' ? 'warn' : 'info') + '">' + icon('bell', 16) + '<span>' + esc(msg) + '</span></div>';
  }
  AIO.register('aio-task-publish', {
    render: function (ctx) {
      var t = ctx.id ? AIO.taskById(ctx.id) : null;
      AIO.assignDraft = t ? JSON.parse(JSON.stringify(t.assign)) : [
        { teacher: '李慧', reviewers: ['周敏', '刘洋'], sessions: 0 },
        { teacher: '陈晓东', reviewers: ['周敏'], sessions: 0 }
      ];
      var lock = (t && (t.status === 'ongoing' || t.status === 'ended')) ? t.status : null;
      AIO._editLock = lock;
      var ended = lock === 'ended', ongoing = lock === 'ongoing';
      var nameRO = (ended || ongoing) ? ' readonly' : '';
      var startDis = (ended || ongoing) ? ' disabled' : '';
      var rubricDis = ended || ongoing;
      var descRO = ended ? ' readonly' : '';
      var switchDis = ended || ongoing;
      var submitLabel = t ? (ended ? '保存（恢复进行中）' : '保存修改') : '发布任务';
      return '<div class="aio-page aio-form">' +
        AIO.backBar(t ? '编辑听评课任务' : '发布听评课任务') +
        (lock ? noticeBar(lock) : '') +
        '<div class="aio-sheet">' +
          '<section class="aio-fsec"><h3>基础信息</h3>' +
            '<div class="aio-frow"><label><i class="aio-req">*</i>任务名称</label><input class="aio-input" value="' + esc(t ? t.name : '') + '" placeholder="请输入任务名称"' + nameRO + '></div>' +
            '<div class="aio-fcol2">' +
              '<div class="aio-frow"><label><i class="aio-req">*</i>开始时间</label><input class="aio-input" type="datetime-local"' + startDis + '></div>' +
              '<div class="aio-frow"><label><i class="aio-req">*</i>截止时间</label><input class="aio-input" type="datetime-local"></div>' +
            '</div>' +
            '<div class="aio-frow"><label><i class="aio-req">*</i>评价量表</label><button class="aio-picker' + (rubricDis ? ' is-disabled' : '') + '" data-act="' + (rubricDis ? 'noop' : 'pick-rubric') + '"><span class="' + (t ? '' : 'ph') + '">' + esc(t ? t.rubric : '选择评价量表') + '</span>' + icon('plus', 15) + '</button></div>' +
            '<div class="aio-frow"><label>任务说明</label><div class="aio-ta-wrap"><textarea class="aio-input" rows="3" id="aioTaskDesc" placeholder="任务说明（选填）"' + descRO + '></textarea><button class="aio-aibtn" data-act="ai-text" data-target="aioTaskDesc">' + icon('ai', 14) + 'AI 生成 / 润色</button></div></div>' +
          '</section>' +
          '<section class="aio-fsec"><h3>任务设置</h3>' +
            '<label class="aio-switchrow"><span>评课匿名<i>开启后评课老师身份对开课老师匿名</i></span><span class="aio-switch ' + (t && t.anonymous ? 'on' : '') + (switchDis ? ' is-disabled' : '') + '" data-act="' + (switchDis ? 'noop' : 'toggle-switch') + '"></span></label>' +
          '</section>' +
          '<section class="aio-fsec"><h3><i class="aio-req">*</i>开课教师与评课教师分配</h3>' + assignTable() + '</section>' +
        '</div>' +
        '<footer class="aio-formbar">' +
          '<button class="aio-btn-ghost" data-act="back">取消</button>' +
          (ended ? '' : '<button class="aio-btn-ghost" data-act="save-draft">存草稿</button>') +
          '<button class="aio-btn-primary" data-act="task-submit">' + submitLabel + '</button>' +
        '</footer></div>';
    }
  });

  function assignTable() {
    var lock = AIO._editLock;                       // null | 'ongoing' | 'ended'
    var delDisabled = lock === 'ended' || lock === 'ongoing'; // 已有配对不可删
    var addDisabled = lock === 'ended';             // 已结束不可新增
    var rows = AIO.assignDraft.map(function (a, i) {
      var revs = a.reviewers.map(function (r) {
        return delDisabled
          ? '<span class="aio-chip">' + esc(r) + '</span>'
          : '<span class="aio-chip aio-chip-rm" data-act="assign-rm-rev" data-i="' + i + '" data-name="' + esc(r) + '">' + esc(r) + ' ' + icon('close', 12) + '</span>';
      }).join('');
      return '<tr>' +
        '<td class="aio-checkcell"><input type="checkbox" class="aio-as-cb" value="' + i + '"></td>' +
        '<td>' + (i + 1) + '</td>' +
        '<td><b>' + esc(a.teacher) + '</b></td>' +
        '<td><div class="aio-revcell">' + revs + (addDisabled ? '' : '<button class="aio-link" data-act="assign-add-rev" data-i="' + i + '">添加</button>') + '</div></td>' +
        '<td class="aio-ops">' + (delDisabled ? '<span class="aio-muted">—</span>' : '<button class="aio-link danger" data-act="assign-rm-row" data-i="' + i + '">删除</button>') + '</td>' +
      '</tr>';
    }).join('');
    return '<div class="aio-assign">' +
      '<div class="aio-assign-h"><span>为每位开课教师分配评课教师（可批量）</span>' +
        (addDisabled ? '' : '<button class="aio-link" data-act="assign-batch">' + icon('plus', 14) + '批量设置评课教师</button>') + '</div>' +
      '<div class="aio-tablewrap"><table class="aio-table aio-assign-tb"><thead><tr>' +
        '<th class="aio-checkcell"><input type="checkbox" data-act="as-all"></th><th>序号</th><th>开课教师 *</th><th>评课教师 *</th><th>操作</th>' +
        '</tr></thead><tbody>' + rows + '</tbody></table></div>' +
      (addDisabled ? '' : '<button class="aio-addrow" data-act="assign-add-teacher">' + icon('plus', 15) + '添加开课教师</button>') +
    '</div>';
  }

  function rerenderAssign() {
    var host = document.querySelector('.aio-assign');
    if (host) host.outerHTML = assignTable();
  }

  /* ---------------- 任务详情 ---------------- */
  AIO.detailTab = 'report';
  AIO.register('aio-task-detail', {
    render: function (ctx) {
      var t = AIO.taskById(ctx.id) || AIO.tasks[0];
      AIO._detailTask = t;
      var st = AIO.reportStats(t);
      var kpis = '<div class="aio-kpis">' +
        kpiCard('基础信息', icon('book', 18), [
          ['任务名称', t.name], ['起止时间', t.start.slice(0, 10) + ' ~ ' + t.end.slice(0, 10)],
          ['评价量表', t.rubric], ['发布人', t.publisher], ['状态', null]
        ], AIO.statusTag(t.status)) +
        kpiCard('任务配置', icon('users', 18), [
          ['开课教师数', AIO.lk('assign-view', t.assign.length + ' 人', { id: t.id, role: 'open' })],
          ['评课教师数', AIO.lk('assign-view', countReviewers(t) + ' 人', { id: t.id, role: 'review' })],
          ['评课匿名', t.anonymous ? '是' : '否']
        ]) +
        kpiCard('进度', icon('chart', 18), [
          ['报课完成人数', st.people + ' / ' + st.peopleTotal + ' 人'],
          ['报课节数', st.sessions + ' 节'],
          ['评课进度', t.reviewCount + ' / ' + t.reviewTotal + ' 条']
        ]) +
      '</div>';
      var tabs = '<div class="aio-subtabs">' +
        tb('report', '报课跟进') + tb('review', '评课跟进') + tb('data', '数据概览') + '</div>';
      var body;
      if (AIO.detailTab === 'report') body = reportFollow(t);
      else if (AIO.detailTab === 'review') body = reviewFollow(t);
      else body = '<div id="aioDataOverview" class="aio-dataov"></div>';
      return '<div class="aio-page">' + AIO.backBar('听评课任务详情', t.name) + kpis + tabs + '<div class="aio-detailbody">' + body + '</div></div>';
    },
    mount: function () {
      if (AIO.detailTab === 'data' && AIO.renderDataOverview) AIO.renderDataOverview('aioDataOverview', AIO._detailTask);
    }
  });
  function tb(k, label) { return '<button class="' + (AIO.detailTab === k ? 'on' : '') + '" data-act="detailtab" data-tab="' + k + '">' + esc(label) + '</button>'; }
  function countReviewers(t) {
    var s = {};
    t.assign.forEach(function (a) { a.reviewers.forEach(function (r) { s[r] = 1; }); });
    return Object.keys(s).length;
  }
  function kpiCard(title, ic, rows, extra) {
    var body = rows.map(function (r) {
      return '<div class="aio-kpi-row"><span>' + esc(r[0]) + '</span><b>' + (r[1] == null ? extra : r[1]) + '</b></div>';
    }).join('');
    return '<div class="aio-kpi"><div class="aio-kpi-h">' + ic + '<span>' + esc(title) + '</span></div><div class="aio-kpi-b">' + body + '</div></div>';
  }

  function reportFollow(t) {
    var st = AIO.reportStats(t);
    var cards = t.assign.map(function (a) {
      var name = a.teacher, cnt = a.sessions || 0;
      return '<div class="aio-rcard">' +
        '<div class="aio-rcard-l"><span class="aio-ava lg">' + esc(name.slice(-2)) + '</span><div><b>' + esc(name) + '</b><i>' + (cnt > 0 ? '已报课 ' + cnt + ' 节' : '<span class="aio-muted">未报课</span>') + '</i></div></div>' +
        (cnt > 0 ? '<button class="aio-link" data-act="report-detail" data-id="' + t.id + '" data-name="' + esc(name) + '">查看</button>' : '<button class="aio-link" data-act="urge-one" data-name="' + esc(name) + '">催办</button>') +
      '</div>';
    }).join('');
    return '<div class="aio-card"><div class="aio-card-h">已报课 ' + st.people + '/' + st.peopleTotal + ' 人<span class="aio-card-hx">共 ' + st.sessions + ' 节</span>' +
      '<div class="aio-card-hr"><input class="aio-input aio-input-sm" placeholder="搜索开课老师"><button class="aio-btn-ghost aio-btn-sm" data-act="unreported" data-id="' + t.id + '">未报课名单</button></div></div>' +
      '<div class="aio-card-b"><div class="aio-rcards">' + cards + '</div></div></div>';
  }

  function reviewFollow(t) {
    var rows = AIO.courses.filter(function (c) { return c.taskId === t.id; }).map(function (c) {
      return '<tr>' +
        '<td><div class="aio-cell-title">' + esc(c.name) + '</div></td>' +
        '<td>' + esc(c.teacher) + '</td><td class="aio-muted">' + esc(c.time) + '</td>' +
        '<td>' + esc(c.grade) + '</td><td>' + esc(c.subject) + '</td>' +
        '<td>' + (c.score != null ? '<b class="aio-score">' + c.score + '</b>' : '<span class="aio-muted">—</span>') + '</td>' +
        '<td>' + AIO.lk('review-progress', c.done + '/' + c.total, { id: c.id }) + '</td>' +
        '<td class="aio-ops">' + AIO.lk('open-report', '查看报告', { id: c.id }) + AIO.lk('urge-one', '催办', { name: c.teacher }) + '</td>' +
      '</tr>';
    }).join('');
    return '<div class="aio-card"><div class="aio-card-h">评课跟进' +
      '<div class="aio-card-hr"><input class="aio-input aio-input-sm" placeholder="课程名称/开课老师">' + sel(AIO.GRADES.slice(0, 6), '年级') + sel(AIO.SUBJECTS, '学科') +
      '<button class="aio-btn-ghost aio-btn-sm" data-act="urge-batch" data-id="' + t.id + '">' + icon('bell', 14) + '批量催办</button></div></div>' +
      '<div class="aio-tablewrap"><table class="aio-table"><thead><tr><th>课程名称</th><th>开课老师</th><th>开课时间</th><th>年级</th><th>学科</th><th>综合评分</th><th>评课进度</th><th>操作</th></tr></thead><tbody>' + rows + '</tbody></table></div></div>';
  }

  /* ---------------- 管理员·查看老师报课详情 ---------------- */
  AIO.register('aio-report-detail', {
    render: function (ctx) {
      var t = AIO.taskById(ctx.id) || AIO.tasks[0];
      var name = ctx.name || '李慧';
      var cards = AIO.courses.filter(function (c) { return c.taskId === t.id; }).slice(0, 2).map(function (c) {
        return '<button class="aio-ccard" data-act="course-detail" data-id="' + c.id + '">' +
          AIO.coverThumb(c) +
          '<div class="aio-ccard-b"><div class="aio-ccard-t">' + esc(c.name) + '</div>' +
          '<div class="aio-ccard-meta">' + esc(c.grade) + ' · ' + esc(c.subject) + '</div>' +
          '<div class="aio-ccard-m"><span>' + icon('clock', 13) + esc(c.time) + '</span></div></div></button>';
      }).join('');
      return '<div class="aio-page">' + AIO.backBar('老师报课详情', name + ' · ' + t.name) +
        '<div class="aio-cgrid">' + cards + '</div></div>';
    }
  });

  /* ---------------- 评价量规管理 ---------------- */
  AIO.rubricTab = 'builtin';
  AIO.register('aio-rubrics', {
    render: function () {
      var list = AIO.rubricTab === 'builtin' ? AIO.rubrics.builtin : AIO.rubrics.custom;
      var cards = list.map(function (r) {
        var groups = {};
        r.dims.forEach(function (d) { groups[d.group] = 1; });
        return '<div class="aio-rubcard">' +
          '<div class="aio-rubcard-h"><span class="aio-rubcard-ic">' + icon('rubric', 20) + '</span><div><b>' + esc(r.name) + '</b><i>' + esc(r.stage) + ' · ' + esc(r.subject) + ' · 评价人：' + esc(r.author) + '</i></div></div>' +
          '<div class="aio-rubcard-dims">' + Object.keys(groups).map(function (g) { return '<span class="aio-chip">' + esc(g) + '</span>'; }).join('') + '</div>' +
          '<div class="aio-rubcard-f"><span class="aio-muted">' + r.dims.length + ' 个维度 · 被引用 ' + r.used + ' 次</span><div class="aio-ops">' +
            AIO.lk('rubric-preview', '预览', { id: r.id }) +
            (AIO.rubricTab === 'custom' ? AIO.lk('go', '编辑', { view: 'aio-rubric-create', id: r.id }) : AIO.lk('rubric-copy', '复制为自定义', { id: r.id })) +
          '</div></div></div>';
      }).join('');
      return '<div class="aio-page">' + AIO.backBar('评价量规管理') +
        '<div class="aio-panel">' +
          '<div class="aio-subtabs">' +
            '<button class="' + (AIO.rubricTab === 'builtin' ? 'on' : '') + '" data-act="rubrictab" data-tab="builtin">系统内置量规</button>' +
            '<button class="' + (AIO.rubricTab === 'custom' ? 'on' : '') + '" data-act="rubrictab" data-tab="custom">自定义量规</button>' +
          '</div>' +
          '<div class="aio-toolbar"><div class="aio-filters">' +
            field('量规名称', '<input class="aio-input" placeholder="名称/评价人">') +
            field('适用学段', sel(AIO.STAGES)) +
            field('适用学科', sel(AIO.SUBJECTS)) +
            '<button class="aio-btn-ghost" data-act="noop">' + icon('search', 15) + '查询</button>' +
          '</div><button class="aio-btn-primary" data-act="go" data-view="aio-rubric-create">' + icon('plus', 16) + '新建自定义量规</button></div>' +
          '<div class="aio-rubgrid">' + cards + '</div>' +
        '</div></div>';
    }
  });

  /* ---------------- 量规搭建器 ---------------- */
  AIO.builderComps = null;
  AIO.builderSel = 0;
  var COMP_LIB = [
    { type: 'title', label: '标题', ic: 'book' },
    { type: 'text', label: '单行文本', ic: 'edit' },
    { type: 'textarea', label: '多行文本', ic: 'file' },
    { type: 'score', label: '评分', ic: 'star' },
    { type: 'choice', label: '多项选择', ic: 'check' },
    { type: 'select', label: '下拉选择', ic: 'layers' }
  ];
  function defaultComp(type) {
    var base = { id: 'c' + Math.floor(performance.now() * 1000 % 1e7), type: type, name: '', weight: 5, style: 'star', options: ['选项一', '选项二', '选项三'], multi: false };
    var names = { title: '维度标题', text: '单行文本题', textarea: '多行文本题', score: '评分项', choice: '多项选择题', select: '下拉选择题' };
    base.name = names[type];
    return base;
  }
  var SCORE_STYLES = [['star', '星级'], ['number', '数字输入'], ['slider', '滑块'], ['level', '等级'], ['tenpoint', '十分制']];
  function scoreStyleLabel(s) { for (var i = 0; i < SCORE_STYLES.length; i++) if (SCORE_STYLES[i][0] === s) return SCORE_STYLES[i][1]; return '星级'; }
  // 搭建器画布里评分组件的只读预览（按 style 展示）
  function scorePreview(c) {
    var style = c.style || 'star';
    if (style === 'number') return '<div class="aio-scnum"><input class="aio-input aio-scnum-in" type="number" disabled placeholder="0"><span class="aio-scnum-suffix">/ ' + c.weight + ' 分</span></div>';
    if (style === 'slider') return '<div class="aio-scslider"><input type="range" class="aio-range" min="0" max="100" value="40" disabled><span class="aio-scslider-v">40%</span></div>';
    if (style === 'level') return '<div class="aio-sclevels">' + ['优秀', '良好', '合格', '待改进'].map(function (l) { return '<button class="aio-sclevel" disabled>' + esc(l) + '</button>'; }).join('') + '</div>';
    if (style === 'tenpoint') { var b = ''; for (var n = 1; n <= 10; n++) b += '<button class="aio-scnumbtn" disabled>' + n + '</button>'; return '<div class="aio-scnums">' + b + '</div>'; }
    var s = ''; for (var k = 0; k < 5; k++) s += icon('star', 18); return '<div class="aio-stars dim">' + s + '</div>';
  }
  AIO.register('aio-rubric-create', {
    render: function (ctx) {
      if (!AIO.builderComps) {
        AIO.builderComps = [
          defaultComp('title'), defaultComp('score'), defaultComp('score'), defaultComp('textarea')
        ];
        AIO.builderComps[0].name = '教学设计与内容';
        AIO.builderComps[1].name = '教学目标分析'; AIO.builderComps[1].weight = 20;
        AIO.builderComps[2].name = '教学环节分析'; AIO.builderComps[2].weight = 20;
        AIO.builderComps[3].name = '教学模式分析（主观）';
      }
      var lib = COMP_LIB.map(function (c) { return '<button class="aio-libitem" data-act="bd-add" data-type="' + c.type + '">' + icon(c.ic, 16) + esc(c.label) + '</button>'; }).join('');
      return '<div class="aio-page aio-builder">' + AIO.backBar('新建自定义量规') +
        '<div class="aio-bd">' +
          '<aside class="aio-bd-lib"><h4>组件库</h4>' + lib + '<p class="aio-bd-tip">点击组件添加到画布</p></aside>' +
          '<div class="aio-bd-canvas"><div class="aio-bd-meta">' +
            '<div class="aio-frow"><label><i class="aio-req">*</i>量规名称</label><input class="aio-input" placeholder="请输入量规名称"></div>' +
            '<div class="aio-fcol3">' +
              metaPick('适用学段', '通用') + metaPick('适用年级', '通用') + metaPick('适用学科', '通用') +
            '</div></div>' +
            '<div class="aio-bd-list" id="aioBdList">' + renderCanvas() + '</div>' +
          '</div>' +
          '<aside class="aio-bd-prop" id="aioBdProp">' + renderProp() + '</aside>' +
        '</div>' +
        '<footer class="aio-formbar"><button class="aio-btn-ghost" data-act="back">取消</button><button class="aio-btn-primary" data-act="bd-save">保存量规</button></footer>' +
      '</div>';
    }
  });
  function metaPick(label, val) {
    return '<div class="aio-frow"><label><i class="aio-req">*</i>' + esc(label) + '</label><button class="aio-picker sm" data-act="noop"><span>' + esc(val) + '</span>' + icon('plus', 14) + '</button></div>';
  }
  function renderCanvas() {
    if (!AIO.builderComps.length) return '<div class="aio-bd-empty">从左侧添加组件</div>';
    return AIO.builderComps.map(function (c, i) {
      return '<div class="aio-bd-comp ' + (i === AIO.builderSel ? 'sel' : '') + '" data-act="bd-sel" data-i="' + i + '">' +
        '<div class="aio-bd-comp-h"><span class="aio-bd-type">' + typeLabel(c.type) + (c.type === 'score' ? ' · ' + scoreStyleLabel(c.style) + ' · 分值 ' + c.weight + ' 分' : '') + '</span>' +
        '<button class="aio-link danger" data-act="bd-del" data-i="' + i + '">删除</button></div>' +
        '<div class="aio-bd-comp-b">' + compPreview(c) + '</div></div>';
    }).join('');
  }
  function typeLabel(t) { return ({ title: '标题', text: '单行文本', textarea: '多行文本', score: '评分', choice: '多项选择', select: '下拉选择' })[t]; }
  function compPreview(c) {
    if (c.type === 'title') return '<h4 class="aio-bd-title">' + esc(c.name) + '</h4>';
    if (c.type === 'text') return '<div class="aio-bd-q">' + esc(c.name) + '</div><input class="aio-input" disabled placeholder="单行文本作答">';
    if (c.type === 'textarea') return '<div class="aio-bd-q">' + esc(c.name) + '</div><textarea class="aio-input" disabled rows="2" placeholder="多行文本作答"></textarea>';
    if (c.type === 'score') return '<div class="aio-bd-q">' + esc(c.name) + '</div>' + scorePreview(c);
    if (c.type === 'choice') return '<div class="aio-bd-q">' + esc(c.name) + (c.multi ? '（多选）' : '（单选）') + '</div>' + c.options.map(function (o) { return '<label class="aio-bd-opt"><input type="' + (c.multi ? 'checkbox' : 'radio') + '" disabled>' + esc(o) + '</label>'; }).join('');
    if (c.type === 'select') return '<div class="aio-bd-q">' + esc(c.name) + '</div><select class="aio-input" disabled><option>请选择</option>' + c.options.map(function (o) { return '<option>' + esc(o) + '</option>'; }).join('') + '</select>';
    return '';
  }
  function renderProp() {
    var c = AIO.builderComps[AIO.builderSel];
    if (!c) return '<h4>属性</h4><p class="aio-muted">请选择画布中的组件</p>';
    var html = '<h4>组件属性 · ' + typeLabel(c.type) + '</h4>' +
      '<div class="aio-frow"><label>名称 / 题干</label><input class="aio-input" data-bdprop="name" value="' + esc(c.name) + '"></div>';
    if (c.type === 'score') html += '<div class="aio-frow"><label>评分方式</label><select class="aio-input" data-bdprop="style">' +
      SCORE_STYLES.map(function (o) { return '<option value="' + o[0] + '"' + ((c.style || 'star') === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') +
      '</select></div>' +
      '<div class="aio-frow"><label>分值（分）</label><input class="aio-input" type="number" data-bdprop="weight" value="' + c.weight + '"></div><p class="aio-muted">所有评分项分值合计应为 100 分；分值即该项满分，得分=评分比例×分值</p>';
    if (c.type === 'choice') html += '<label class="aio-switchrow"><span>允许多选</span><span class="aio-switch ' + (c.multi ? 'on' : '') + '" data-act="bd-multi"></span></label>';
    if (c.type === 'choice' || c.type === 'select') {
      html += '<div class="aio-frow"><label>选项</label><div class="aio-bd-opts">' +
        c.options.map(function (o, i) { return '<div class="aio-bd-optrow"><input class="aio-input" data-bdopt="' + i + '" value="' + esc(o) + '"><button class="aio-link danger" data-act="bd-opt-del" data-i="' + i + '">' + icon('close', 13) + '</button></div>'; }).join('') +
        '</div><button class="aio-link" data-act="bd-opt-add">' + icon('plus', 13) + '添加选项</button></div>';
    }
    return html;
  }

  /* ---------------- 弹窗：分配查看 / 未报课名单 / 评课进度 / 批量催办 / 批量设置 ---------------- */
  AIO.openAssignmentView = function (taskId, role) {
    var t = AIO.taskById(taskId) || AIO.tasks[0];
    var rows = t.assign.map(function (a, i) {
      return '<tr><td>' + (i + 1) + '</td><td><b>' + esc(a.teacher) + '</b></td><td>' + a.reviewers.map(function (r) { return '<span class="aio-chip">' + esc(r) + '</span>'; }).join('') + '</td></tr>';
    }).join('');
    AIO.modal({
      title: '开课教师与评课教师分配', size: 'md', footer: null,
      body: '<div class="aio-tablewrap"><table class="aio-table"><thead><tr><th>序号</th><th>开课教师</th><th>评课教师</th></tr></thead><tbody>' + rows + '</tbody></table></div>'
    });
  };
  // 导出模板预览（v2 §7 / 决策：批量导出为「单工作簿多 Sheet」，所选任务合并，明细行含「所属任务」列）
  AIO.openExportPreview = function (scope, taskId) {
    var t = taskId ? AIO.taskById(taskId) : null;
    var batch = scope === 'batch';
    // 批量：所有所选任务合并到同一工作簿；基础信息每任务 1 行，明细行加「所属任务」列
    var pre = batch ? '所属任务、' : '';
    var sheets = [
      ['基础信息', batch ? '每任务 1 行' : '1 行', pre + '任务名称、起止时间、评价量表、发布人、状态、评课匿名、开课/评课人数'],
      ['报课明细', '每节课 1 行', pre + '开课老师、课程名称、学段/年级/学科、课堂时间、AI分析状态、AI评分、综合评分'],
      ['评课明细', '每条评价 1 行', pre + '课程、开课老师、评课老师、各打分项得分、总分、提交时间'],
      ['汇总', batch ? '按任务 / 按维度' : '按课 / 按维度', pre + '综合评分、各维度均分、报课完成率、评课完成率']
    ];
    var rows = sheets.map(function (s) { return '<tr><td><b>' + esc(s[0]) + '</b></td><td class="aio-muted">' + esc(s[1]) + '</td><td>' + esc(s[2]) + '</td></tr>'; }).join('');
    AIO.modal({
      title: batch ? '批量导出预览' : '导出预览', size: 'md',
      body: '<p class="aio-muted aio-mb">' + (batch ? '所选任务将<b>合并导出为一个工作簿</b>（多 Sheet，明细按「所属任务」列区分）' : '任务「' + esc(t ? t.name : '') + '」将导出为一个工作簿') + '，包含以下 Sheet：</p>' +
        '<div class="aio-tablewrap"><table class="aio-table"><thead><tr><th>Sheet</th><th>粒度</th><th>主要字段</th></tr></thead><tbody>' + rows + '</tbody></table></div>',
      footer: '<button class="aio-btn-ghost" data-act="modal-close">取消</button><button class="aio-btn-primary" data-act="modal-toast" data-msg="已导出 Excel 工作簿（演示）">确认导出</button>'
    });
  };
  AIO.openUnreportedList = function (taskId) {
    var t = AIO.taskById(taskId) || AIO.tasks[0];
    var names = t.assign.filter(function (a) { return !(a.sessions > 0); }).map(function (a) { return a.teacher; });
    if (!names.length) names = AIO.allTeachers().slice(3, 5);
    var rows = names.map(function (n) { return '<label class="aio-nameitem"><input type="checkbox" class="aio-un-cb" value="' + esc(n) + '"><span class="aio-ava">' + esc(n.slice(-2)) + '</span>' + esc(n) + '</label>'; }).join('');
    AIO.modal({
      title: '未报课名单（' + names.length + ' 人）', size: 'md',
      body: '<div class="aio-toolbar"><label class="aio-checkall"><input type="checkbox" data-act="un-all">全选</label><button class="aio-btn-ghost aio-btn-sm" data-act="un-export">' + icon('export', 14) + '导出名单</button></div><div class="aio-namelist grid">' + rows + '</div>',
      footer: '<button class="aio-btn-ghost" data-act="modal-close">取消</button><button class="aio-btn-primary" data-act="modal-toast" data-msg="已发送催办通知">批量催办</button>'
    });
  };
  AIO.openReviewProgress = function (courseId) {
    var c = AIO.courseById(courseId) || AIO.courses[0];
    var t = AIO.taskById(c.taskId);
    var assign = t.assign.filter(function (a) { return a.teacher === c.teacher; })[0];
    var reviewers = assign ? assign.reviewers : ['周敏', '刘洋'];
    var done = reviewers.slice(0, c.done), undone = reviewers.slice(c.done);
    AIO.modal({
      title: '评课进度（' + c.done + '/' + c.total + '）', size: 'sm', footer: null,
      body: '<div class="aio-progcol"><h5 class="t-ok">已评课</h5><div class="aio-namelist">' + (done.length ? done.map(nameItem).join('') : '<p class="aio-muted">暂无</p>') + '</div>' +
        '<h5 class="t-warn">未评课</h5><div class="aio-namelist">' + (undone.length ? undone.map(nameItem).join('') : '<p class="aio-muted">全部完成</p>') + '</div></div>'
    });
  };
  function nameItem(n) { return '<div class="aio-nameitem"><span class="aio-ava">' + esc(n.slice(-2)) + '</span>' + esc(n) + '</div>'; }

  AIO.openUrgeBatch = function (taskId) {
    var t = AIO.taskById(taskId) || AIO.tasks[0];
    var rows = AIO.courses.filter(function (c) { return c.taskId === t.id && c.done < c.total; }).map(function (c) {
      var tt = AIO.taskById(c.taskId);
      var assign = tt.assign.filter(function (a) { return a.teacher === c.teacher; })[0];
      var und = (assign ? assign.reviewers : ['周敏']).slice(c.done);
      return '<tr><td class="aio-checkcell"><input type="checkbox" class="aio-urge-cb"></td><td>' + esc(c.name) + '</td><td>' + esc(c.teacher) + '</td><td>' + und.map(function (n) { return '<span class="aio-chip">' + esc(n) + '</span>'; }).join('') + '</td></tr>';
    }).join('');
    AIO.modal({
      title: '批量催办评课', size: 'md',
      body: '<p class="aio-muted aio-mb">以下课程仍有评课老师未完成评课：</p><div class="aio-tablewrap"><table class="aio-table"><thead><tr><th class="aio-checkcell"><input type="checkbox" data-act="urge-all"></th><th>课程</th><th>开课老师</th><th>未评课老师</th></tr></thead><tbody>' + rows + '</tbody></table></div>',
      footer: '<button class="aio-btn-ghost" data-act="modal-close">取消</button><button class="aio-btn-primary" data-act="modal-toast" data-msg="已批量发送催办">发送催办</button>'
    });
  };

  AIO.openBatchReviewers = function () {
    var sel = [].slice.call(document.querySelectorAll('.aio-as-cb:checked'));
    var n = sel.length || AIO.assignDraft.length;
    AIO.openPeoplePicker('批量为 ' + n + ' 位开课教师设置评课教师（可多选）', function (people) {
      var excluded = false;
      AIO.assignDraft.forEach(function (a, i) {
        if (sel.length && sel.map(function (c) { return +c.value; }).indexOf(i) < 0) return;
        people.forEach(function (p) { if (p === a.teacher) { excluded = true; return; } if (a.reviewers.indexOf(p) < 0) a.reviewers.push(p); });
      });
      rerenderAssign();
      AIO.toast(excluded ? '已批量设置（已排除自评）' : '已批量设置评课教师');
    });
  };

  /* ---------------- 管理员事件分发（被 onClick default 调用） ---------------- */
  AIO.adminAction = function (act, el, e) {
    var id = el.getAttribute('data-id');
    switch (act) {
      case 'detailtab': AIO.detailTab = el.getAttribute('data-tab'); AIO.go('aio-task-detail', AIO.ctx, true); break;
      case 'dashtab': AIO.dashTab = el.getAttribute('data-tab'); AIO.go('aio-admin-dashboard', AIO.ctx, true); break;
      case 'rubrictab': AIO.rubricTab = el.getAttribute('data-tab'); AIO.go('aio-rubrics', {}, true); break;
      case 'task-detail': AIO.detailTab = 'report'; AIO.go('aio-task-detail', { id: id }); break;
      case 'task-edit': AIO.go('aio-task-publish', { id: id }); break;
      case 'task-export': AIO.openExportPreview('single', id); break;
      case 'batch-export': AIO.openExportPreview('batch'); break;
      case 'task-submit': AIO.toast('任务已发布'); AIO.go('aio-admin-tasks', {}, true); break;
      case 'report-detail': AIO.go('aio-report-detail', { id: id, name: el.getAttribute('data-name') }); break;
      case 'assign-view': AIO.openAssignmentView(id, el.getAttribute('data-role')); break;
      case 'unreported': AIO.openUnreportedList(id); break;
      case 'review-progress': AIO.openReviewProgress(id); break;
      case 'urge-one': AIO.toast('已向 ' + (el.getAttribute('data-name') || '老师') + ' 发送催办'); break;
      case 'urge-batch': AIO.openUrgeBatch(id); break;
      case 'rubric-preview': AIO.openRubricPreview(id); break;
      case 'rubric-copy': AIO.toast('已复制为自定义量规'); AIO.rubricTab = 'custom'; AIO.go('aio-rubrics', {}, true); break;
      case 'toggle-switch': el.classList.toggle('on'); break;
      case 'tk-all': checkAll('.aio-tk-cb', el.checked); break;
      case 'as-all': checkAll('.aio-as-cb', el.checked); break;
      case 'un-all': checkAll('.aio-un-cb', el.checked); break;
      case 'urge-all': checkAll('.aio-urge-cb', el.checked); break;
      case 'un-export': AIO.toast('已导出名单（演示）'); break;
      // 分配表
      case 'assign-add-teacher': AIO.openPeoplePicker('添加开课教师（可多选）', function (people) { people.forEach(function (p) { if (!AIO.assignDraft.some(function (a) { return a.teacher === p; })) AIO.assignDraft.push({ teacher: p, reviewers: [] }); }); rerenderAssign(); }); break;
      case 'assign-add-rev': (function () { var i = +el.getAttribute('data-i'); AIO.openPeoplePicker('添加评课教师（可多选）', function (people) { var self = AIO.assignDraft[i].teacher, excluded = false; people.forEach(function (p) { if (p === self) { excluded = true; return; } if (AIO.assignDraft[i].reviewers.indexOf(p) < 0) AIO.assignDraft[i].reviewers.push(p); }); rerenderAssign(); if (excluded) AIO.toast('已自动排除自评（开课=评课为同一人）'); }); })(); break;
      case 'assign-rm-rev': (function () { var i = +el.getAttribute('data-i'); var nm = el.getAttribute('data-name'); AIO.assignDraft[i].reviewers = AIO.assignDraft[i].reviewers.filter(function (r) { return r !== nm; }); rerenderAssign(); })(); break;
      case 'assign-rm-row': AIO.assignDraft.splice(+el.getAttribute('data-i'), 1); rerenderAssign(); break;
      case 'assign-batch': AIO.openBatchReviewers(); break;
      // 量规预览
      case 'rubric-preview-x': break;
      // 搭建器
      case 'bd-add': AIO.builderComps.push(defaultComp(el.getAttribute('data-type'))); AIO.builderSel = AIO.builderComps.length - 1; refreshBuilder(); break;
      case 'bd-sel': AIO.builderSel = +el.getAttribute('data-i'); refreshBuilder(); break;
      case 'bd-del': AIO.builderComps.splice(+el.getAttribute('data-i'), 1); AIO.builderSel = Math.max(0, AIO.builderSel - 1); refreshBuilder(); break;
      case 'bd-multi': AIO.builderComps[AIO.builderSel].multi = !AIO.builderComps[AIO.builderSel].multi; refreshBuilder(); break;
      case 'bd-opt-add': AIO.builderComps[AIO.builderSel].options.push('新选项'); refreshBuilder(); break;
      case 'bd-opt-del': AIO.builderComps[AIO.builderSel].options.splice(+el.getAttribute('data-i'), 1); refreshBuilder(); break;
      case 'bd-save': AIO.toast('量规已保存'); AIO.builderComps = null; AIO.rubricTab = 'custom'; AIO.go('aio-rubrics', {}, true); break;
      default: break;
    }
  };

  AIO.openRubricPreview = function (id) {
    var all = AIO.rubrics.builtin.concat(AIO.rubrics.custom);
    var r = all.filter(function (x) { return x.id === id; })[0] || AIO.rubrics.builtin[0];
    AIO.modal({ title: '量规预览 · ' + r.name, size: 'md', footer: null, body: '<div class="aio-rubprev">' + AIO.scorePanel(r.name, false) + '</div>' });
  };

  function refreshBuilder() {
    var list = document.getElementById('aioBdList');
    var prop = document.getElementById('aioBdProp');
    if (list) list.innerHTML = renderCanvas();
    if (prop) prop.innerHTML = renderProp();
  }
  function checkAll(selector, val) { document.querySelectorAll(selector).forEach(function (c) { c.checked = val; }); }

  // 任务看板：切换任务下拉时局部刷新该任务的看板
  document.addEventListener('change', function (e) {
    if (!e.target || e.target.id !== 'aioDashTaskSel') return;
    AIO.dashTaskId = e.target.value;
    var t = AIO.taskById(AIO.dashTaskId) || AIO.tasks[0];
    if (AIO.renderDataOverview) AIO.renderDataOverview('aioDashTask', t);
  });

  // 搭建器属性即时更新
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.hasAttribute && t.hasAttribute('data-bdprop')) {
      var c = AIO.builderComps[AIO.builderSel]; if (!c) return;
      var k = t.getAttribute('data-bdprop');
      c[k] = k === 'weight' ? +t.value : t.value;
      var list = document.getElementById('aioBdList'); if (list) list.innerHTML = renderCanvas();
    } else if (t.hasAttribute && t.hasAttribute('data-bdopt')) {
      var c2 = AIO.builderComps[AIO.builderSel]; if (!c2) return;
      c2.options[+t.getAttribute('data-bdopt')] = t.value;
      var list2 = document.getElementById('aioBdList'); if (list2) list2.innerHTML = renderCanvas();
    }
  });
})();
