/**
 * AI 作文批改 — 列表 / 布置任务 / 批改详情 / 流程引导
 */
(function () {
  'use strict';

  var TASKS = [
    {
      id: 't1',
      name: '0204030803 写作任务',
      classes: '初一1班',
      submit: '45/48',
      graded: '45/46',
      status: 'ai',
      statusLabel: 'AI 批改中',
      time: '2025-04-28 14:32:18',
    },
    {
      id: 't2',
      name: '我的家乡',
      classes: '初一2班',
      submit: '48/48',
      graded: '48/48',
      status: 'done',
      statusLabel: '已完成',
      time: '2025-04-20 09:15:00',
    },
    {
      id: 't3',
      name: '那一刻，我明白了',
      classes: '初一1班',
      submit: '46/48',
      graded: '46/46',
      status: 'done',
      statusLabel: '已完成',
      time: '2025-04-12 16:40:22',
    },
  ];

  var STUDENTS = [
    { id: 's1', name: '胡小超', status: 'AI已批改', score: 95, state: 'graded' },
    { id: 's2', name: '李成', status: '已校正过', score: 90, state: 'corrected' },
    { id: 's3', name: '王胜', status: 'AI批改中', score: null, state: 'grading' },
    { id: 's4', name: '孔二', status: 'AI批改中', score: null, state: 'grading' },
    { id: 's5', name: '孔四', status: '未提交', score: null, state: 'empty' },
  ];

  var currentStudentId = 's1';
  var currentFeedbackTab = 'summary';

  function $(id) {
    return document.getElementById(id);
  }

  function showView(viewId) {
    ['ecListView', 'ecPublishView', 'ecDetailView'].forEach(function (id) {
      var el = $(id);
      if (el) el.classList.toggle('hidden', id !== viewId);
    });
  }

  function renderTable() {
    var tbody = $('ecTableBody');
    if (!tbody) return;
    tbody.innerHTML = TASKS.map(function (t) {
      var statusClass = t.status === 'ai' ? 'ec-status-ai' : 'ec-status-done';
      return (
        '<tr data-ec-task="' +
        t.id +
        '">' +
        '<td>' +
        escapeHtml(t.name) +
        '</td>' +
        '<td>' +
        escapeHtml(t.classes) +
        '</td>' +
        '<td>' +
        t.submit +
        '</td>' +
        '<td>' +
        t.graded +
        '</td>' +
        '<td><span class="ec-status ' +
        statusClass +
        '"><span class="ec-status-dot"></span>' +
        escapeHtml(t.statusLabel) +
        '</span></td>' +
        '<td>' +
        t.time +
        '</td>' +
        '<td><div class="ec-row-actions">' +
        '<button type="button" class="ec-action-link">教师帮录</button>' +
        '<button type="button" class="ec-action-btn">下载打印作业</button>' +
        '<button type="button" class="ec-action-btn ec-open-detail" data-ec-task="' +
        t.id +
        '">批改详情</button>' +
        '<button type="button" class="ec-action-btn">下载学生报告</button>' +
        '<button type="button" class="ec-action-btn ec-action-more">···</button>' +
        '</div></td>' +
        '</tr>'
      );
    }).join('');
  }

  function escapeHtml(s) {
    var d = document.createElement('div');
    d.textContent = s;
    return d.innerHTML;
  }

  function renderStudents() {
    var list = $('ecStudentList');
    if (!list) return;
    list.innerHTML = STUDENTS.map(function (s) {
      var active = s.id === currentStudentId ? ' is-active' : '';
      var scoreHtml =
        s.score != null
          ? '<span class="ec-student-score">' + s.score + '</span>'
          : '';
      return (
        '<li class="ec-student-item' +
        active +
        '" data-ec-student="' +
        s.id +
        '">' +
        '<span class="ec-student-name">' +
        escapeHtml(s.name) +
        '</span>' +
        '<div class="ec-student-meta">' +
        '<span class="ec-student-tag">' +
        escapeHtml(s.status) +
        '</span>' +
        scoreHtml +
        '</div></li>'
      );
    }).join('');
  }

  function renderFeedback() {
    var body = $('ecFeedbackBody');
    if (!body) return;

    if (currentFeedbackTab === 'summary') {
      body.innerHTML =
        '<div class="ec-score-block">' +
        '<span class="ec-score-main">40.5</span>' +
        '<span class="ec-score-total"> / 45分</span>' +
        '</div>' +
        '<div class="ec-card-white">' +
        '<h4>综合点评</h4>' +
        '<p>本文围绕「上初中，我有了新勇气」展开，叙事完整，能通过具体事例表现成长主题。开头点题自然，中间细节描写较生动，结尾升华主题。建议在标点使用与个别语句衔接上再打磨，使全文更流畅。</p>' +
        '</div>' +
        '<div class="ec-card-white">' +
        '<h4>扣分情况</h4>' +
        '<ul class="ec-deduct-list">' +
        '<li>标点错误 · -1.5分</li>' +
        '<li>语句不通顺 · -1分</li>' +
        '<li>错别字 · -2分</li>' +
        '</ul></div>';
    } else if (currentFeedbackTab === 'sentence') {
      body.innerHTML =
        '<div class="ec-sentence-group">' +
        '<h4>句子润色优化</h4>' +
        sentenceItem(1, '美化开头，优化修辞手法', '润色建议：可加入比喻，使开篇更有画面感。', '润色后：踏入初中的校门，我仿佛推开了一扇通往新世界的大门。') +
        sentenceItem(2, '优化用词', '润色建议：「很好」可改为更具体的感受词。', '润色后：那份忐忑渐渐被期待取代。') +
        sentenceItem(3, '增加细节描写', '润色建议：补充动作与神态，增强感染力。', '润色后：我深吸一口气，握紧了书包带，迈出了第一步。') +
        '</div>' +
        '<div class="ec-sentence-group">' +
        '<h4>佳句赏析</h4>' +
        sentenceItem(4, '细节描写，语言流畅', '通过环境描写烘托人物心理，语言简洁有力。', '', true) +
        sentenceItem(5, '情感真挚', '结尾点题自然，升华主题。', '', true) +
        '</div>';
    } else {
      body.innerHTML =
        '<div class="ec-polish-toggle" id="ecPolishToggle">' +
        '<button type="button" class="active" data-polish="before">润色前</button>' +
        '<button type="button" data-polish="after">润色后</button>' +
        '</div>' +
        '<div class="ec-polish-essay" id="ecPolishContent">' +
        polishBefore() +
        '</div>';
    }
  }

  function sentenceItem(num, title, text, extra, isGood) {
    var cls = isGood ? ' ec-sentence-item ec-good' : ' ec-sentence-item';
    var extraHtml = extra ? '<p style="margin-top:8px;color:#6b7280">' + escapeHtml(extra) + '</p>' : '';
    return (
      '<div class="' +
      cls.trim() +
      '"><span class="ec-num">' +
      num +
      '</span><strong>' +
      escapeHtml(title) +
      '</strong><p>' +
      escapeHtml(text) +
      '</p>' +
      extraHtml +
      '</div>'
    );
  }

  function polishBefore() {
    return (
      '<h3>各有其时，各有其美</h3>' +
      '<p><span class="ec-highlight">外婆的小院不大，却总被各色花草填满。我曾蹲在院中问她，这么多花，为什么偏偏选这几种？</span>外婆笑着说，每朵花都有它开的时节。</p>' +
      '<p>初中生活像一座新的花园。刚入学时我胆怯内向，不敢举手发言。直到一次班级朗诵比赛，班主任鼓励我试一试。</p>' +
      '<p><span class="ec-highlight">同桌小林是班里的「早起鸟」，每天清晨总能第一个走进教室，翻开课本朗读。</span>他的坚持感染了我，我也开始试着早起背诵。</p>'
    );
  }

  function polishAfter() {
    return (
      '<h3>各有其时，各有其美</h3>' +
      '<p>外婆的小院不大，却总被各色花草填满。我曾蹲在院中问她，为何偏偏栽种这几种？外婆抚着花瓣说，每朵花都有属于它的时节，早开的不必羡晚开的。</p>' +
      '<p>初中生活像一座新的花园。刚入学时我胆怯内向，不敢举手发言。直到一次班级朗诵比赛，班主任温和的目光推了我一把。</p>' +
      '<p>同桌小林是班里的「早起鸟」，每天清晨第一个踏进教室，在晨光里翻开课本。他的身影提醒我：勇气也可以从一小步开始。</p>'
    );
  }

  function bindEvents() {
    var publishBtn = $('ecPublishBtn');
    if (publishBtn) {
      publishBtn.addEventListener('click', function () {
        showView('ecPublishView');
      });
    }

    var backPublish = $('ecBackFromPublish');
    if (backPublish) {
      backPublish.addEventListener('click', function () {
        showView('ecListView');
      });
    }

    var publishSubmit = $('ecPublishSubmit');
    if (publishSubmit) {
      publishSubmit.addEventListener('click', function () {
        showView('ecListView');
      });
    }

    var backDetail = $('ecBackFromDetail');
    if (backDetail) {
      backDetail.addEventListener('click', function () {
        showView('ecListView');
      });
    }

    document.querySelectorAll('[data-ec-pill-group]').forEach(function (group) {
      group.addEventListener('click', function (e) {
        var btn = e.target.closest('.ec-pill-option');
        if (!btn) return;
        group.querySelectorAll('.ec-pill-option').forEach(function (b) {
          b.classList.remove('is-selected');
        });
        btn.classList.add('is-selected');
      });
    });

    document.querySelectorAll('.ec-topic-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        var mode = tab.getAttribute('data-ec-topic');
        document.querySelectorAll('.ec-topic-tab').forEach(function (t) {
          t.classList.toggle('active', t === tab);
        });
        $('ecTopicManual').classList.toggle('hidden', mode !== 'manual');
        $('ecTopicUpload').classList.toggle('hidden', mode !== 'upload');
      });
    });

    var timePills = $('ecTimePills');
    if (timePills) {
      timePills.addEventListener('click', function (e) {
        var pill = e.target.closest('.ec-pill');
        if (!pill) return;
        timePills.querySelectorAll('.ec-pill').forEach(function (p) {
          p.classList.remove('active');
        });
        pill.classList.add('active');
      });
    }

    var flowBtn = $('ecFlowBtn');
    var flowModal = $('ecFlowModal');
    if (flowBtn && flowModal) {
      flowBtn.addEventListener('click', function () {
        flowModal.classList.remove('hidden');
      });
    }

    document.querySelectorAll('[data-ec-close-flow]').forEach(function (el) {
      el.addEventListener('click', function () {
        if (flowModal) flowModal.classList.add('hidden');
      });
    });

    var flowAssign = $('ecFlowAssignBtn');
    if (flowAssign) {
      flowAssign.addEventListener('click', function () {
        if (flowModal) flowModal.classList.add('hidden');
        showView('ecPublishView');
      });
    }

    var tableBody = $('ecTableBody');
    if (tableBody) {
      tableBody.addEventListener('click', function (e) {
        var btn = e.target.closest('.ec-open-detail');
        if (!btn) return;
        showView('ecDetailView');
        renderStudents();
        renderFeedback();
      });
    }

    var studentList = $('ecStudentList');
    if (studentList) {
      studentList.addEventListener('click', function (e) {
        var item = e.target.closest('.ec-student-item');
        if (!item) return;
        currentStudentId = item.getAttribute('data-ec-student');
        renderStudents();
        renderFeedback();
      });
    }

    document.querySelectorAll('.ec-feedback-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        currentFeedbackTab = tab.getAttribute('data-ec-feedback');
        document.querySelectorAll('.ec-feedback-tab').forEach(function (t) {
          var on = t === tab;
          t.classList.toggle('active', on);
          t.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        renderFeedback();
      });
    });

    document.addEventListener('click', function (e) {
      var toggle = e.target.closest('#ecPolishToggle button');
      if (!toggle) return;
      var wrap = toggle.parentElement;
      wrap.querySelectorAll('button').forEach(function (b) {
        b.classList.remove('active');
      });
      toggle.classList.add('active');
      var content = $('ecPolishContent');
      if (content) {
        content.innerHTML =
          toggle.getAttribute('data-polish') === 'after' ? polishAfter() : polishBefore();
      }
    });

    document.querySelectorAll('.ec-class-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        document.querySelectorAll('.ec-class-tab').forEach(function (t) {
          t.classList.toggle('active', t === tab);
        });
      });
    });
  }

  var initialized = false;

  function initEssayCorrection() {
    if (initialized) return;
    initialized = true;
    renderTable();
    bindEvents();
  }

  function showEssayCorrectionList() {
    initEssayCorrection();
    showView('ecListView');
    var flowModal = $('ecFlowModal');
    if (flowModal) flowModal.classList.add('hidden');
  }

  window.initEssayCorrection = initEssayCorrection;
  window.showEssayCorrectionList = showEssayCorrectionList;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEssayCorrection);
  } else {
    initEssayCorrection();
  }
})();
