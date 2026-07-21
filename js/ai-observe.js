/* ============================================================
   AI 听评课 · 核心模块
   - 命名空间 window.AIO：mock 数据、工具、视图路由、共享弹窗
   - 落地页 + 普通老师全部流程（推门听课 / 听评课任务）
   - 管理员视图与图表视图分别在 ai-observe-admin.js / ai-observe-charts.js 注册
   ============================================================ */
(function () {
  'use strict';

  var AIO = window.AIO = window.AIO || {};

  /* ---------------- 工具 ---------------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  AIO.esc = esc;

  AIO.icon = function (name, size) {
    var P = AIO.ICONS[name] || AIO.ICONS.dot;
    var s = size || 18;
    return '<svg class="aio-ic" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + P + '</svg>';
  };

  AIO.ICONS = {
    dot: '<circle cx="12" cy="12" r="3"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    door: '<path d="M3 21h18M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M14 12h.01"/>',
    tasks: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    rubric: '<path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12l2 2 4-4"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 5.2a3.2 3.2 0 0 1 0 6.1M22 20a6.4 6.4 0 0 0-4.5-6.1"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 14l3-3 3 3 5-6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    trash: '<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
    eye: '<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',
    export: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
    ai: '<path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8z"/><path d="M5 17l.9 2.1L8 20l-2.1.9L5 23l-.9-2.1L2 20l2.1-.9z"/>',
    star: '<path d="M12 3l2.9 6 6.1.9-4.5 4.3 1 6.1-5.5-2.9L6.5 20l1-6.1L3 9.9 9.1 9z"/>',
    back: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    close: '<path d="M18 6L6 18M6 6l12 12"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    reflect: '<path d="M12 3a9 9 0 1 0 9 9"/><path d="M21 3v6h-6"/><path d="M12 8v4l3 2"/>',
    layers: '<path d="M12 2l9 5-9 5-9-5 9-5z"/><path d="M3 12l9 5 9-5M3 17l9 5 9-5"/>'
  };

  /* ---------------- 数据 ---------------- */
  var ORG = [
    { name: '语文教研组', members: ['李慧', '王芳', '陈晓东', '林静'] },
    { name: '数学教研组', members: ['赵强', '刘洋', '周敏'] },
    { name: '英语教研组', members: ['孙莉', '黄海', '吴婷', '郑文'] },
    { name: '理化生组', members: ['钱伟', '冯磊', '蒋雯'] }
  ];
  AIO.ORG = ORG;
  AIO.allTeachers = function () {
    var r = [];
    ORG.forEach(function (g) { g.members.forEach(function (m) { r.push(m); }); });
    return r;
  };

  var SUBJECTS = ['语文', '数学', '英语', '物理', '化学', '生物', '道德与法治', '历史', '地理'];
  var STAGES = ['小学', '初中', '高中'];
  var GRADES = ['一年级', '二年级', '三年级', '四年级', '五年级', '六年级', '七年级', '八年级', '九年级', '高一', '高二', '高三'];
  AIO.SUBJECTS = SUBJECTS; AIO.STAGES = STAGES; AIO.GRADES = GRADES;

  var COVERS = [
    'linear-gradient(135deg,#f2796b,#c0271b)',
    'linear-gradient(135deg,#60a5fa,#2563eb)',
    'linear-gradient(135deg,#2dd4bf,#0f766e)',
    'linear-gradient(135deg,#34d399,#047857)',
    'linear-gradient(135deg,#fbbf24,#b45309)',
    'linear-gradient(135deg,#a78bfa,#6d28d9)'
  ];
  AIO.cover = function (i) { return COVERS[i % COVERS.length]; };

  // 课程封面图（按学科主题取图，无匹配则按 cover 序号兜底）
  var COVER_FILES = ['chinese', 'math', 'english', 'science', 'history', 'default'];
  var COVER_BY_SUBJECT = {
    '语文': 'chinese', '数学': 'math', '英语': 'english',
    '物理': 'science', '化学': 'science', '生物': 'science', '科学': 'science',
    '历史': 'history', '地理': 'history', '道德与法治': 'history', '政治': 'history'
  };
  // 入参可为课程对象（取学科）或序号
  AIO.coverKey = function (c) {
    if (c && typeof c === 'object') return COVER_BY_SUBJECT[c.subject] || COVER_FILES[(c.cover || 0) % COVER_FILES.length];
    return COVER_FILES[(+c || 0) % COVER_FILES.length];
  };
  // 统一使用默认封面图（所有课例封面均显示该图）
  AIO.DEFAULT_COVER = 'assets/covers/默认封面.png';
  AIO.coverSrc = function (c) { return AIO.DEFAULT_COVER; };

  // 推门听课
  AIO.pushLessons = [
    { id: 'P1', name: '《狼牙山五壮士》第二课时', teachers: ['李慧'], grade: '六年级', subject: '语文', time: '2026-06-20 09:00', video: '狼牙山五壮士-课堂实录.mp4', plans: ['教学设计.docx', '配套课件.pptx'], ai: 'done', score: 92, cover: 0 },
    { id: 'P2', name: '《分数的意义》新授课', teachers: ['赵强'], grade: '五年级', subject: '数学', time: '2026-06-19 10:00', video: '分数的意义-录像.mp4', plans: ['教案.docx'], ai: 'done', score: 88, cover: 1 },
    { id: 'P3', name: 'Unit 6 At the zoo', teachers: ['孙莉', '吴婷'], grade: '三年级', subject: '英语', time: '2026-06-18 14:00', video: 'At-the-zoo.mp4', plans: ['lesson-plan.docx', 'slides.pptx', 'worksheet.pdf'], ai: 'analyzing', score: null, cover: 2 },
    { id: 'P4', name: '《光合作用》探究课', teachers: ['蒋雯'], grade: '七年级', subject: '生物', time: '2026-06-17 15:00', video: '光合作用.mp4', plans: ['实验设计.docx'], ai: 'draft', score: null, cover: 3 },
    { id: 'P5', name: '《圆的周长》', teachers: ['周敏'], grade: '六年级', subject: '数学', time: '2026-06-16 08:30', video: '圆的周长.mp4', plans: ['教案.docx', '课件.pptx'], ai: 'done', score: 85, cover: 4 },
    { id: 'P6', name: '《将进酒》诵读鉴赏课', teachers: ['林静'], grade: '高一', subject: '语文', time: '2026-06-15 11:00', video: '将进酒-课堂实录.mp4', plans: ['教学设计.docx'], ai: 'failed', score: null, cover: 5 }
  ];

  // 听评课任务（管理员 / 普通老师共用）
  AIO.tasks = [
    {
      id: 'T1', name: '2026 春季"启航杯"青年教师听评课', start: '2026-06-10 08:00', end: '2026-06-30 18:00',
      publisher: '教务处·张主任', publishTime: '2026-06-05 14:20',
      reviewCount: 18, reviewTotal: 33, status: 'ongoing', anonymous: true, rubric: '课堂教学综合评价量规（内置）',
      mine: true, myReport: 1, myReviewers: ['王芳', '陈晓东', '林静'],
      // sessions = 该开课老师在本任务下已提交的报课节数（0 表示未报课）
      assign: [
        { teacher: '李慧', reviewers: ['周敏', '刘洋'], sessions: 2 },
        { teacher: '陈晓东', reviewers: ['周敏'], sessions: 1 },
        { teacher: '赵强', reviewers: ['孙莉', '黄海'], sessions: 0 }
      ]
    },
    {
      id: 'T2', name: '骨干教师示范课展示活动', start: '2026-06-01 08:00', end: '2026-06-15 18:00',
      publisher: '教务处·张主任', publishTime: '2026-05-28 09:00',
      reviewCount: 15, reviewTotal: 15, status: 'ended', anonymous: false, rubric: '骨干教师示范课评价量规',
      mine: true, myReport: 1, myReviewers: ['王芳', '黄海'],
      assign: [{ teacher: '王芳', reviewers: ['李慧', '林静'], sessions: 2 }]
    },
    {
      id: 'T3', name: '新教师汇报课（第二轮）', start: '2026-07-01 08:00', end: '2026-07-20 18:00',
      publisher: '教研室·李老师', publishTime: '2026-06-22 16:00',
      reviewCount: 0, reviewTotal: 27, status: 'notstarted', anonymous: true, rubric: '课堂教学综合评价量规（内置）',
      mine: false, myReport: 0, myReviewers: [],
      assign: [{ teacher: '林静', reviewers: ['李慧'], sessions: 0 }]
    }
  ];
  AIO.taskById = function (id) { return AIO.tasks.filter(function (t) { return t.id === id; })[0]; };
  // 报课口径统计（v2 §0.4）：完成人数=报≥1节的开课老师数；总人数=开课老师数；节数=所有已提交报课节数之和
  AIO.reportStats = function (t) {
    var people = 0, sessions = 0, assign = (t && t.assign) || [];
    assign.forEach(function (a) { var s = a.sessions || 0; if (s > 0) people++; sessions += s; });
    return { people: people, peopleTotal: assign.length, sessions: sessions };
  };

  // 课程（任务下报课 / 评课对象）
  // ai：AI 分析状态（done/analyzing/failed/draft）；submit：报课提交状态（submitted/draft）
  AIO.courses = [
    { id: 'C1', taskId: 'T1', name: '《草原》第一课时', teacher: '李慧', stage: '小学', grade: '六年级', subject: '语文', time: '2026-06-12 09:00', cover: 0, score: 90, done: 2, total: 2, ai: 'done', submit: 'submitted', video: '草原-课堂实录.mp4', plans: ['教学设计.docx', '课件.pptx'] },
    { id: 'C2', taskId: 'T1', name: '《比的认识》', teacher: '陈晓东', stage: '小学', grade: '六年级', subject: '数学', time: '2026-06-13 10:00', cover: 1, score: 86, done: 1, total: 2, ai: 'done', submit: 'submitted', video: '比的认识.mp4', plans: ['教案.docx'] },
    { id: 'C3', taskId: 'T1', name: 'Unit 5 My clothes', teacher: '赵强', stage: '小学', grade: '四年级', subject: '英语', time: '2026-06-14 14:00', cover: 2, score: null, done: 0, total: 2, ai: 'analyzing', submit: 'submitted', video: 'my-clothes.mp4', plans: ['plan.docx', 'slides.pptx'] },
    { id: 'C4', taskId: 'T1', name: '《圆的面积》练习课', teacher: '李慧', stage: '小学', grade: '六年级', subject: '数学', time: '2026-06-22 10:00', cover: 1, score: null, done: 0, total: 2, ai: 'draft', submit: 'draft', video: '圆的面积.mp4', plans: ['教案.docx'] },
    // 李慧 名下多节报课，覆盖各种状态（已锁定 / 可修改 / 分析中 / 失败 / 草稿）
    { id: 'C5', taskId: 'T1', name: '《将相和》品读课', teacher: '李慧', stage: '小学', grade: '六年级', subject: '语文', time: '2026-06-21 09:00', cover: 0, score: 88, done: 0, total: 2, ai: 'done', submit: 'submitted', video: '将相和.mp4', plans: ['教学设计.docx'] },
    { id: 'C6', taskId: 'T1', name: '《穷人》续写指导课', teacher: '李慧', stage: '小学', grade: '六年级', subject: '语文', time: '2026-06-23 14:00', cover: 0, score: null, done: 0, total: 2, ai: 'analyzing', submit: 'submitted', video: '穷人.mp4', plans: ['教案.docx', '课件.pptx'] },
    { id: 'C7', taskId: 'T1', name: '《古诗三首》诵读课', teacher: '李慧', stage: '小学', grade: '六年级', subject: '语文', time: '2026-06-17 10:00', cover: 0, score: null, done: 1, total: 3, ai: 'failed', submit: 'submitted', video: '古诗三首.mp4', plans: ['教学设计.docx'] }
  ];
  AIO.courseById = function (id) { return AIO.courses.filter(function (c) { return c.id === id; })[0]; };

  // 评价量规（13 维内置 + 自定义）
  // style：评分组件展示格式 star(星级,默认) / number(数字输入) / slider(滑块) / level(等级) / tenpoint(十分制)
  var DIMS = [
    { group: '教学设计与内容', name: '教学目标分析', type: 'score', weight: 8, style: 'star' },
    { group: '教学设计与内容', name: '教学重点分析', type: 'score', weight: 7, style: 'number' },
    { group: '教学设计与内容', name: '教学难点分析', type: 'score', weight: 7, style: 'slider' },
    { group: '教学设计与内容', name: '知识点分析', type: 'score', weight: 6, style: 'level' },
    { group: '教学设计与内容', name: '核心素养分析', type: 'score', weight: 7, style: 'tenpoint' },
    { group: '教学过程与方法', name: '教学模式分析', type: 'text', weight: 0 },
    { group: '教学过程与方法', name: '教学环节分析', type: 'score', weight: 10, style: 'star' },
    { group: '教学过程与方法', name: '互动提问分析', type: 'score', weight: 10 },
    { group: '教学过程与方法', name: '互动任务分析', type: 'score', weight: 10 },
    { group: '教学过程与方法', name: '互动反馈分析', type: 'score', weight: 10 },
    { group: '教师素养与能力', name: '课堂驾驭能力', type: 'score', weight: 13 },
    { group: '教师素养与能力', name: '教师语言表达', type: 'score', weight: 12 },
    { group: '教师素养与能力', name: '教学创新', type: 'text', weight: 0 }
  ];
  AIO.DIMS = DIMS;
  AIO.rubrics = {
    builtin: [
      { id: 'R1', name: '课堂教学综合评价量规（内置）', author: '系统', stage: '通用', subject: '通用', dims: DIMS, used: 32 },
      { id: 'R2', name: '骨干教师示范课评价量规', author: '系统', stage: '通用', subject: '通用', dims: DIMS, used: 12 },
      { id: 'R3', name: '新课标素养导向课堂量规', author: '系统', stage: '初中', subject: '通用', dims: DIMS, used: 8 }
    ],
    custom: [
      { id: 'R9', name: '语文阅读教学评价量规', author: '李慧', stage: '小学', subject: '语文', dims: DIMS, used: 5 }
    ]
  };

  /* ---------------- 视图路由 ---------------- */
  AIO.views = AIO.views || {};
  AIO.register = function (id, def) { AIO.views[id] = (typeof def === 'function') ? { render: def } : def; };
  AIO.stack = [];
  AIO.go = function (id, ctx, noPush) {
    if (!noPush && AIO.current) AIO.stack.push({ id: AIO.current, ctx: AIO.ctx });
    AIO.current = id; AIO.ctx = ctx || {};
    var def = AIO.views[id];
    var host = document.getElementById('aio-views');
    if (!def || !host) return;
    host.innerHTML = def.render(AIO.ctx);
    if (def.mount) def.mount(AIO.ctx);
    var main = document.getElementById('mainContent');
    if (main) main.scrollTop = 0;
  };
  AIO.back = function () {
    var prev = AIO.stack.pop();
    if (prev) AIO.go(prev.id, prev.ctx, true);
    else AIO.go('aio-home', {}, true);
  };

  AIO.role = 'teacher';

  /* ---------------- 公共 UI 片段 ---------------- */
  AIO.statusTag = function (status) {
    var map = { ongoing: ['进行中', 'ok'], notstarted: ['未开始', 'mute'], ended: ['已结束', 'warn'] };
    var m = map[status] || ['—', 'mute'];
    return '<span class="aio-badge aio-badge-' + m[1] + '">' + m[0] + '</span>';
  };
  AIO.aiTag = function (ai) {
    var map = { done: ['已完成', 'ok'], analyzing: ['分析中', 'run'], failed: ['失败', 'err'], draft: ['--', 'mute'] };
    var m = map[ai] || ['--', 'mute'];
    return '<span class="aio-badge aio-badge-' + m[1] + '">' + (m[1] === 'run' ? '<span class="aio-dotpulse"></span>' : '') + m[0] + '</span>';
  };
  AIO.avatars = function (names) {
    return '<span class="aio-avas">' + names.map(function (n) {
      return '<span class="aio-ava" title="' + esc(n) + '">' + esc(n.slice(-2)) + '</span>';
    }).join('') + '</span>';
  };
  // c：课程对象（推荐，按学科取主题图）或封面序号；label 兼容旧用法
  AIO.coverThumb = function (c, label) {
    var subject = (c && typeof c === 'object') ? c.subject : label;
    var idx = (c && typeof c === 'object') ? (c.cover || 0) : (+c || 0);
    return '<div class="aio-cover" style="background:' + AIO.cover(idx) + '">' +
      '<img class="aio-cover-img" src="' + AIO.coverSrc(c) + '" alt="' + esc(subject || '课程封面') + '" loading="lazy">' +
      '<span class="aio-cover-play">' + AIO.icon('play', 22) + '</span>' +
      (subject ? '<span class="aio-cover-tag">' + esc(subject) + '</span>' : '') +
    '</div>';
  };
  // 链接型操作
  AIO.lk = function (act, text, data, cls) {
    var d = '';
    if (data) Object.keys(data).forEach(function (k) { d += ' data-' + k + '="' + esc(data[k]) + '"'; });
    return '<button class="aio-link ' + (cls || '') + '" data-act="' + act + '"' + d + '>' + text + '</button>';
  };

  // 卡片右上角「三个点」菜单：items = [{act, text, data, danger}]；空项跳过
  AIO.kebab = function (items) {
    var menu = items.filter(Boolean).map(function (it) {
      var d = '';
      if (it.data) Object.keys(it.data).forEach(function (k) { d += ' data-' + k + '="' + esc(it.data[k]) + '"'; });
      return '<button class="aio-kebab-item' + (it.danger ? ' danger' : '') + '" data-act="' + it.act + '"' + d + '>' +
        (it.icon ? AIO.icon(it.icon, 15) : '') + esc(it.text) + '</button>';
    }).join('');
    return '<div class="aio-kebab">' +
      '<button class="aio-kebab-btn" data-act="kebab" aria-label="更多操作"><svg class="aio-ic" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg></button>' +
      '<div class="aio-kebab-menu">' + menu + '</div>' +
    '</div>';
  };
  AIO.closeKebabs = function (except) {
    document.querySelectorAll('.aio-kebab.open').forEach(function (k) { if (k !== except) k.classList.remove('open'); });
  };

  // 任务基础信息卡片组（进入评课 / 报课·查看 顶部复用）
  AIO.taskInfoCards = function (t) {
    var rs = AIO.reportStats(t);
    var tiles = [
      { ic: 'tasks', label: '任务状态', main: AIO.statusTag(t.status), sub: t.anonymous ? '评课匿名' : '评课实名' },
      { ic: 'clock', label: '起止时间', main: esc(t.start.slice(5)), sub: '至 ' + esc(t.end.slice(5)) },
      { ic: 'rubric', label: '评价量表', main: esc(t.rubric.replace(/（.*?）/g, '')), sub: '发布人 ' + esc(t.publisher) },
      { ic: 'chart', label: '进度', main: rs.sessions + ' 节报课', sub: t.reviewCount + ' 条评课' }
    ];
    return '<div class="aio-taskinfo">' +
      '<div class="aio-taskinfo-name"><span class="aio-taskinfo-ic">' + AIO.icon('door', 18) + '</span>' +
        '<div><b>' + esc(t.name) + '</b><i>听评课任务 · ' + esc(t.publishTime) + ' 发布</i></div>' + AIO.statusTag(t.status) + '</div>' +
      '<div class="aio-taskinfo-tiles">' + tiles.map(function (k) {
        return '<div class="aio-taskinfo-tile"><span class="aio-taskinfo-tic">' + AIO.icon(k.ic, 16) + '</span>' +
          '<div><label>' + esc(k.label) + '</label><b>' + k.main + '</b><i>' + k.sub + '</i></div></div>';
      }).join('') + '</div>' +
    '</div>';
  };

  // 课例资源区块：上传音视频后，封面（视频首帧）直接在上传区展示，点击封面播放视频，可修改封面；教案设计=附件
  AIO.mediaResourceSection = function (p, opts) {
    var ro = !!(opts && opts.readonly);
    var hasVideo = p && p.video;
    var fname = hasVideo ? p.video : '课堂实录.mp4';
    var coverSrc = p ? AIO.coverSrc(p) : AIO.DEFAULT_COVER;
    // 已上传：在上传区位置展示封面 + 文件信息 + 操作
    var avFilled = '<div class="aio-avbox">' +
      '<button class="aio-avbox-cover" data-act="av" data-name="' + esc(fname) + '" title="点击播放视频">' +
        '<img src="' + coverSrc + '" alt="封面">' +
        '<span class="aio-avbox-badge">封面 · 视频首帧</span>' +
        '<span class="aio-avbox-play">' + AIO.icon('play', 26) + '</span>' +
      '</button>' +
      '<div class="aio-avbox-main">' +
        '<div class="aio-avbox-file">' + AIO.icon('file', 16) + '<span>' + esc(fname) + '</span><i>12:38 · 86 MB</i></div>' +
        '<p class="aio-avbox-hint">默认取视频第一帧作为封面，点击封面可播放视频。</p>' +
        (ro ? '' : '<div class="aio-avbox-acts">' +
          '<button class="aio-btn-ghost aio-btn-sm" data-act="cover-change">' + AIO.icon('edit', 14) + '修改封面</button>' +
          '<button class="aio-btn-ghost aio-btn-sm" data-act="noop">' + AIO.icon('export', 14) + '更换视频</button>' +
        '</div>') +
      '</div>' +
    '</div>';
    // 原型默认展示「已上传」态，便于查看封面在上传区的呈现；未上传时此处为上传按钮
    var av = avFilled;
    // 教案设计：附件形式
    var plans = (p && p.plans) || [];
    var planList = plans.map(function (f) {
      return '<div class="aio-attach-item">' + AIO.icon('file', 15) + '<span>' + esc(f) + '</span>' + (ro ? '' : '<button class="aio-attach-rm" data-act="noop" aria-label="移除">' + AIO.icon('close', 13) + '</button>') + '</div>';
    }).join('');
    var attach = '<div class="aio-attach">' +
      (planList ? '<div class="aio-attach-list">' + planList + '</div>' : '') +
      (ro
        ? (planList ? '' : '<span class="aio-muted">暂无教案附件</span>')
        : '<button class="aio-attach-add" data-act="noop">' + AIO.icon('plus', 15) + '添加附件</button><span class="aio-attach-hint">支持 PDF / PPT / Word / Excel，可多个</span>') +
    '</div>';
    return '<section class="aio-fsec"><h3>课例资源</h3>' +
      '<div class="aio-frow"><label><i class="aio-req">*</i>音视频</label>' + av + '</div>' +
      '<div class="aio-frow"><label>教案设计</label>' + attach + '</div>' +
    '</section>';
  };
  // 查看封面弹窗
  AIO.openCoverPreview = function (src) {
    AIO.modal({
      title: '课程封面预览', size: 'md', footer: null,
      body: '<div class="aio-coverview"><img src="' + esc(src || AIO.DEFAULT_COVER) + '" alt="课程封面"></div>'
    });
  };

  /* ---------------- 落地页 ---------------- */
  AIO.homeTab = 'push';
  AIO.taskTab = 'listen';

  function roleSwitch() {
    return '<div class="aio-roleswitch">' +
      '<button class="' + (AIO.role === 'teacher' ? 'on' : '') + '" data-act="role" data-role="teacher">' + AIO.icon('user', 15) + '普通老师</button>' +
      '<button class="' + (AIO.role === 'admin' ? 'on' : '') + '" data-act="role" data-role="admin">' + AIO.icon('grid', 15) + '管理员</button>' +
      '</div>';
  }

  function adminEntries() {
    if (AIO.role !== 'admin') return '';
    return '<div class="aio-entries">' +
      '<button class="aio-entry" data-act="go" data-view="aio-admin-dashboard">' +
        '<span class="aio-entry-ic e-green">' + AIO.icon('chart', 24) + '</span>' +
        '<span class="aio-entry-tx"><b>数据看板</b><i>整体看板 + 各任务看板，报课/评课进度与评分一览</i></span>' +
      '</button>' +
      '<button class="aio-entry" data-act="go" data-view="aio-admin-tasks">' +
        '<span class="aio-entry-ic e-red">' + AIO.icon('tasks', 24) + '</span>' +
        '<span class="aio-entry-tx"><b>听评课任务管理</b><i>发布、跟踪报课与评课进度，批量导出报表</i></span>' +
      '</button>' +
      '<button class="aio-entry" data-act="go" data-view="aio-rubrics">' +
        '<span class="aio-entry-ic e-blue">' + AIO.icon('rubric', 24) + '</span>' +
        '<span class="aio-entry-tx"><b>评价量规管理</b><i>系统内置与自定义评课量规，组件化创建</i></span>' +
      '</button>' +
    '</div>';
  }

  function searchField(label, inner) {
    return '<div class="aio-field"><label>' + esc(label) + '</label>' + inner + '</div>';
  }
  // 日期区间：两个日期框 + 波浪号，横向排布
  AIO.dateRange = function () {
    return '<div class="aio-daterange"><input class="aio-input" type="date"><span class="aio-tilde">~</span><input class="aio-input" type="date"></div>';
  };
  function selOf(arr, ph) {
    return '<select class="aio-input"><option value="">' + (ph || '全部') + '</option>' +
      arr.map(function (a) { return '<option>' + esc(a) + '</option>'; }).join('') + '</select>';
  }

  // 推门听课卡片：封面 + AI 状态；右上角三点（查看详情/删除）；查看报告等主操作为独立按钮
  function pushCard(p) {
    // 主操作按钮随状态变化；查看报告为独立按钮
    var primary;
    if (p.ai === 'done') primary = '<button class="aio-btn-primary aio-btn-sm" data-act="open-report" data-id="' + p.id + '">' + AIO.icon('chart', 15) + '查看报告</button>';
    else if (p.ai === 'failed') primary = '<button class="aio-btn-primary aio-btn-sm" data-act="push-retry" data-id="' + p.id + '">' + AIO.icon('ai', 15) + '重新分析</button>';
    else if (p.ai === 'draft') primary = '<button class="aio-btn-primary aio-btn-sm" data-act="gen-ai" data-id="' + p.id + '">' + AIO.icon('ai', 15) + '生成分析</button>';
    else primary = '<button class="aio-btn-ghost aio-btn-sm" disabled>' + AIO.icon('ai', 15) + '分析中…</button>';
    var menu = AIO.kebab([
      { act: 'push-edit', text: '查看详情', data: { id: p.id }, icon: 'eye' },
      (p.ai === 'draft' || p.ai === 'failed') ? { act: 'push-edit', text: '编辑', data: { id: p.id }, icon: 'edit' } : null,
      { act: 'del', text: '删除', data: { id: p.id }, icon: 'trash', danger: true }
    ]);
    var clickAct = p.ai === 'done' ? 'open-report' : 'push-edit';
    return '<article class="aio-ccard aio-pcard">' +
      '<div class="aio-ccard-click" data-act="' + clickAct + '" data-id="' + p.id + '">' +
        AIO.coverThumb(p) +
        '<span class="aio-pcard-ai">' + AIO.aiTag(p.ai) + '</span>' +
        (p.score != null ? '<span class="aio-pcard-score">' + AIO.icon('star', 13) + p.score + '</span>' : '') +
      '</div>' +
      '<div class="aio-ccard-b">' +
        '<div class="aio-ccard-t">' + esc(p.name) + '</div>' +
        '<div class="aio-ccard-meta">' + esc(p.grade) + ' · ' + esc(p.subject) + ' · 教案 ' + p.plans.length + '</div>' +
        '<div class="aio-ccard-m"><span>' + AIO.icon('clock', 13) + esc(p.time) + '</span>' + AIO.avatars(p.teachers) + '</div>' +
      '</div>' +
      '<div class="aio-pcard-foot">' + primary + menu + '</div>' +
    '</article>';
  }

  function renderPushTab() {
    var cards = AIO.pushLessons.map(pushCard).join('');
    return '<div class="aio-panel">' +
      '<div class="aio-toolbar">' +
        '<div class="aio-filters">' +
          searchField('课程名称', '<input class="aio-input" placeholder="搜索课程">') +
          searchField('授课老师', '<input class="aio-input" placeholder="老师姓名">') +
          searchField('课堂时间', AIO.dateRange()) +
          searchField('学科', selOf(SUBJECTS)) +
          searchField('年级', selOf(GRADES)) +
          searchField('AI状态', selOf(['已完成', '分析中', '失败', '草稿'])) +
          '<button class="aio-btn-ghost" data-act="noop">' + AIO.icon('search', 15) + '查询</button>' +
        '</div>' +
        '<button class="aio-btn-primary" data-act="go" data-view="aio-push-create">' + AIO.icon('plus', 16) + '新建推门听课</button>' +
      '</div>' +
      '<div class="aio-cgrid">' + cards + '</div>' +
      '<div class="aio-pager"><span>共 ' + AIO.pushLessons.length + ' 条</span><div class="aio-pages"><button disabled>‹</button><button class="on">1</button><button disabled>›</button></div></div>' +
    '</div>';
  }

  function renderTaskListen() {
    var rows = AIO.tasks.filter(function (t) { return t.status !== 'notstarted'; }).map(function (t) {
      var ended = t.status === 'ended';
      var op = ended
        ? AIO.lk('go-review', '查看', { id: t.id }) + '<span class="aio-muted aio-hint-sm">已结束</span>'
        : AIO.lk('go-review', '去评课', { id: t.id });
      return '<tr>' +
        '<td><div class="aio-cell-title">' + esc(t.name) + '</div></td>' +
        '<td class="aio-muted">' + esc(t.start) + '</td><td class="aio-muted">' + esc(t.end) + '</td>' +
        '<td>' + esc(t.publisher) + '</td><td class="aio-muted">' + esc(t.publishTime) + '</td>' +
        '<td>' + AIO.reportStats(t).sessions + ' 节</td><td>' + t.reviewCount + ' 条</td>' +
        '<td>' + AIO.statusTag(t.status) + '</td>' +
        '<td class="aio-ops">' + op + '</td>' +
      '</tr>';
    }).join('');
    return taskSearch() + '<div class="aio-tablewrap"><table class="aio-table"><thead><tr>' +
      '<th>任务名称</th><th>开始时间</th><th>截止时间</th><th>发布人</th><th>发布时间</th><th>报课节数</th><th>评课条数</th><th>状态</th><th>操作</th>' +
      '</tr></thead><tbody>' + rows + '</tbody></table></div>';
  }

  function renderTaskReport() {
    // 未开始的任务普通老师不可见
    var rows = AIO.tasks.filter(function (t) { return t.status !== 'notstarted'; }).map(function (t) {
      var rs = t.myReport > 0 ? '<span class="aio-badge aio-badge-ok">已报课 ' + t.myReport + ' 次</span>' : '<span class="aio-badge aio-badge-mute">未报课</span>';
      var op = AIO.lk('go-report', '查看', { id: t.id }) +
        (t.status === 'ended' ? '' : AIO.lk('go', '去报课', { view: 'aio-report-create', id: t.id }));
      return '<tr>' +
        '<td><div class="aio-cell-title">' + esc(t.name) + '</div></td>' +
        '<td>' + esc(t.publisher) + '</td>' +
        '<td class="aio-muted">' + esc(t.start) + '</td><td class="aio-muted">' + esc(t.end) + '</td>' +
        '<td>' + AIO.statusTag(t.status) + '</td>' +
        '<td>' + rs + '</td>' +
        '<td>' + AIO.lk('reviewers', t.myReviewers.length + ' 人', { id: t.id }) + '</td>' +
        '<td class="aio-ops">' + op + '</td>' +
      '</tr>';
    }).join('');
    return taskSearch() + '<div class="aio-tablewrap"><table class="aio-table"><thead><tr>' +
      '<th>任务名称</th><th>发布人</th><th>开始时间</th><th>截止时间</th><th>任务状态</th><th>报课状态</th><th>评我课老师</th><th>操作</th>' +
      '</tr></thead><tbody>' + rows + '</tbody></table></div>';
  }

  function taskSearch() {
    return '<div class="aio-toolbar"><div class="aio-filters">' +
      searchField('任务名称', '<input class="aio-input" placeholder="搜索任务/发布人">') +
      searchField('状态', selOf(['进行中', '已结束'])) +
      searchField('起止时间', AIO.dateRange()) +
      searchField('发布人', '<input class="aio-input" placeholder="发布人">') +
      '<button class="aio-btn-ghost" data-act="noop">' + AIO.icon('search', 15) + '查询</button>' +
      '<button class="aio-btn-ghost" data-act="noop">我发布的</button>' +
      '</div></div>';
  }

  AIO.register('aio-home', function () {
    var main;
    if (AIO.homeTab === 'push') main = renderPushTab();
    else {
      var sub = '<div class="aio-subtabs">' +
        '<button class="' + (AIO.taskTab === 'listen' ? 'on' : '') + '" data-act="tasktab" data-tab="listen">我要听课</button>' +
        '<button class="' + (AIO.taskTab === 'report' ? 'on' : '') + '" data-act="tasktab" data-tab="report">我要报课</button>' +
        '</div>';
      main = '<div class="aio-panel">' + sub + (AIO.taskTab === 'listen' ? renderTaskListen() : renderTaskReport()) + '</div>';
    }
    return '<div class="aio-page">' +
      '<header class="aio-head">' +
        '<div><h1 class="aio-h1">' + AIO.icon('door', 22) + ' AI 听评课</h1>' +
        '<p class="aio-sub">推门听课 · 听评课任务 · AI 课例分析</p></div>' +
        roleSwitch() +
      '</header>' +
      adminEntries() +
      '<div class="aio-maintabs">' +
        '<button class="' + (AIO.homeTab === 'push' ? 'on' : '') + '" data-act="hometab" data-tab="push">' + AIO.icon('door', 16) + '推门听课</button>' +
        '<button class="' + (AIO.homeTab === 'task' ? 'on' : '') + '" data-act="hometab" data-tab="task">' + AIO.icon('tasks', 16) + '听评课任务</button>' +
      '</div>' +
      main +
    '</div>';
  });

  /* ---------------- 新建推门听课 ---------------- */
  AIO.register('aio-push-create', {
    render: function (ctx) {
      var p = ctx.id ? AIO.pushLessons.filter(function (x) { return x.id === ctx.id; })[0] : null;
      var title = p ? '编辑推门听课' : '新建推门听课';
      function pick(label, req, val, act, ph) {
        return '<div class="aio-frow"><label>' + (req ? '<i class="aio-req">*</i>' : '') + esc(label) + '</label>' +
          '<button class="aio-picker" data-act="' + act + '"><span class="' + (val ? '' : 'ph') + '">' + esc(val || ph) + '</span>' + AIO.icon('plus', 15) + '</button></div>';
      }
      return '<div class="aio-page aio-form">' +
        AIO.backBar(title) +
        '<div class="aio-sheet">' +
          AIO.mediaResourceSection(p) +
          '<section class="aio-fsec"><h3>基础信息</h3>' +
            '<div class="aio-frow"><label><i class="aio-req">*</i>课程名称</label><input class="aio-input" value="' + esc(p ? p.name : '') + '" placeholder="请输入课程名称"></div>' +
            pick('授课老师', true, p ? p.teachers.join('、') : '', 'pick-teacher', '点击选择授课老师') +
            '<div class="aio-fcol2">' +
              pick('学科', true, p ? p.subject : '', 'pick-subject', '选择学科') +
              pick('年级', true, p ? p.grade : '', 'pick-grade', '选择年级') +
            '</div>' +
            '<div class="aio-fcol2">' +
              pick('班级', false, '', 'pick-class', '选择班级（选填）') +
              '<div class="aio-frow"><label>听课时间</label><input class="aio-input" type="datetime-local"></div>' +
            '</div>' +
            pick('课堂地点', false, '', 'pick-place', '选择地点（选填）') +
            '<div class="aio-frow"><label>课堂说明</label><textarea class="aio-input" rows="3" placeholder="课堂说明（选填）"></textarea></div>' +
          '</section>' +
          '<section class="aio-fsec"><h3>评价量表</h3>' +
            pick('评价量表', true, p ? '课堂教学综合评价量规（内置）' : '', 'pick-rubric', '选择评价量表') +
          '</section>' +
        '</div>' +
        '<footer class="aio-formbar">' +
          '<button class="aio-btn-ghost" data-act="back">取消</button>' +
          '<button class="aio-btn-ghost" data-act="save-draft">暂存草稿</button>' +
          '<button class="aio-btn-primary" data-act="gen-ai">' + AIO.icon('ai', 16) + '生成 AI 评课分析</button>' +
        '</footer>' +
      '</div>';
    }
  });

  AIO.backBar = function (title, sub) {
    return '<div class="aio-backbar"><button class="aio-back" data-act="back">' + AIO.icon('back', 18) + '返回</button>' +
      '<h2>' + esc(title) + '</h2>' + (sub ? '<span class="aio-backsub">' + esc(sub) + '</span>' : '') + '</div>';
  };
  AIO.uploadBox = function (hint, files) {
    var list = (files || []).map(function (f) {
      return '<div class="aio-fileitem">' + AIO.icon('file', 15) + '<span>' + esc(f) + '</span>' + AIO.icon('close', 14) + '</div>';
    }).join('');
    return '<div class="aio-upload"><button class="aio-upbtn" data-act="noop">' + AIO.icon('plus', 15) + '上传文件</button><p class="aio-uphint">' + esc(hint) + '</p>' + (list ? '<div class="aio-filelist">' + list + '</div>' : '') + '</div>';
  };

  /* ---------------- 进入评课（卡片列表） ---------------- */
  AIO.register('aio-listen-enter', {
    render: function (ctx) {
      var t = AIO.taskById(ctx.id) || AIO.tasks[0];
      var cards = AIO.courses.filter(function (c) { return c.taskId === t.id; }).map(function (c) {
        return '<button class="aio-ccard" data-act="go-evaluate" data-id="' + c.id + '">' +
          AIO.coverThumb(c) +
          '<div class="aio-ccard-b"><div class="aio-ccard-t">' + esc(c.name) + '</div>' +
          '<div class="aio-ccard-meta">' + esc(c.grade) + ' · ' + esc(c.subject) + ' · 开课：' + esc(c.teacher) + '</div>' +
          '<div class="aio-ccard-m"><span>' + AIO.icon('clock', 13) + esc(c.time) + '</span><span class="aio-prog">评课 ' + c.done + '/' + c.total + '</span></div>' +
          '</div></button>';
      }).join('');
      return '<div class="aio-page">' + AIO.backBar('评课任务 · 进入评课', t.name) +
        AIO.taskInfoCards(t) +
        '<div class="aio-secttl"><span class="aio-secttl-bar"></span>待评课程（' + AIO.courses.filter(function (c) { return c.taskId === t.id; }).length + '）<i>仅展示配对给本人的开课老师课程</i></div>' +
        '<div class="aio-cgrid">' + cards + '</div></div>';
    }
  });

  /* ---------------- 共享：媒体主栏（视频 + 横向切片条 + 教案，左侧常驻） ---------------- */
  // 课程详情 / 评课执行共用：视频与切片始终展示，其余内容在右侧侧栏
  function mediaBlock(c, opts) {
    var player = AIO.slicePlayer ? AIO.slicePlayer(c, { stack: true }) : '';
    var noPlans = !!(opts && opts.noPlans);
    var plans = (c.plans || []).map(function (p) {
      return '<button class="aio-planfile" data-act="plans" data-id="' + c.id + '">' + AIO.icon('file', 15) + esc(p) + '</button>';
    }).join('');
    var plansCard = (plans && !noPlans)
      ? '<div class="aio-card aio-mediaplans"><div class="aio-card-h">教案设计</div><div class="aio-card-b"><div class="aio-planrow">' + plans + '</div></div></div>'
      : '';
    return '<div class="aio-mediamain">' + player + plansCard + '</div>';
  }
  // 教案设计文件行（供课程基础信息 / 评课基础信息 tab 复用）
  AIO.plansRow = function (c) {
    var plans = (c.plans || []).map(function (p) {
      return '<button class="aio-planfile" data-act="plans" data-id="' + c.id + '">' + AIO.icon('file', 15) + esc(p) + '</button>';
    }).join('');
    return plans ? '<div class="aio-planrow">' + plans + '</div>' : '<span class="aio-muted">暂无教案</span>';
  };
  AIO.mediaBlock = mediaBlock; // 供 AI 课例分析页（charts.js）复用

  /* ---------------- 评课执行 ---------------- */
  // 左侧：音视频 + 教学切片；右侧：课程基础信息 / 量表 / AI 课例分析（多 Tab）
  AIO.evalTab = AIO.evalTab || 'score';
  AIO.register('aio-evaluate', {
    render: function (ctx) {
      var c = AIO.courseById(ctx.id) || AIO.courses[0];
      var t = AIO.taskById(c.taskId);
      var tabs = [['base', '课程基础信息'], ['score', '量表'], ['ai', 'AI 课例分析']];
      var tab = (tabs.some(function (x) { return x[0] === AIO.evalTab; })) ? AIO.evalTab : 'score';
      var bar = '<div class="aio-subtabs">' + tabs.map(function (tb) { return '<button class="' + (tab === tb[0] ? 'on' : '') + '" data-act="evaltab" data-tab="' + tb[0] + '">' + tb[1] + '</button>'; }).join('') + '</div>';
      var body;
      if (tab === 'base') body = cdBase(c);
      else if (tab === 'ai') body = AIO.anaInline ? AIO.anaInline(c, { bare: true }) : '';
      else body = AIO.scorePanel(t ? t.rubric : '内置量规', true);
      var side = bar + '<div class="aio-mediabody">' + body + '</div>';
      return '<div class="aio-page">' + AIO.backBar('评课执行', c.name + ' · ' + c.teacher) +
        '<div class="aio-mediagrid">' + mediaBlock(c, { noPlans: true }) +
          '<aside class="aio-mediaside">' + side + '</aside>' +
        '</div></div>';
    },
    mount: function () { if (AIO.evalTab === 'ai' && AIO.mountAnaCharts) AIO.mountAnaCharts(); }
  });

  AIO.miniAnalysis = function (c) {
    return '<ul class="aio-bullets">' +
      '<li><b class="t-ok">课堂亮点</b>情境导入自然，问题链设计有梯度，学生参与度高。</li>' +
      '<li><b class="t-warn">主要问题</b>教师讲授时长偏多，留给学生自主探究时间略短。</li>' +
      '<li><b class="t-brand">AI 建议</b>可增加 1-2 次小组合作任务，提升学生话语占比。</li>' +
      '</ul><div class="aio-aiscore">AI 综合评分 <b>' + (c.score || 88) + '</b></div>';
  };
  // 说话人配色（老师 / 各学生分别着色，便于区分）
  AIO.speakerColor = { '老师': '#e63323', '学生1': '#2563eb', '学生2': '#16a34a', '学生3': '#d97706', '学生4': '#7c3aed', '学生5': '#0891b2' };
  AIO.transcript = [
    ['00:18', '老师', '同学们，上课前老师先问大家一个生活里的问题：把一个蛋糕平均分给两个人，每人分到多少？'],
    ['00:31', '学生1', '每人分到半个！'],
    ['00:39', '老师', '很好，那"半个"在数学上该怎么表示呢？谁来试试？'],
    ['00:47', '学生2', '可以写成二分之一。'],
    ['00:56', '老师', '非常棒。今天我们就来认识这样的数——分数。请看大屏幕。'],
    ['04:42', '老师', '我们先来理解一个很重要的概念——单位"1"。把这一张纸看作一个整体，它就是单位"1"。'],
    ['05:20', '学生3', '老师，那一堆苹果也可以看成单位"1"吗？'],
    ['05:31', '老师', '问得非常好！单位"1"既可以是一个物体，也可以是一些物体组成的整体。'],
    ['07:12', '老师', '把单位"1"平均分成若干份，表示这样一份或几份的数，就叫分数。谁能举个例子？'],
    ['07:40', '学生4', '把一个圆平均分成4份，取其中3份，就是四分之三。'],
    ['07:53', '老师', '完全正确。分母表示平均分的份数，分子表示取了其中几份。'],
    ['13:28', '老师', '接下来分组探究：分数和除法有什么关系？请各小组讨论，3分钟后汇报。'],
    ['16:52', '学生1', '我们组发现，二分之一就等于1除以2。'],
    ['17:06', '学生5', '我们补充，把3块饼平均分给4个人，每人四分之三块，也就是3除以4。'],
    ['17:21', '老师', '两个组都抓住了关键：被除数相当于分子，除数相当于分母。'],
    ['18:02', '学生2', '那除数能不能是0呢？'],
    ['18:11', '老师', '这个问题很有价值！也就是分母能不能为0，同学们想一想。'],
    ['18:26', '学生3', '不能，因为不能把东西平均分成0份。'],
    ['18:36', '老师', '对，所以分母不能为0，这是分数的一个重要规定。'],
    ['23:05', '老师', '下面进入当堂检测，第一题面向全体，第二题是拓展题，先独立完成。'],
    ['27:12', '学生4', '老师，第二题我用画图的方法做出来了。'],
    ['27:26', '老师', '很好，能把抽象问题转化成图形，这是很重要的数学思想。'],
    ['31:33', '老师', '这节课我们认识了分数，谁能用一句话总结今天的收获？'],
    ['32:02', '学生5', '我知道了把单位"1"平均分，表示其中几份的数就是分数。'],
    ['32:16', '学生1', '我还学会了分数和除法的关系。'],
    ['32:31', '老师', '很好，课后请大家找一找生活中的分数，下节课分享。下课！']
  ];
  AIO.transcriptHtml = function () {
    var lines = AIO.transcript;
    var head = '<div class="aio-tsbar"><span>共 ' + lines.length + ' 条 · 全程记录</span>' +
      '<span class="aio-tslegend">' + ['老师', '学生1', '学生2', '学生3', '学生4', '学生5'].map(function (s) {
        return '<i style="--rc:' + AIO.speakerColor[s] + '">' + esc(s) + '</i>';
      }).join('') + '</span></div>';
    var body = lines.map(function (l) {
      var color = AIO.speakerColor[l[1]] || '#64748b';
      var cls = l[1] === '老师' ? 'is-t' : 'is-s';
      return '<div class="aio-tline ' + cls + '">' +
        '<span class="aio-trole" style="--rc:' + color + '">' + esc(l[1]) + '</span>' +
        '<div class="aio-tbody"><span class="aio-ttime">' + esc(l[0]) + '</span><p>' + esc(l[2]) + '</p></div>' +
      '</div>';
    }).join('');
    return '<div class="aio-transcript">' + head + body + '</div>';
  };

  // 评分面板（评课执行 / 量表预览）
  // 评分组件多格式：星级 / 数字输入 / 滑块 / 等级 / 十分制
  var SCORE_LEVELS = [['优秀', 1], ['良好', 0.85], ['合格', 0.7], ['待改进', 0.5]];
  function scoreControl(d, idx, editable) {
    var act = editable ? 'score-pick' : 'noop';
    var dis = editable ? '' : ' disabled';
    var style = d.style || 'star';
    if (style === 'number') {
      return '<div class="aio-scnum"><input class="aio-input aio-scnum-in" type="number" min="0" max="' + d.weight + '" step="0.5" placeholder="0" data-scorenum="' + idx + '" data-max="' + d.weight + '"' + dis + '><span class="aio-scnum-suffix">/ ' + d.weight + ' 分</span></div>';
    }
    if (style === 'slider') {
      return '<div class="aio-scslider"><input type="range" class="aio-range" min="0" max="100" value="0" data-scorerange="' + idx + '"' + dis + '><span class="aio-scslider-v" data-scorelabel="' + idx + '">0%</span></div>';
    }
    if (style === 'level') {
      return '<div class="aio-sclevels">' + SCORE_LEVELS.map(function (l) {
        return '<button class="aio-sclevel" data-act="' + act + '" data-kind="one" data-dim="' + idx + '" data-ratio="' + l[1] + '"' + dis + '>' + esc(l[0]) + '</button>';
      }).join('') + '</div>';
    }
    if (style === 'tenpoint') {
      var b = '';
      for (var n = 1; n <= 10; n++) b += '<button class="aio-scnumbtn" data-act="' + act + '" data-kind="seq" data-dim="' + idx + '" data-v="' + n + '" data-max="10"' + dis + '>' + n + '</button>';
      return '<div class="aio-scnums">' + b + '</div>';
    }
    var stars = '';
    for (var k = 1; k <= 5; k++) stars += '<button class="aio-star" data-act="' + act + '" data-kind="seq" data-dim="' + idx + '" data-v="' + k + '" data-max="5"' + dis + '>' + AIO.icon('star', 18) + '</button>';
    return '<div class="aio-stars">' + stars + '</div>';
  }
  AIO.scorePanel = function (rubricName, editable) {
    var groups = {};
    DIMS.forEach(function (d) { (groups[d.group] = groups[d.group] || []).push(d); });
    var html = Object.keys(groups).map(function (g) {
      var items = groups[g].map(function (d, i) {
        var idx = DIMS.indexOf(d);
        if (d.type === 'score') {
          return '<div class="aio-scrow" data-dimrow="' + idx + '" data-style="' + (d.style || 'star') + '" data-ratio="0">' +
            '<div class="aio-scname"><span>' + esc(d.name) + '</span><span class="aio-scmeta"><span class="aio-wt">' + d.weight + ' 分</span><span class="aio-scgot" data-scoregot="' + idx + '">得 0.0 分</span></span></div>' +
            '<div class="aio-scctl">' + scoreControl(d, idx, editable) + '</div></div>';
        }
        return '<div class="aio-scrow"><div class="aio-scname"><span>' + esc(d.name) + '</span><span class="aio-wt wt-text">主观评价</span></div><textarea class="aio-input aio-sctext" rows="2" placeholder="填写评价…" ' + (editable ? '' : 'readonly') + '></textarea></div>';
      }).join('');
      return '<div class="aio-scgroup"><h4>' + esc(g) + '</h4>' + items + '</div>';
    }).join('');
    return '<div class="aio-card aio-scorecard"><div class="aio-card-h">' + AIO.icon('rubric', 16) + ' ' + esc(rubricName) + '<span class="aio-card-hx" id="aioScoreTotal">合计 0.0 分</span></div>' +
      '<div class="aio-card-b aio-scorebody">' + html + '</div>' +
      (editable ? '<div class="aio-scfoot"><button class="aio-btn-ghost" data-act="save-eval">保存草稿</button><button class="aio-btn-primary" data-act="submit-eval">提交评课</button></div>' : '') +
    '</div>';
  };

  /* ---------------- 报课·查看 ---------------- */
  AIO.register('aio-report-view', {
    render: function (ctx) {
      var t = AIO.taskById(ctx.id) || AIO.tasks[0];
      var cards = AIO.courses.filter(function (c) { return c.taskId === t.id && c.teacher === '李慧'; });
      if (!cards.length) cards = AIO.courses.filter(function (c) { return c.taskId === t.id; }).slice(0, 2);
      var cardHtml = cards.map(function (c) {
        var locked = c.done > 0;           // 已有≥1条已提交评价 ⇒ 已锁定（不可改/删，点击编辑仅提示）
        var isDraft = c.submit === 'draft';
        var menu = AIO.kebab([
          { act: 'report-info', text: '详情', data: { id: c.id }, icon: 'eye' },
          { act: 'report-edit', text: '编辑', data: { id: c.id, locked: locked ? 1 : 0 }, icon: 'edit' },
          { act: 'report-del', text: '删除', data: { id: c.id, locked: locked ? 1 : 0 }, icon: 'trash', danger: true }
        ]);
        // 封面左下角状态：草稿优先，其次 AI 分析状态
        var coverState = isDraft
          ? '<span class="aio-rcard-cstate"><span class="aio-badge aio-badge-warn">草稿</span></span>'
          : '<span class="aio-rcard-cstate">' + AIO.aiTag(c.ai) + '</span>';
        // 统计胶囊：评课进度（完成态高亮）+ 综合得分（有分才显示）
        var progDone = (c.total > 0 && c.done >= c.total);
        var chips = '<span class="aio-rcard-chip' + (progDone ? ' is-done' : '') + '">' + AIO.icon('rubric', 13) + '评课 ' + c.done + '/' + c.total + '</span>' +
          (c.score != null ? '<span class="aio-rcard-chip is-score">' + AIO.icon('star', 13) + c.score + ' 分</span>' : '');
        // 三个独立按钮：报告对比 / 教学反思 / AI报告（AI 完成才可点）
        var btns = '<button class="aio-btn-ghost aio-btn-sm" data-act="go" data-view="aio-report-compare" data-id="' + c.id + '">报告对比</button>' +
          '<button class="aio-btn-ghost aio-btn-sm" data-act="reflection" data-id="' + t.id + '" data-course="' + c.id + '">教学反思</button>' +
          (c.ai === 'done' ? '<button class="aio-btn-primary aio-btn-sm" data-act="open-report" data-id="' + c.id + '">' + AIO.icon('chart', 14) + 'AI报告</button>' : '<button class="aio-btn-ghost aio-btn-sm" disabled>AI报告</button>');
        // AI 完成→点封面看 AI 报告；草稿/分析中/失败→点封面进入「报课基础信息」
        var clickAct = c.ai === 'done' ? 'open-report' : 'report-info';
        return '<article class="aio-ccard aio-rcard">' +
          '<div class="aio-ccard-click aio-rcard-cover" data-act="' + clickAct + '" data-id="' + c.id + '">' +
            AIO.coverThumb(c) +
            coverState +
          '</div>' +
          '<div class="aio-rcard-kebab">' + menu + '</div>' +
          '<div class="aio-rcard-body">' +
            '<h4 class="aio-rcard-title">' + esc(c.name) + '</h4>' +
            '<div class="aio-rcard-meta">' + esc(c.stage) + ' · ' + esc(c.grade) + ' · ' + esc(c.subject) + '</div>' +
            '<div class="aio-rcard-time">' + AIO.icon('clock', 13) + '<span>' + esc(c.time) + '</span></div>' +
            '<div class="aio-rcard-stats">' + chips + '</div>' +
          '</div>' +
          '<div class="aio-rcard-foot">' + btns + '</div>' +
        '</article>';
      }).join('');
      return '<div class="aio-page">' + AIO.backBar('报课 · 查看', t.name) +
        AIO.taskInfoCards(t) +
        '<div class="aio-toolbar"><div class="aio-secttl"><span class="aio-secttl-bar"></span>我的报课（' + cards.length + '）</div><div class="aio-ops">' +
          '<button class="aio-btn-primary" data-act="go" data-view="aio-report-create" data-id="' + t.id + '">' + AIO.icon('plus', 16) + '添加新报课</button>' +
        '</div></div>' +
        '<div class="aio-cgrid">' + cardHtml + '</div></div>';
    }
  });

  /* ---------------- 报课填写 ---------------- */
  AIO.register('aio-report-create', {
    render: function () {
      function pick(label, req, act, ph) {
        return '<div class="aio-frow"><label>' + (req ? '<i class="aio-req">*</i>' : '') + esc(label) + '</label>' +
          '<button class="aio-picker" data-act="' + act + '"><span class="ph">' + esc(ph) + '</span>' + AIO.icon('plus', 15) + '</button></div>';
      }
      return '<div class="aio-page aio-form">' + AIO.backBar('报课填写') +
        '<div class="aio-sheet">' +
          AIO.mediaResourceSection(null) +
          '<section class="aio-fsec"><h3>课程信息</h3>' +
            '<div class="aio-frow"><label><i class="aio-req">*</i>课程名称</label><input class="aio-input" placeholder="请输入课程名称"></div>' +
            '<div class="aio-fcol2">' + pick('学科', true, 'pick-subject', '选择学科') + pick('学段', true, 'pick-stage', '选择学段') + '</div>' +
            '<div class="aio-fcol2">' + pick('年级', true, 'pick-grade', '选择年级') + pick('班级', false, 'pick-class', '选择班级（选填）') + '</div>' +
            '<div class="aio-fcol2"><div class="aio-frow"><label>课堂时间</label><input class="aio-input" type="datetime-local"></div>' + pick('上课地点', false, 'pick-place', '选择地点（选填）') + '</div>' +
            '<div class="aio-frow"><label>课程说明</label><div class="aio-ta-wrap"><textarea class="aio-input" rows="3" id="aioRepDesc" placeholder="课程说明（选填）"></textarea><button class="aio-aibtn" data-act="ai-text" data-target="aioRepDesc">' + AIO.icon('ai', 14) + 'AI 帮写 / 润色</button></div></div>' +
          '</section>' +
        '</div>' +
        '<footer class="aio-formbar">' +
          '<button class="aio-btn-ghost" data-act="back">取消</button>' +
          '<button class="aio-btn-ghost" data-act="save-draft">保存草稿</button>' +
          '<button class="aio-btn-primary" data-act="gen-ai">提交（提交后 AI 开始分析）</button>' +
        '</footer></div>';
    }
  });

  /* ---------------- 报课基础信息（与报课填写同界面，按状态决定可否修改） ---------------- */
  AIO.register('aio-report-info', {
    render: function (ctx) {
      var c = AIO.courseById(ctx.id) || AIO.courses[0];
      var locked = c.done > 0;        // 已有评价 ⇒ 只读
      var ro = locked;
      // 状态提示条
      var banner = '';
      if (locked) banner = '<div class="aio-formnote warn">' + AIO.icon('rubric', 15) + '该报课已有评价，基础信息仅可查看，不可修改。</div>';
      else if (c.submit === 'draft') banner = '<div class="aio-formnote info">' + AIO.icon('edit', 15) + '当前为草稿，完善信息后可提交，提交后 AI 开始分析。</div>';
      else if (c.ai === 'analyzing') banner = '<div class="aio-formnote info">' + AIO.icon('ai', 15) + 'AI 正在分析中，可继续编辑基础信息。</div>';
      else if (c.ai === 'failed') banner = '<div class="aio-formnote warn">' + AIO.icon('ai', 15) + 'AI 分析失败，可编辑后重新提交分析。</div>';
      function row(label, val, req) {
        return '<div class="aio-frow"><label>' + (req ? '<i class="aio-req">*</i>' : '') + esc(label) + '</label>' +
          '<input class="aio-input" value="' + esc(val || '') + '"' + (ro ? ' readonly' : '') + '></div>';
      }
      var foot = ro
        ? '<button class="aio-btn-ghost" data-act="back">返回</button>'
        : '<button class="aio-btn-ghost" data-act="back">取消</button>' +
          '<button class="aio-btn-ghost" data-act="save-draft">保存草稿</button>' +
          (c.ai === 'failed'
            ? '<button class="aio-btn-primary" data-act="gen-ai">' + AIO.icon('ai', 16) + '重新提交分析</button>'
            : '<button class="aio-btn-primary" data-act="gen-ai">提交</button>');
      return '<div class="aio-page aio-form">' + AIO.backBar('报课基础信息', c.name) +
        (banner || '') +
        '<div class="aio-sheet">' +
          AIO.mediaResourceSection(c, { readonly: ro }) +
          '<section class="aio-fsec"><h3>课程信息</h3>' +
            row('课程名称', c.name, true) +
            '<div class="aio-fcol2">' + row('学科', c.subject, true) + row('学段', c.stage, true) + '</div>' +
            '<div class="aio-fcol2">' + row('年级', c.grade, true) + row('班级', '1班') + '</div>' +
            '<div class="aio-fcol2"><div class="aio-frow"><label>课堂时间</label><input class="aio-input" value="' + esc(c.time) + '"' + (ro ? ' readonly' : '') + '></div>' + row('上课地点', '录播教室1') + '</div>' +
            '<div class="aio-frow"><label>课程说明</label><textarea class="aio-input" rows="3"' + (ro ? ' readonly' : '') + '>本节课以核心素养为导向，情境导入、合作探究、当堂检测层层推进。</textarea></div>' +
          '</section>' +
        '</div>' +
        '<footer class="aio-formbar">' + foot + '</footer>' +
      '</div>';
    }
  });

  /* ---------------- 课程详情 ---------------- */
  AIO.cdTab = 'base';
  AIO.register('aio-course-detail', {
    render: function (ctx) {
      var c = AIO.courseById(ctx.id) || AIO.courses[0];
      // AI 课例分析与 基础/评课/反思/量表 同级，作为一个 Tab
      var tabs = [['base', '基础'], ['review', '评课'], ['reflect', '反思'], ['rubric', '量表'], ['ai', 'AI 课例分析']];
      if (AIO.cdTab === 'media') AIO.cdTab = 'base';
      var bar = '<div class="aio-subtabs">' + tabs.map(function (tb) { return '<button class="' + (AIO.cdTab === tb[0] ? 'on' : '') + '" data-act="cdtab" data-tab="' + tb[0] + '">' + tb[1] + '</button>'; }).join('') + '</div>';
      var body;
      if (AIO.cdTab === 'review') body = cdReview(c);
      else if (AIO.cdTab === 'reflect') body = cdReflect(c);
      else if (AIO.cdTab === 'rubric') body = '<div class="aio-card"><div class="aio-card-b">' + AIO.scorePanel('课堂教学综合评价量规（内置）', false) + '</div></div>';
      else if (AIO.cdTab === 'ai') body = AIO.anaInline ? AIO.anaInline(c, { bare: true }) : '';
      else body = cdBase(c);
      var side = bar + '<div class="aio-mediabody">' + body + '</div>';
      return '<div class="aio-page">' + AIO.backBar('课程详情', c.name) +
        '<div class="aio-mediagrid">' + mediaBlock(c, { noPlans: true }) +
          '<aside class="aio-mediaside">' + side + '</aside>' +
        '</div></div>';
    },
    mount: function () { if (AIO.cdTab === 'ai' && AIO.mountAnaCharts) AIO.mountAnaCharts(); }
  });
  // 课程基础信息（含教案设计，供课程详情 / 评课执行复用）
  function cdBase(c) {
    var rows = [['课程名称', c.name], ['授课老师', c.teacher], ['学段 / 年级', c.stage + ' / ' + c.grade], ['学科', c.subject], ['课堂时间', c.time], ['评课进度', c.done + '/' + c.total], ['综合评分', c.score != null ? c.score + ' 分' : '—']];
    return '<div class="aio-card"><div class="aio-card-h">课程基础信息</div><div class="aio-card-b"><div class="aio-deflist">' +
      rows.map(function (r) { return '<div class="aio-defrow"><span>' + esc(r[0]) + '</span><b>' + esc(r[1]) + '</b></div>'; }).join('') + '</div>' +
      '<div class="aio-base-plans"><div class="aio-base-plans-h">' + AIO.icon('file', 14) + ' 教案设计</div>' + AIO.plansRow(c) + '</div>' +
      '</div></div>';
  }
  AIO.cdBase = cdBase;
  function cdReview(c) {
    var revs = [['周敏', 91, '目标明确，重难点突出，课堂节奏把控好。'], ['刘洋', 89, '互动充分，建议增加分层练习。']];
    var task = AIO.taskById(c.taskId);
    // v2 §3.1.4/§4.2.2/决策4：匿名仅对开课老师（普通老师视角）隐藏评课人，管理员始终可见
    var anon = !!(task && task.anonymous) && AIO.role !== 'admin';
    var note = task && task.anonymous
      ? '<span class="aio-card-hx">' + (AIO.role === 'admin' ? '评课匿名：开课老师不可见评课人（管理员可见）' : '评课匿名：评课人已隐藏') + '</span>'
      : '';
    return '<div class="aio-card"><div class="aio-card-h">评课详情（评课老师评价）' + note + '</div><div class="aio-card-b">' +
      revs.map(function (r, i) {
        var label = anon ? '评课老师 ' + String.fromCharCode(65 + i) : r[0];
        var ava = anon ? String.fromCharCode(65 + i) : r[0].slice(-2);
        return '<div class="aio-revitem"><span class="aio-ava">' + esc(ava) + '</span><div><div class="aio-revh"><b>' + esc(label) + '</b><span class="aio-score">' + r[1] + ' 分</span></div><p>' + esc(r[2]) + '</p></div></div>';
      }).join('') +
      '</div></div>';
  }
  function cdReflect(c) {
    return '<div class="aio-card"><div class="aio-card-h">教学反思</div><div class="aio-card-b"><div class="aio-reflectbox">' +
      '<p><b>反思正文：</b>本节课整体达成教学目标，学生在小组探究中表现积极。不足之处在于时间分配，新授环节偏长，导致当堂检测时间紧张。</p>' +
      '<p><b>改进计划：</b>下次授课压缩讲授时间，增加学生自主探究与展示环节，并设计分层练习。</p>' +
      '<p class="aio-muted">预计完成时间：2026-07-10</p></div></div></div>';
  }

  /* ---------------- 角色入口跳转 ---------------- */
  AIO.adminGuard = function () {
    if (AIO.role !== 'admin') { AIO.toast('请先切换为「管理员」角色'); return false; }
    return true;
  };

  /* ---------------- Toast ---------------- */
  AIO.toast = function (msg) {
    var el = document.getElementById('aio-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(AIO._tt);
    AIO._tt = setTimeout(function () { el.classList.remove('show'); }, 2200);
  };

  /* ---------------- 弹窗系统 ---------------- */
  AIO.modal = function (opts) {
    var root = document.getElementById('aio-modal-root');
    if (!root) return;
    var size = opts.size || '';
    root.innerHTML = '<div class="aio-mask" data-act="modal-close"></div>' +
      '<div class="aio-modal ' + size + '" role="dialog" aria-modal="true">' +
        '<header class="aio-modal-h"><h3>' + esc(opts.title) + '</h3><button class="aio-modal-x" data-act="modal-close">' + AIO.icon('close', 18) + '</button></header>' +
        '<div class="aio-modal-b">' + opts.body + '</div>' +
        (opts.footer === null ? '' : '<footer class="aio-modal-f">' + (opts.footer || '<button class="aio-btn-ghost" data-act="modal-close">取消</button><button class="aio-btn-primary" data-act="modal-close">确定</button>') + '</footer>') +
      '</div>';
    root.classList.add('open');
    if (opts.mount) opts.mount(root);
  };
  AIO.closeModal = function () {
    var root = document.getElementById('aio-modal-root');
    if (root) { root.classList.remove('open'); root.innerHTML = ''; }
  };

  /* ---------------- 共享弹窗 ---------------- */
  AIO.openAVPreview = function (name) {
    AIO.modal({
      title: '音视频预览', size: 'md',
      body: '<div class="aio-avplayer">' + AIO.icon('play', 56) + '<p>' + esc(name || '课堂实录.mp4') + '</p><div class="aio-avbar"><span style="width:38%"></span></div><div class="aio-avtime">14:20 / 38:05</div></div>',
      footer: null
    });
  };
  AIO.openLessonPlan = function (id) {
    var p = AIO.pushLessons.filter(function (x) { return x.id === id; })[0] || AIO.courseById(id) || { plans: ['教学设计.docx', '课件.pptx'] };
    var files = p.plans || [];
    var list = files.map(function (f, i) { return '<button class="aio-lp-file ' + (i === 0 ? 'on' : '') + '" data-act="lp-sel" data-i="' + i + '">' + AIO.icon('file', 15) + esc(f) + '</button>'; }).join('');
    AIO.modal({
      title: '教案设计预览', size: 'lg', footer: null,
      body: '<div class="aio-lp"><div class="aio-lp-list">' + list + '</div>' +
        '<div class="aio-lp-view" id="aioLpView"><div class="aio-lp-doc"><h4>' + esc(files[0] || '教学设计') + '</h4>' +
        '<p>一、教学目标</p><p>1. 知识与技能：理解并掌握本课核心概念……</p><p>2. 过程与方法：通过情境探究，培养分析与归纳能力……</p><p>二、教学重难点</p><p>重点：核心概念的建立；难点：在实际问题中的迁移运用。</p><p>三、教学过程</p><p>（一）情境导入（二）新授探究（三）当堂检测（四）小结提升。</p></div></div></div>'
    });
  };
  AIO.openRubricPicker = function () {
    var sysT = AIO.rubrics.builtin.map(function (r) { return rubricPick(r); }).join('');
    var cusT = AIO.rubrics.custom.map(function (r) { return rubricPick(r); }).join('');
    AIO.modal({
      title: '选择评价量表', size: 'md',
      body: '<div class="aio-rp"><div class="aio-subtabs aio-rp-tabs">' +
        '<button class="on" data-act="rp-tab" data-tab="sys">系统默认量表</button>' +
        '<button data-act="rp-tab" data-tab="cus">自定义量表</button></div>' +
        '<div class="aio-toolbar"><input class="aio-input" placeholder="搜索量表名称"></div>' +
        '<div class="aio-rp-list" data-rp="sys">' + sysT + '</div>' +
        '<div class="aio-rp-list hidden" data-rp="cus">' + cusT + '</div></div>',
      footer: '<button class="aio-btn-ghost" data-act="modal-close">取消</button><button class="aio-btn-primary" data-act="rp-confirm">确定</button>'
    });
  };
  function rubricPick(r) {
    return '<label class="aio-rp-item"><input type="radio" name="rp"><div><b>' + esc(r.name) + '</b><i>' + esc(r.stage) + ' · ' + esc(r.subject) + ' · 含 ' + r.dims.length + ' 维度</i></div></label>';
  }

  // 人员选择（带组织树）
  AIO.openPeoplePicker = function (title, onConfirm) {
    var tree = AIO.ORG.map(function (g, gi) {
      var mem = g.members.map(function (m) { return '<label class="aio-pp-mem"><input type="checkbox" class="aio-pp-cb" value="' + esc(m) + '"><span class="aio-ava">' + esc(m.slice(-2)) + '</span>' + esc(m) + '</label>'; }).join('');
      return '<div class="aio-pp-group"><div class="aio-pp-gh" data-act="pp-toggle" data-g="' + gi + '">' + AIO.icon('folder', 15) + esc(g.name) + '<span class="aio-pp-cnt">' + g.members.length + '</span></div><div class="aio-pp-mems">' + mem + '</div></div>';
    }).join('');
    AIO.modal({
      title: title || '选择教师（可多选）', size: 'md',
      body: '<div class="aio-pp"><div class="aio-toolbar"><input class="aio-input" placeholder="搜索教师姓名"></div>' +
        '<div class="aio-pp-body"><div class="aio-pp-tree">' + tree + '</div>' +
        '<div class="aio-pp-sel"><div class="aio-pp-selh">已选 <b id="aioPpCount">0</b> 人</div><div class="aio-pp-selist" id="aioPpSel"></div></div></div></div>',
      footer: '<button class="aio-btn-ghost" data-act="modal-close">取消</button><button class="aio-btn-primary" data-act="pp-confirm">确定</button>'
    });
    AIO._ppConfirm = onConfirm;
  };

  AIO.openReflection = function (taskId, courseId) {
    var t = AIO.taskById(taskId) || AIO.tasks[0];
    // 教学反思必须同时关联「任务」与「课程」（决策：两者皆为必填，不能只关联其一）
    var taskCourses = AIO.courses.filter(function (c) { return c.taskId === t.id; });
    var preCourse = courseId ? AIO.courseById(courseId) : null;
    var noCourse = taskCourses.length === 0;
    var courseField = noCourse
      ? '<input class="aio-input" value="该任务下暂无可关联课程" readonly>'
      : '<select class="aio-input" id="aioRfCourse"><option value="">选择课程</option>' +
          taskCourses.map(function (c) { return '<option value="' + esc(c.id) + '"' + (preCourse && preCourse.id === c.id ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') +
        '</select>';
    AIO.modal({
      title: '教学反思', size: 'md',
      body: '<div class="aio-rf">' +
        '<div class="aio-frow"><label><i class="aio-req">*</i>关联任务</label><input class="aio-input" id="aioRfTask" value="' + esc(t.name) + '" readonly></div>' +
        '<div class="aio-frow"><label><i class="aio-req">*</i>关联课程</label>' + courseField + '</div>' +
        '<div class="aio-frow"><label>反思正文</label><div class="aio-ta-wrap"><textarea class="aio-input" rows="4" id="aioRfBody" placeholder="撰写教学反思…"></textarea><button class="aio-aibtn" data-act="ai-text" data-target="aioRfBody">' + AIO.icon('ai', 14) + 'AI 生成 / 润色</button></div></div>' +
        '<div class="aio-frow"><label>改进计划</label><div class="aio-ta-wrap"><textarea class="aio-input" rows="3" id="aioRfPlan" placeholder="撰写改进计划…"></textarea><button class="aio-aibtn" data-act="ai-text" data-target="aioRfPlan">' + AIO.icon('ai', 14) + 'AI 生成 / 润色</button></div></div>' +
        '<div class="aio-frow"><label>预计完成时间</label><input class="aio-input" type="date"></div>' +
      '</div>',
      footer: '<button class="aio-btn-ghost" data-act="modal-close">取消</button><button class="aio-btn-primary" data-act="rf-save">保存</button>'
    });
  };
  // 保存教学反思：校验任务与课程均已关联
  AIO.saveReflection = function () {
    var taskEl = document.getElementById('aioRfTask');
    var courseEl = document.getElementById('aioRfCourse');
    if (!taskEl || !taskEl.value) { AIO.toast('请先关联听评课任务'); return; }
    if (!courseEl || !courseEl.value) { AIO.toast('请选择关联课程（任务与课程均为必填）'); return; }
    AIO.closeModal();
    AIO.toast('教学反思已保存');
  };

  // AI 生成模拟
  AIO.aiFill = function (targetId) {
    var el = document.getElementById(targetId);
    if (!el) return;
    var txt = '本节课围绕核心素养展开，情境创设贴近学生生活，问题链设计层层递进，课堂互动充分、学生参与度高；建议在新授后增设小组合作与展示环节，进一步提升学生自主建构与表达能力。';
    el.value = '';
    el.classList.add('aio-aiing');
    var i = 0;
    clearInterval(AIO._ai);
    AIO._ai = setInterval(function () {
      el.value = txt.slice(0, i += 2);
      if (i >= txt.length) { clearInterval(AIO._ai); el.classList.remove('aio-aiing'); }
    }, 24);
  };

  // 生成 AI 分析的长流程
  AIO.runAIAnalysis = function (then) {
    AIO.modal({
      title: 'AI 评课分析', size: 'sm', footer: null,
      body: '<div class="aio-genai"><div class="aio-genai-ic">' + AIO.icon('ai', 40) + '</div>' +
        '<p id="aioGenStep">正在解析音视频…</p>' +
        '<div class="aio-genbar"><span id="aioGenBar"></span></div>' +
        '<p class="aio-muted aio-genhint">该过程将在后台异步进行，完成后可在列表查看报告</p></div>'
    });
    var steps = ['正在解析音视频…', '识别课堂文字记录…', '分析教学行为与师生互动…', '比对评价量规维度…', '生成 AI 课例分析报告…'];
    var bar = document.getElementById('aioGenBar'), st = document.getElementById('aioGenStep');
    var i = 0;
    clearInterval(AIO._gen);
    AIO._gen = setInterval(function () {
      i++;
      if (bar) bar.style.width = Math.min(100, i * 20) + '%';
      if (st && steps[i]) st.textContent = steps[i];
      if (i >= 5) {
        clearInterval(AIO._gen);
        setTimeout(function () { AIO.closeModal(); AIO.toast('AI 分析已完成'); if (then) then(); }, 500);
      }
    }, 700);
  };

  /* ---------------- 事件委托 ---------------- */
  function onClick(e) {
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act');
    var id = el.getAttribute('data-id');
    var view = el.getAttribute('data-view');
    if (act !== 'kebab') AIO.closeKebabs();
    switch (act) {
      case 'noop': break;
      case 'kebab': toggleKebab(el); break;
      case 'role': AIO.role = el.getAttribute('data-role'); AIO.go('aio-home', {}, true); break;
      case 'hometab': AIO.homeTab = el.getAttribute('data-tab'); AIO.go('aio-home', {}, true); break;
      case 'tasktab': AIO.taskTab = el.getAttribute('data-tab'); AIO.go('aio-home', {}, true); break;
      case 'evaltab': AIO.evalTab = el.getAttribute('data-tab'); AIO.go('aio-evaluate', AIO.ctx, true); break;
      case 'cdtab': AIO.cdTab = el.getAttribute('data-tab'); AIO.go('aio-course-detail', AIO.ctx, true); break;
      case 'detailtab': AIO.detailTab = el.getAttribute('data-tab'); AIO.go(AIO.current, AIO.ctx, true); break;
      case 'anatab': AIO.anaTab = el.getAttribute('data-tab'); AIO.go(AIO.current, AIO.ctx, true); break;
      case 'go': AIO.go(view, { id: id }); break;
      case 'back': AIO.back(); break;
      case 'go-review': AIO.go('aio-listen-enter', { id: id }); break;
      case 'go-evaluate': AIO.evalTab = 'score'; AIO.go('aio-evaluate', { id: id }); break;
      case 'go-report': AIO.go('aio-report-view', { id: id }); break;
      case 'course-detail': AIO.cdTab = 'base'; AIO.go('aio-course-detail', { id: id }); break;
      case 'open-report': AIO.detailTab = 'ana'; AIO.go('aio-ai-analysis', { id: id }); break;
      case 'push-edit': AIO.go('aio-push-create', { id: id }); break;
      case 'push-retry': (function () { var lp = AIO.pushLessons.filter(function (x) { return x.id === id; })[0]; AIO.runAIAnalysis(function () { if (lp) { lp.ai = 'done'; lp.score = 86; } AIO.go('aio-home', {}, true); }); })(); break;
      case 'av': AIO.openAVPreview(el.getAttribute('data-name')); break;
      case 'slice-seek': if (AIO.sliceSeek) AIO.sliceSeek(el); break;
      case 'plans': AIO.openLessonPlan(id); break;
      case 'reviewers': AIO.openReviewersList(id); break;
      case 'reflection': AIO.openReflection(id, el.getAttribute('data-course')); break;
      case 'del': AIO.toast('已删除（演示）'); break;
      case 'cover-view': AIO.openCoverPreview(el.getAttribute('data-src')); break;
      case 'cover-change': AIO.toast('请选择新的封面图片（演示）'); break;
      case 'report-info': AIO.go('aio-report-info', { id: id }); break;
      case 'report-edit':
        if (el.getAttribute('data-locked') === '1') { AIO.toast('该报课已有评价，不可修改'); }
        else { AIO.go('aio-report-info', { id: id }); }
        break;
      case 'report-del':
        if (el.getAttribute('data-locked') === '1') AIO.toast('该报课已有评价，不可删除');
        else AIO.toast('已删除（演示）');
        break;
      case 'pick-teacher': AIO.openPeoplePicker('添加授课老师（可多选）', function (sel) { applyPick(el, sel.join('、')); }); break;
      case 'pick-subject': AIO.openSimplePick('选择学科', SUBJECTS, el); break;
      case 'pick-grade': AIO.openSimplePick('选择年级', GRADES, el); break;
      case 'pick-stage': AIO.openSimplePick('选择学段', STAGES, el); break;
      case 'pick-class': AIO.openSimplePick('选择班级', ['1班', '2班', '3班', '4班'], el); break;
      case 'pick-place': AIO.openSimplePick('选择地点', ['录播教室1', '录播教室2', '阶梯教室', '本班教室'], el); break;
      case 'pick-rubric': AIO.openRubricPicker(); break;
      case 'save-draft': AIO.toast('已暂存为草稿'); break;
      case 'gen-ai': AIO.runAIAnalysis(function () { AIO.go('aio-home', {}, true); }); break;
      case 'save-eval': AIO.toast('评课草稿已保存'); break;
      case 'submit-eval': AIO.confirmSubmitEval(); break;
      case 'score-pick': AIO.scorePick(el); break;
      case 'ai-text': AIO.aiFill(el.getAttribute('data-target')); break;
      case 'modal-close': AIO.closeModal(); break;
      case 'modal-toast': AIO.closeModal(); AIO.toast(el.getAttribute('data-msg')); break;
      case 'rf-save': AIO.saveReflection(); break;
      case 'urge-go':
        AIO.closeModal();
        if (el.getAttribute('data-type') === 'report') { AIO.homeTab = 'task'; AIO.taskTab = 'report'; AIO.go('aio-report-view', { id: el.getAttribute('data-id') }); }
        else { AIO.homeTab = 'task'; AIO.taskTab = 'listen'; AIO.go('aio-listen-enter', { id: el.getAttribute('data-id') }); }
        break;
      case 'rp-tab': modalTab(el, 'rp', 'aio-rp-list'); break;
      case 'rp-confirm': AIO.closeModal(); applyLastPicker('课堂教学综合评价量规（内置）'); AIO.toast('已选择评价量表'); break;
      case 'lp-sel': lpSelect(el); break;
      case 'pp-toggle': el.parentNode.classList.toggle('collapsed'); break;
      case 'pp-confirm': AIO.confirmPeople(); break;
      default:
        if (AIO.adminAction) AIO.adminAction(act, el, e);
    }
  }

  // 卡片三点菜单开合
  function toggleKebab(btn) {
    var wrap = btn.closest('.aio-kebab');
    if (!wrap) return;
    var willOpen = !wrap.classList.contains('open');
    AIO.closeKebabs(wrap);
    wrap.classList.toggle('open', willOpen);
  }
  // 点击空白处关闭所有三点菜单
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.aio-kebab')) AIO.closeKebabs();
  });

  function applyPick(triggerEl, text) {
    var span = triggerEl.querySelector('span');
    if (span) { span.textContent = text; span.classList.remove('ph'); }
  }
  AIO._lastPicker = null;
  AIO.openSimplePick = function (title, arr, triggerEl) {
    AIO._lastPicker = triggerEl;
    AIO.modal({
      title: title, size: 'sm',
      body: '<div class="aio-toolbar"><input class="aio-input" placeholder="搜索"></div><div class="aio-simplelist">' +
        arr.map(function (a) { return '<button class="aio-simple-item" data-act="simple-pick" data-v="' + esc(a) + '">' + esc(a) + '</button>'; }).join('') + '</div>',
      footer: null
    });
  };
  function applyLastPicker(text) { if (AIO._lastPicker) applyPick(AIO._lastPicker, text); }

  // simple-pick handled here (added to switch via adminAction fallback won't catch) -> patch:
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act="simple-pick"]');
    if (!el) return;
    applyLastPicker(el.getAttribute('data-v'));
    AIO.closeModal();
  });

  function modalTab(el, key, listCls) {
    var root = document.getElementById('aio-modal-root');
    root.querySelectorAll('[data-act="' + el.getAttribute('data-act') + '"]').forEach(function (b) { b.classList.remove('on'); });
    el.classList.add('on');
    var tab = el.getAttribute('data-tab');
    root.querySelectorAll('.' + listCls).forEach(function (l) { l.classList.toggle('hidden', l.getAttribute('data-' + key) !== tab); });
  }
  function lpSelect(el) {
    var root = document.getElementById('aio-modal-root');
    root.querySelectorAll('.aio-lp-file').forEach(function (b) { b.classList.remove('on'); });
    el.classList.add('on');
    var v = document.getElementById('aioLpView');
    if (v) v.querySelector('h4').textContent = el.textContent.trim();
  }

  AIO.confirmPeople = function () {
    var root = document.getElementById('aio-modal-root');
    var sel = [].slice.call(root.querySelectorAll('.aio-pp-cb:checked')).map(function (c) { return c.value; });
    AIO.closeModal();
    if (AIO._ppConfirm) AIO._ppConfirm(sel);
  };
  // 人员勾选实时计数
  document.addEventListener('change', function (e) {
    if (!e.target.classList || !e.target.classList.contains('aio-pp-cb')) return;
    var root = document.getElementById('aio-modal-root');
    var sel = [].slice.call(root.querySelectorAll('.aio-pp-cb:checked')).map(function (c) { return c.value; });
    var cnt = document.getElementById('aioPpCount'); if (cnt) cnt.textContent = sel.length;
    var box = document.getElementById('aioPpSel');
    if (box) box.innerHTML = sel.map(function (s) { return '<span class="aio-chip">' + esc(s) + '</span>'; }).join('');
  });

  // 写入某维度的得分比例（0..1），更新该行「得 X 分」并重算合计
  AIO.setScoreRow = function (idx, ratio) {
    var row = document.querySelector('[data-dimrow="' + idx + '"]');
    if (!row) return;
    ratio = Math.max(0, Math.min(1, ratio || 0));
    row.setAttribute('data-ratio', ratio);
    var dim = DIMS[+idx];
    var got = row.querySelector('[data-scoregot="' + idx + '"]');
    if (got && dim) got.textContent = '得 ' + (ratio * dim.weight).toFixed(1) + ' 分';
    AIO.recalcScore();
  };
  // 点击型评分（星级 / 十分制：连续点亮；等级：单选）
  AIO.scorePick = function (el) {
    var idx = el.getAttribute('data-dim');
    var row = document.querySelector('[data-dimrow="' + idx + '"]');
    if (!row) return;
    if (el.getAttribute('data-kind') === 'one') {
      row.querySelectorAll('.aio-sclevel').forEach(function (b) { b.classList.toggle('on', b === el); });
      AIO.setScoreRow(idx, +el.getAttribute('data-ratio'));
    } else {
      var v = +el.getAttribute('data-v'), max = +el.getAttribute('data-max') || 5;
      row.querySelectorAll('.aio-star, .aio-scnumbtn').forEach(function (b, i) { b.classList.toggle('on', i < v); });
      AIO.setScoreRow(idx, max ? v / max : 0);
    }
  };
  AIO.setStar = AIO.scorePick; // 兼容旧引用
  AIO.recalcScore = function () {
    var total = 0;
    document.querySelectorAll('[data-dimrow]').forEach(function (row) {
      var dim = DIMS[+row.getAttribute('data-dimrow')];
      if (dim && dim.type === 'score') total += (+row.getAttribute('data-ratio') || 0) * dim.weight;
    });
    var el = document.getElementById('aioScoreTotal');
    if (el) el.textContent = '合计 ' + total.toFixed(1) + ' 分';
  };
  // 数字输入 / 滑块 评分
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (!t || !t.getAttribute) return;
    if (t.hasAttribute('data-scorenum')) {
      var idx = t.getAttribute('data-scorenum'), max = +t.getAttribute('data-max') || 1;
      var v = Math.max(0, Math.min(max, +t.value || 0));
      AIO.setScoreRow(idx, max ? v / max : 0);
    } else if (t.hasAttribute('data-scorerange')) {
      var i2 = t.getAttribute('data-scorerange'), pct = +t.value || 0;
      var lab = document.querySelector('[data-scorelabel="' + i2 + '"]'); if (lab) lab.textContent = pct + '%';
      AIO.setScoreRow(i2, pct / 100);
    }
  });
  AIO.confirmSubmitEval = function () {
    AIO.modal({
      title: '提交评课', size: 'sm',
      body: '<p class="aio-confirm">提交后将<b>不可再修改</b>，确认提交本次评课？</p>',
      footer: '<button class="aio-btn-ghost" data-act="modal-close">取消</button><button class="aio-btn-primary" data-act="modal-toast" data-msg="评课已提交">确认提交</button>'
    });
  };
  AIO.openReviewersList = function (taskId) {
    var t = AIO.taskById(taskId) || AIO.tasks[0];
    AIO.modal({
      title: '评我课的老师', size: 'sm', footer: null,
      body: '<div class="aio-namelist">' + (t.myReviewers.length ? t.myReviewers.map(function (n) { return '<div class="aio-nameitem"><span class="aio-ava">' + esc(n.slice(-2)) + '</span>' + esc(n) + '</div>'; }).join('') : '<p class="aio-muted">暂无</p>') + '</div>'
    });
  };

  /* ---------------- 催办待办（被催办老师视角） ---------------- */
  // 当前登录老师收到的、尚未处理的催办；进入听评课模块时强制弹窗提醒（决策：站内通知 + 进模块强制弹窗）
  AIO.myUrges = [
    { type: 'report', taskId: 'T1', taskName: '2026 春季"启航杯"青年教师听评课', from: '教务处·张主任', time: '10 分钟前', desc: '您在该任务下还有未提交的报课，请尽快完成报课。' },
    { type: 'review', taskId: 'T1', taskName: '2026 春季"启航杯"青年教师听评课', courseName: '《比的认识》', from: '教务处·张主任', time: '1 小时前', desc: '您配对的课程《比的认识》尚未完成评课，请尽快打分提交。' }
  ];
  AIO._urgeShown = false;
  AIO.showUrgePopup = function (force) {
    var urges = AIO.myUrges || [];
    if (!urges.length) return;
    if (!force && AIO._urgeShown) return;   // 每次会话进入模块强制弹一次
    AIO._urgeShown = true;
    function block(title, ic, list) {
      if (!list.length) return '';
      var items = list.map(function (u) {
        return '<div class="aio-urgeitem"><div class="aio-urgeitem-b"><b>' + esc(u.taskName) + (u.courseName ? ' · ' + esc(u.courseName) : '') + '</b>' +
          '<p>' + esc(u.desc) + '</p><i>来自 ' + esc(u.from) + ' · ' + esc(u.time) + '</i></div>' +
          '<button class="aio-btn-ghost aio-btn-sm" data-act="urge-go" data-type="' + u.type + '" data-id="' + esc(u.taskId) + '">' + (u.type === 'report' ? '去报课' : '去评课') + '</button></div>';
      }).join('');
      return '<div class="aio-urgeblk"><h5>' + AIO.icon(ic, 15) + esc(title) + '（' + list.length + '）</h5>' + items + '</div>';
    }
    AIO.modal({
      title: '待办催办提醒', size: 'md',
      body: '<p class="aio-muted aio-mb">您有 <b>' + urges.length + '</b> 条来自管理员的催办，请尽快处理：</p>' +
        block('报课催办', 'tasks', urges.filter(function (u) { return u.type === 'report'; })) +
        block('评课催办', 'bell', urges.filter(function (u) { return u.type === 'review'; })),
      footer: '<button class="aio-btn-primary" data-act="modal-close">知道了</button>'
    });
  };

  /* ---------------- 初始化 ---------------- */
  var bound = false, inited = false;
  AIO.initAIObserve = function () {
    if (!inited) {
      inited = true;
      AIO.go('aio-home', {}, true);
    }
    if (!bound) {
      bound = true;
      var page = document.getElementById('page-ai-observe');
      if (page) page.addEventListener('click', onClick);
    }
    // 进入听评课模块即检查催办，有则强制弹窗
    AIO.showUrgePopup();
  };
  window.initAIObserve = AIO.initAIObserve;

  if (document.readyState !== 'loading') { /* main.js 触发 init */ }
})();
