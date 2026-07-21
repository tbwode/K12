/* ============================================================
   AI 听评课 · AI 课例分析 + 数据概览（ECharts）
   依赖 window.AIO、echarts、echarts-wordcloud
   ============================================================ */
(function () {
  'use strict';
  var AIO = window.AIO;
  if (!AIO) return;
  var esc = AIO.esc, icon = AIO.icon;

  var BRAND = '#e63323', CORAL = '#f2796b', BLUE = '#2563eb', GREEN = '#16a34a', AMBER = '#d97706', INK3 = '#64748b', LINE = '#ececef';
  AIO._charts = [];
  function reg(c) { if (c) AIO._charts.push(c); }
  function disposeAll() { AIO._charts.forEach(function (c) { try { c.dispose(); } catch (e) {} }); AIO._charts = []; }
  function hasEcharts() { return typeof window.echarts !== 'undefined'; }
  function mk(id) {
    var el = document.getElementById(id);
    if (!el || !hasEcharts()) return null;
    var c = window.echarts.init(el);
    reg(c);
    return c;
  }

  function card(title, inner, extraHead) {
    return '<div class="aio-card aio-anacard"><div class="aio-card-h">' + esc(title) + (extraHead ? '<span class="aio-card-hx">' + extraHead + '</span>' : '') + '</div><div class="aio-card-b">' + inner + '</div></div>';
  }
  function chartBox(id, h) { return '<div id="' + id + '" class="aio-chart" style="height:' + (h || 260) + 'px"></div>'; }

  /* ---------------- 教学切片播放器（左视频 / 右切片） ---------------- */
  var ANA_SLICES = [
    { t: '00:00', end: '04:30', title: '情境导入', tag: '导入', color: '#e63323', desc: '以"分蛋糕/分苹果"生活情境引入，唤起学生已有经验，自然提出"怎样表示半个"的核心问题。' },
    { t: '04:30', end: '13:10', title: '概念讲解', tag: '新授', color: '#2563eb', desc: '借助直观操作建立"单位1"概念，结合数轴与图形理解分数的意义，板书规范、讲解清晰。' },
    { t: '13:10', end: '22:40', title: '小组探究', tag: '探究', color: '#16a34a', desc: '小组合作探究分数与除法的关系，学生充分讨论并上台汇报，教师适时追问、引导归纳。' },
    { t: '22:40', end: '31:00', title: '当堂检测', tag: '练习', color: '#d97706', desc: '设计分层练习，基础题面向全体、拓展题挑战学优生，即时反馈并讲评典型错误。' },
    { t: '31:00', end: '38:05', title: '小结拓展', tag: '小结', color: '#7c3aed', desc: '师生共同梳理知识结构，形成知识导图，布置生活化拓展任务，呼应导入情境。' }
  ];
  AIO._anaSlices = ANA_SLICES;
  function toSec(m) { var p = m.split(':'); return (+p[0]) * 60 + (+p[1]); }
  var TOTAL_SEC = toSec(ANA_SLICES[ANA_SLICES.length - 1].end);

  // opts.stack===true：视频在上、切片竖排列表在下（媒体主栏用）；opts.strip===true：视频在上、切片横向条在下；缺省=视频左|切片列表右（AI 课例分析用）
  function slicePlayer(c, opts) {
    var strip = !!(opts && opts.strip);
    var col = !!(opts && (opts.strip || opts.stack)); // 单列：视频在上、切片在下
    var vname = esc(c.video || '课堂实录.mp4');
    var first = ANA_SLICES[0];
    var segs = ANA_SLICES.map(function (s, i) {
      var len = toSec(s.end) - toSec(s.t);
      return '<span class="aio-sp-seg ' + (i === 0 ? 'on' : '') + '" data-act="slice-seek" data-i="' + i + '" data-name="' + vname + '" style="flex:' + len + '" title="' + esc(s.title) + '"></span>';
    }).join('');
    var items = ANA_SLICES.map(function (s, i) {
      return '<button class="aio-sp-item ' + (i === 0 ? 'on' : '') + '" data-act="slice-seek" data-i="' + i + '" data-name="' + vname + '">' +
        '<span class="aio-sp-idx">' + (i + 1 < 10 ? '0' : '') + (i + 1) + '</span>' +
        '<span class="aio-sp-thumb" style="background:' + s.color + '">' + icon('play', 16) + '</span>' +
        '<span class="aio-sp-meta"><b>' + esc(s.title) + '<span class="aio-sp-tag" style="color:' + s.color + ';background:' + s.color + '1a">' + esc(s.tag) + '</span></b>' +
        '<i>' + s.t + ' - ' + s.end + '</i><p>' + esc(s.desc) + '</p></span>' +
        '<span class="aio-sp-go">' + icon('play', 14) + '定位</span>' +
      '</button>';
    }).join('');
    return '<div class="aio-sliceplayer' + (col ? ' aio-sp--col' : '') + (strip ? ' aio-sp--strip' : '') + '">' +
      '<div class="aio-sp-video">' +
        '<div class="aio-sp-stage">' +
          '<div class="aio-sp-stagebg" id="aioSpBg" style="background:' + first.color + '"></div>' +
          '<button class="aio-sp-playbtn" data-act="av" data-name="' + vname + '" aria-label="播放">' + icon('play', 30) + '</button>' +
          '<div class="aio-sp-stagetop"><span class="aio-sp-live">切片 <b id="aioSpNo">01</b>/' + (ANA_SLICES.length < 10 ? '0' : '') + ANA_SLICES.length + '</span><span class="aio-sp-fname">' + vname + '</span></div>' +
          '<div class="aio-sp-stagelabel"><span class="aio-sp-stagetag" id="aioSpTag">' + esc(first.tag) + '</span><b id="aioSpTitle">' + esc(first.title) + '</b></div>' +
        '</div>' +
        '<div class="aio-sp-bar">' + segs + '</div>' +
        '<div class="aio-sp-timerow"><span id="aioSpCur">00:00</span><span class="aio-muted">' + ANA_SLICES[ANA_SLICES.length - 1].end + '</span></div>' +
      '</div>' +
      '<div class="aio-sp-list' + (strip ? ' aio-sp-list--strip' : '') + '">' +
        '<div class="aio-sp-listh">教学切片<span>共 ' + ANA_SLICES.length + ' 段 · 点击定位视频</span></div>' +
        '<div class="aio-sp-items' + (strip ? ' aio-sp-items--strip' : '') + '">' + items + '</div>' +
      '</div>' +
    '</div>';
  }

  // 暴露给评课执行页复用（与 AI 课例分析「教学切片」一致）
  AIO.slicePlayer = slicePlayer;

  AIO.sliceSeek = function (el) {
    var i = +el.getAttribute('data-i');
    var s = ANA_SLICES[i]; if (!s) return;
    document.querySelectorAll('.aio-sp-item').forEach(function (it, k) { it.classList.toggle('on', k === i); });
    document.querySelectorAll('.aio-sp-seg').forEach(function (sg, k) { sg.classList.toggle('on', k <= i); });
    var set = function (id, v) { var e = document.getElementById(id); if (e) e.textContent = v; };
    set('aioSpTag', s.tag); set('aioSpTitle', s.title); set('aioSpCur', s.t);
    set('aioSpNo', (i + 1 < 10 ? '0' : '') + (i + 1));
    var bg = document.getElementById('aioSpBg'); if (bg) bg.style.background = s.color;
    var active = document.querySelector('.aio-sp-item.on');
    if (active) active.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };

  /* ---------------- AI 课例分析视图（多 Tab） ---------------- */
  var ANA_TABS = [
    ['overview', '课堂总览'],
    ['slices', '教学切片'],
    ['behavior', '课堂行为数据'],
    ['think', '对话与思维分析'],
    ['knowledge', '知识点分析'],
    ['graph', '知识图谱']
  ];
  if (!AIO.anaTab) AIO.anaTab = 'overview';

  // 分类配色（适配系统主题）
  var PALETTE = [BRAND, BLUE, GREEN, AMBER, '#7c3aed', CORAL, '#0891b2', '#db2777', '#65a30d', '#9333ea', '#0d9488'];

  function anaSummary(score) {
    return '<div class="aio-anatop">' +
      '<div class="aio-anatop-l"><div class="aio-bigscore"><div class="aio-bigscore-n">' + score + '</div><div class="aio-bigscore-t">AI 综合评分</div></div>' +
        '<div class="aio-idx"><div class="aio-idx-row"><span>课堂成效指数</span><b class="t-ok">优秀</b></div>' +
        '<div class="aio-idx-bar"><span style="width:' + score + '%"></span></div>' +
        '<p class="aio-muted">本节课结构完整、互动充分，目标达成度高，整体处于优秀水平。</p></div></div>' +
      '<div class="aio-anatop-r">' +
        '<div class="aio-sumcard t-ok"><b>课堂亮点</b><p>情境导入贴近生活，问题链层层递进，学生小组探究参与度高。</p></div>' +
        '<div class="aio-sumcard t-warn"><b>主要问题</b><p>教师讲授时长偏多，当堂检测时间略紧，分层任务不足。</p></div>' +
        '<div class="aio-sumcard t-brand"><b>AI 建议</b><p>压缩讲授、增加合作探究与展示，设计分层练习提升学生话语占比。</p></div>' +
      '</div>' +
    '</div>';
  }

  function anaStructure() {
    return card('课堂结构类型', '<div class="aio-structure">' +
      ['导入 8%', '新授 42%', '互动探究 26%', '练习 16%', '小结 8%'].map(function (s, i) {
        var p = s.match(/\d+/)[0];
        return '<div class="aio-struct-seg" style="flex:' + p + ';background:' + ['#fde8e6', '#f5c6c0', '#f2796b', '#fbbf24', '#a78bfa'][i] + '"><span>' + esc(s) + '</span></div>';
      }).join('') +
      '</div><p class="aio-muted aio-mt">课型判定：<b>新授探究型</b>，环节完整、节奏合理。</p>');
  }

  /* ---- 知识点数据（参考「知识点分析」树状图） ---- */
  var KNOW_TREE = {
    name: '核心知识点',
    children: [
      {
        name: '语文《答司马谏议书》相关知识点',
        children: [
          { name: '暗喻修辞手法', children: [{ name: '比喻 / 暗喻辨析' }, { name: '"盘庚之迁"用典' }] },
          { name: '王安石文学常识', children: [{ name: '唐宋八大家' }, { name: '临川先生 · 变法主张' }] },
          { name: '文体常识', children: [{ name: '书信体' }, { name: '驳论文结构' }] },
          { name: '核心文言知识', children: [{ name: '实词 / 虚词' }, { name: '特殊句式' }, { name: '词类活用' }] }
        ]
      },
      {
        name: '数学立体几何垂直相关知识点',
        children: [
          { name: '核心垂直定理', children: [{ name: '线面垂直判定定理' }, { name: '面面垂直判定定理' }, { name: '线面垂直性质定理' }] },
          { name: '常见证明思路', children: [{ name: '找 / 作交线' }, { name: '作辅助线' }, { name: '线线→线面→面面转化' }] },
          { name: '常用基础性质', children: [{ name: '三垂线定理' }, { name: '二面角与平面角' }] }
        ]
      }
    ]
  };

  var KNOW_DETAIL = [
    { subject: '语文《答司马谏议书》', color: BRAND, points: [['核心文言知识', 88], ['王安石文学常识', 92], ['暗喻修辞手法', 80], ['文体常识（驳论文）', 76]] },
    { subject: '数学 · 立体几何垂直', color: BLUE, points: [['线面垂直判定定理', 90], ['面面垂直判定定理', 82], ['垂直证明转化思想', 74], ['三垂线定理应用', 70]] }
  ];

  /* ---- 知识图谱数据（参考「知识图谱」力导向图） ---- */
  var GRAPH_CATS = [
    { name: '核心人物', color: '#7c3aed' },
    { name: '语文作品 / 篇目', color: '#8b5cf6' },
    { name: '文学常识', color: '#a78bfa' },
    { name: '数学知识', color: '#6366f1' }
  ];
  var GRAPH_NODES = [
    ['王安石', 0, 64], ['司马光', 0, 40],
    ['答司马谏议书', 1, 52], ['桂枝香·金陵怀古', 1, 38], ['登飞来峰', 1, 34], ['游褒禅山记', 1, 34],
    ['泊船瓜洲', 1, 32], ['谏太宗十思疏', 1, 30], ['过秦论', 1, 28], ['六国论', 1, 28],
    ['王安石变法', 2, 42], ['唐宋散文八大家', 2, 38], ['暗喻', 2, 30],
    ['立体几何', 3, 50], ['面面垂直判定定理', 3, 40], ['线面垂直判定定理', 3, 40], ['三棱锥P-ABC', 3, 34], ['圆柱', 3, 26]
  ];
  var GRAPH_LINKS = [
    ['王安石', '答司马谏议书'], ['王安石', '桂枝香·金陵怀古'], ['王安石', '登飞来峰'], ['王安石', '游褒禅山记'],
    ['王安石', '泊船瓜洲'], ['王安石', '王安石变法'], ['王安石', '唐宋散文八大家'],
    ['答司马谏议书', '司马光'], ['答司马谏议书', '王安石变法'], ['答司马谏议书', '暗喻'],
    ['谏太宗十思疏', '答司马谏议书'], ['过秦论', '六国论'], ['桂枝香·金陵怀古', '六国论'],
    ['立体几何', '面面垂直判定定理'], ['立体几何', '线面垂直判定定理'], ['立体几何', '三棱锥P-ABC'],
    ['面面垂直判定定理', '线面垂直判定定理'], ['三棱锥P-ABC', '线面垂直判定定理'], ['立体几何', '圆柱']
  ];

  function knowledgeBody() {
    var detail = KNOW_DETAIL.map(function (d) {
      return '<div class="aio-kcol"><h5 style="--c:' + d.color + '">' + esc(d.subject) + '</h5>' +
        '<div class="aio-kbars">' + d.points.map(function (p) { return bar(p[0], p[1]); }).join('') + '</div></div>';
    }).join('');
    return card('知识点分析 · 知识树', chartBox('aioKnowTree', 440), '根据课例自动抽取 · 按学科归类') +
      card('知识点掌握度详情', '<div class="aio-kdetail">' + detail + '</div>');
  }

  function graphBody() {
    var legend = GRAPH_CATS.map(function (g) { return '<span class="aio-glegend"><i style="background:' + g.color + '"></i>' + esc(g.name) + '</span>'; }).join('');
    return card('知识图谱', chartBox('aioKnowGraph', 540), '可拖拽 / 缩放 · 悬停高亮关联') +
      '<div class="aio-card aio-anacard"><div class="aio-card-b">' +
        '<div class="aio-glegends">' + legend + '</div>' +
        '<p class="aio-muted aio-mt">图谱以课例核心知识点为种子，关联同作者作品、相关篇目与跨学科概念，帮助教师快速定位知识脉络与可拓展的教学资源。</p>' +
      '</div></div>';
  }

  /* ---- 对话与思维分析数据（参考「思维分析 频次/分布统计」） ---- */
  // 大类 → [子类名, 频次%]；指导/质疑/认同为单一行为
  var THINK_GROUPS = [
    { name: '知识识记', color: AMBER, children: [['知识识记类提问', 9.8], ['知识识记类回应', 11.2]] },
    { name: '观点表达', color: '#7c3aed', children: [['观点表达类提问', 7.5], ['观点表达类回应', 14.6]] },
    { name: '分析阐释', color: BLUE, children: [['分析阐释式提问', 2.0], ['分析阐释式回应', 6.1]] },
    { name: '比较归纳', color: '#0891b2', children: [['比较归纳式回应', 1.03]] },
    { name: '迁移创新', color: '#db2777', children: [['迁移创新式提问', 0.68]] },
    { name: '回应建构', color: '#65a30d', children: [['回应建构式回应', 1.02]] },
    { name: '认同', color: CORAL, children: [['认同', 3.76]] },
    { name: '质疑', color: '#38bdf8', children: [['质疑', 8.53]] },
    { name: '指导', color: GREEN, children: [['指导', 33.78]] }
  ];

  function thinkBody() {
    return '<div class="aio-anagrid">' +
      card('频次统计', chartBox('aioThinkFreq', 400), '内环大类 · 外环细分对话行为') +
      card('分布统计', chartBox('aioThinkDist', 440), '各类对话行为在 10 个时段的分布（气泡越大频次越高）') +
    '</div>' +
    card('AI 解读', '<p class="aio-para">本节课师生对话以「指导」与「知识识记」为主，思维层级集中在识记与观点表达，<b>分析阐释、比较归纳、迁移创新</b>等高阶思维对话占比偏低（合计不足 10%）。建议增加开放性、追问性问题，引导学生进行分析、比较与迁移，提升课堂思维深度。</p>');
  }

  // 行内 AI 课例分析 Tab：去掉「教学切片」（已在媒体主栏常驻），保留「文字记录」 → 与媒体区不重复
  var INLINE_ANA_TABS = [
    ['overview', '课堂总览'],
    ['behavior', '课堂行为数据'],
    ['think', '对话与思维分析'],
    ['knowledge', '知识点分析'],
    ['graph', '知识图谱'],
    ['text', '文字记录']
  ];
  function anaTabValid(tabs, t) { for (var i = 0; i < tabs.length; i++) if (tabs[i][0] === t) return true; return false; }

  // 单个 Tab 的内容（standalone 与 行内 共用）
  function anaTabBody(c, tab) {
    var score = c.score || 88;
    if (tab === 'slices') {
      return card('教学切片', slicePlayer(c), '左侧视频 · 右侧切片，点击定位') +
        card('课堂文字记录（全程）', AIO.transcriptHtml(), '说话人自动区分 · 老师 / 学生1-5');
    }
    if (tab === 'text') {
      return card('课堂文字记录（全程）', AIO.transcriptHtml(), '说话人自动区分 · 老师 / 学生1-5');
    }
    if (tab === 'behavior') {
      return card('课堂时间分配时序图', chartBox('aioTimeline', 320), '横轴课堂时长（分钟）· 四类行为分布时序') +
        card('学习行为分布图', chartBox('aioBehavior', 340), '各类教学 / 学习行为占课堂时长比例') +
        '<div class="aio-anagrid">' +
          card('ST 行为分析（S-T 曲线）', chartBox('aioST', 300), 'Rt 行为占有率 / Ch 转换率') +
          card('教师语速分析', chartBox('aioSpeed', 300), '字/分钟') +
          card('提问 / 回答 / 反馈分析', chartBox('aioQA', 300)) +
          card('高频词汇词云', chartBox('aioWordcloud', 300)) +
        '</div>';
    }
    if (tab === 'think') return thinkBody();
    if (tab === 'knowledge') return knowledgeBody();
    if (tab === 'graph') return graphBody();
    // overview（默认）
    return anaSummary(score) + anaStructure() +
      '<div class="aio-anagrid">' +
        card('课堂成效量表维度分析', chartBox('aioRadar', 300)) +
        card('师生行为时长占比', chartBox('aioPie', 300)) +
      '</div>' +
      card('课程摘要', '<p class="aio-para">本节课以核心知识点为主线，通过情境导入唤起经验，借助直观操作与小组探究建立概念，并在归纳与分层练习中巩固应用，整体环节完整、目标达成度高。</p>');
  }

  // 按 DOM 中实际存在的图表容器初始化（standalone / 行内 通用，避免 Tab 状态不一致）
  AIO.mountAnaCharts = function () {
    disposeAll();
    if (!hasEcharts()) {
      var w = document.querySelector('.aio-anagrid, .aio-chart');
      if (w) {
        var warn = document.createElement('div');
        warn.className = 'aio-chartwarn';
        warn.textContent = '图表需要联网加载 ECharts；当前未能加载，已显示占位。';
        (w.closest('.aio-card') || w).parentNode.insertBefore(warn, (w.closest('.aio-card') || w));
      }
      return;
    }
    var has = function (id) { return !!document.getElementById(id); };
    if (has('aioRadar')) renderRadar('aioRadar');
    if (has('aioPie')) renderPie('aioPie');
    if (has('aioTimeline')) renderTimeline('aioTimeline');
    if (has('aioBehavior')) renderBehaviorDist('aioBehavior');
    if (has('aioST')) renderST('aioST');
    if (has('aioSpeed')) renderSpeed('aioSpeed');
    if (has('aioQA')) renderQA('aioQA');
    if (has('aioWordcloud')) renderWordcloud('aioWordcloud');
    if (has('aioThinkFreq')) renderThinkFreq('aioThinkFreq');
    if (has('aioThinkDist')) renderThinkDist('aioThinkDist');
    if (has('aioKnowTree')) renderKnowTree('aioKnowTree');
    if (has('aioKnowGraph')) renderKnowGraph('aioKnowGraph');
    bindResize();
  };

  // 行内 AI 课例分析（课程详情 / 评课执行 / AI 课例分析页复用；调用方在其 mount 里调 AIO.mountAnaCharts）
  // opts.bare：仅 Tab + 内容，不带「AI 课例分析」分隔标题（独立页用）
  AIO.anaInline = function (c, opts) {
    var bare = !!(opts && opts.bare);
    var tab = anaTabValid(INLINE_ANA_TABS, AIO.anaTab) ? AIO.anaTab : 'overview';
    var tabbar = '<div class="aio-subtabs">' + INLINE_ANA_TABS.map(function (t) {
      return '<button class="' + (tab === t[0] ? 'on' : '') + '" data-act="anatab" data-tab="' + t[0] + '">' + t[1] + '</button>';
    }).join('') + '</div>';
    var core = tabbar + '<div class="aio-anawrap">' + anaTabBody(c, tab) + '</div>';
    if (bare) return core;
    return '<div class="aio-anainline"><div class="aio-anainline-h">' + icon('chart', 16) + '<span>AI 课例分析</span></div>' + core + '</div>';
  };

  /* ---------------- 评价列表（以维度展示 AI 与各位老师的评价） ---------------- */
  // 各维度 AI 点评（与 AIO.DIMS 顺序一一对应）
  var AI_DIM_NOTES = [
    '三维目标表述清晰、可观察可测量，与课标及学情匹配，达成度高。',
    '重点紧扣核心知识，讲解充分、示例恰当，板书结构清晰。',
    '难点定位准确，借助直观操作与分步引导有效突破。',
    '知识点覆盖完整、结构化呈现，前后铺垫与衔接合理。',
    '素养导向明确，落实于探究、表达与迁移环节。',
    '采用「情境导入—合作探究—当堂检测」模式，契合内容与学情。',
    '环节完整、过渡自然，时间分配总体合理，导入与检测可再优化。',
    '提问频次较高，但以识记类为主，分析、迁移等高阶问题占比偏低。',
    '任务设计有梯度，学生参与面较广，小组分工较明确。',
    '反馈及时，以肯定性评价为主，建议增加针对性点拨与追问。',
    '课堂掌控稳健，节奏把握到位，应变与调度得当。',
    '语言规范、清晰，语速适中，具有亲和力与感染力。',
    '信息技术融合得当，可进一步设计生成性、开放性活动。'
  ];
  var TEACHER_DIM_NOTES = [
    '目标明确，重难点突出，课堂节奏把控好。',
    '互动充分，学生参与积极，建议增加分层练习。',
    '讲解到位，板书规范，教态自然大方。',
    '建议增加开放性追问，进一步提升课堂思维深度。',
    '环节过渡自然，时间分配可再优化。',
    '评价及时，关注全体，鼓励性语言到位。'
  ];

  function evalRow(name, ava, isAi, score, note) {
    var avatar = isAi
      ? '<span class="aio-ava aio-ava--ai">' + icon('ai', 15) + '</span>'
      : '<span class="aio-ava aio-ava--t">' + esc(ava) + '</span>';
    var sc = (score == null)
      ? '<span class="aio-evrow-score is-na">—</span>'
      : '<span class="aio-evrow-score' + (isAi ? ' is-ai' : '') + '">' + score + '<i>分</i></span>';
    return '<div class="aio-evrow' + (isAi ? ' is-ai' : '') + '">' +
      '<span class="aio-evrow-who">' + avatar + '<b>' + esc(name) + '</b></span>' +
      sc +
      '<p class="aio-evrow-note">' + esc(note) + '</p>' +
    '</div>';
  }

  AIO.evalListBody = function (c) {
    var m = AIO.buildCompare(c);
    var task = AIO.taskById(c.taskId);
    var anon = !!(task && task.anonymous) && AIO.role !== 'admin';
    var hasHuman = m.hasHuman;

    // 顶部综合评分
    var revChips = hasHuman
      ? m.reviewers.map(function (r, ri) {
          var nm = anon ? '评课老师 ' + String.fromCharCode(65 + ri) : r.name;
          return '<span class="aio-chip">' + esc(nm) + ' · ' + r.total + '</span>';
        }).join('')
      : '<span class="aio-muted">暂无评课老师评价</span>';
    var head = '<div class="aio-evhead">' +
      '<div class="aio-evtiles">' +
        '<div class="aio-evtile is-ai"><i>AI 综合评分</i><b>' + m.ai + '</b><em>AI 独立产出</em></div>' +
        '<div class="aio-evtile is-human"><i>人工综合评分</i><b>' + (hasHuman ? m.human : '—') + '</b><em>' + (hasHuman ? m.reviewers.length + ' 位老师算术平均' : '暂无评课') + '</em></div>' +
      '</div>' +
      '<div class="aio-evhead-r">' +
        '<p class="aio-evhead-note">' + icon('rubric', 14) + ' 按评价维度展示 <b>AI</b> 与 <b>各位评课老师</b> 对本节课的评价</p>' +
        '<div class="aio-evhead-revs">' + revChips + '</div>' +
      '</div>' +
    '</div>';

    // 以「维度」分组（保持量规分组顺序）
    var order = [], groups = {};
    AIO.DIMS.forEach(function (d, i) {
      if (!groups[d.group]) { groups[d.group] = []; order.push(d.group); }
      groups[d.group].push({ d: d, i: i });
    });
    var groupHtml = order.map(function (g) {
      var dims = groups[g].map(function (x) {
        var d = x.d, i = x.i, isScore = d.type === 'score';
        var aiScore = isScore ? aiDimScore(i) : null;
        var aiRow = evalRow('AI 智能评价', 'AI', true, aiScore, AI_DIM_NOTES[i] || 'AI 已完成该维度分析。');
        var tRows = hasHuman
          ? m.reviewers.map(function (r, ri) {
              var nm = anon ? '评课老师 ' + String.fromCharCode(65 + ri) : r.name;
              var ava = anon ? String.fromCharCode(65 + ri) : r.name.slice(-2);
              var sc = isScore ? humanDimScore(i, ri) : null;
              return evalRow(nm, ava, false, sc, TEACHER_DIM_NOTES[(i + ri) % TEACHER_DIM_NOTES.length]);
            }).join('')
          : '<div class="aio-evempty">' + icon('user', 14) + ' 暂无老师对该维度的评价</div>';
        var wtag = isScore
          ? '<span class="aio-evdim-w">权重 ' + d.weight + ' 分</span>'
          : '<span class="aio-evdim-w is-text">主观评价</span>';
        return '<div class="aio-evdim"><div class="aio-evdim-h"><b>' + esc(d.name) + '</b>' + wtag + '</div>' +
          '<div class="aio-evdim-rows">' + aiRow + tRows + '</div></div>';
      }).join('');
      return '<div class="aio-evgroup"><div class="aio-evgroup-h"><span class="aio-secttl-bar"></span>' + esc(g) + '</div>' + dims + '</div>';
    }).join('');

    return '<div class="aio-evlist">' + head + groupHtml + '</div>';
  };

  // 课程详情页：两个大 Tab —— ① AI 课例分析（视频+切片 / 多维分析） ② 评价列表（按维度的 AI 与老师评价）
  if (!AIO.detailTab) AIO.detailTab = 'ana';
  AIO.register('aio-ai-analysis', {
    render: function (ctx) {
      var c = AIO.courseById(ctx.id) || AIO.pushLessons.filter(function (p) { return p.id === ctx.id; })[0] || AIO.courses[0];
      if (AIO.detailTab !== 'ana' && AIO.detailTab !== 'eval') AIO.detailTab = 'ana';
      var bigTabs = [['ana', 'AI 课例分析', 'chart'], ['eval', '评价列表', 'rubric']];
      var bar = '<div class="aio-bigtabs">' + bigTabs.map(function (tb) {
        return '<button class="' + (AIO.detailTab === tb[0] ? 'on' : '') + '" data-act="detailtab" data-tab="' + tb[0] + '">' + icon(tb[2], 17) + '<span>' + tb[1] + '</span></button>';
      }).join('') + '</div>';
      var body;
      if (AIO.detailTab === 'eval') {
        body = AIO.evalListBody(c);
      } else {
        var media = AIO.mediaBlock ? AIO.mediaBlock(c) : '';
        body = '<div class="aio-mediagrid">' + media +
          '<aside class="aio-mediaside">' + AIO.anaInline(c, { bare: true }) + '</aside>' +
        '</div>';
      }
      return '<div class="aio-page">' + AIO.backBar('课程详情', c.name) + bar + body + '</div>';
    },
    mount: function () { if (AIO.detailTab !== 'eval') AIO.mountAnaCharts(); }
  });

  function bar(label, v) {
    return '<div class="aio-kbar"><span>' + esc(label) + '</span><div class="aio-kbar-t"><span style="width:' + v + '%"></span></div><b>' + v + '</b></div>';
  }

  /* ---------------- 报告对比（AI 评分 vs 人工评分，v2 §4.2.2/§6） ---------------- */
  // 确定性 mock：AI 维度分 / 各评课老师维度分
  function aiDimScore(i) { return [88, 82, 79, 85, 90, 84, 86, 91, 83, 80, 87][i % 11]; }
  function humanDimScore(i, ri) {
    var base = [84, 86, 80, 82, 88, 83, 85, 89, 81, 84, 86][i % 11];
    return Math.max(60, Math.min(100, base + (ri % 2 ? -3 : 3) + ((i % 3) - 1) * 2));
  }
  AIO.buildCompare = function (c) {
    var dims = AIO.DIMS.filter(function (d) { return d.type === 'score'; });
    var task = AIO.taskById(c.taskId);
    var assign = task ? task.assign.filter(function (a) { return a.teacher === c.teacher; })[0] : null;
    var pool = assign && assign.reviewers.length ? assign.reviewers : ['周敏', '刘洋'];
    var reviewers = pool.slice(0, Math.max(0, c.done != null ? c.done : pool.length));
    var hasHuman = reviewers.length > 0;
    var rows = dims.map(function (d, i) {
      var ai = aiDimScore(i);
      var human = null;
      if (hasHuman) {
        var vals = reviewers.map(function (_, ri) { return humanDimScore(i, ri); });
        human = Math.round(vals.reduce(function (a, b) { return a + b; }, 0) / vals.length);
      }
      return { name: d.name, weight: d.weight, ai: ai, human: human, diff: human == null ? null : ai - human };
    });
    var aiTotal = Math.round(rows.reduce(function (a, r) { return a + r.ai * r.weight / 100; }, 0));
    var reviewerTotals = reviewers.map(function (_, ri) {
      return Math.round(dims.reduce(function (a, d, i) { return a + humanDimScore(i, ri) * d.weight / 100; }, 0));
    });
    var humanTotal = hasHuman ? Math.round(reviewerTotals.reduce(function (a, b) { return a + b; }, 0) / reviewerTotals.length) : null;
    return {
      dims: rows, ai: aiTotal, human: hasHuman ? humanTotal : null, hasHuman: hasHuman,
      reviewers: reviewers.map(function (n, ri) { return { name: n, total: reviewerTotals[ri] }; })
    };
  };

  AIO.register('aio-report-compare', {
    render: function (ctx) {
      var c = AIO.courseById(ctx.id) || AIO.courses[0];
      var m = AIO.buildCompare(c);
      var diffTxt = m.hasHuman ? (m.ai - m.human > 0 ? '高于' : (m.ai - m.human < 0 ? '低于' : '持平')) : '';
      var top =
        '<div class="aio-cmp-top">' +
          '<div class="aio-cmp-score is-ai"><span class="aio-cmp-tag">AI 综合评分</span><b>' + m.ai + '</b><i>AI 独立产出</i></div>' +
          '<div class="aio-cmp-vs">VS</div>' +
          '<div class="aio-cmp-score is-human"><span class="aio-cmp-tag">人工综合评分</span><b>' + (m.hasHuman ? m.human : '—') + '</b><i>' + (m.hasHuman ? m.reviewers.length + ' 位评课老师算术平均' : '暂无评课') + '</i></div>' +
        '</div>' +
        '<p class="aio-cmp-note">' + AIO.icon('ai', 14) + ' AI 评分单独展示，<b>不并入综合评分</b>；综合评分仅取各评课老师人工总分的算术平均。' +
          (m.hasHuman ? ' 本节课 AI 评分' + diffTxt + '人工综合评分 ' + Math.abs(m.ai - m.human) + ' 分。' : '') + '</p>';
      var reviewerChips = m.hasHuman
        ? '<div class="aio-cmp-revs">人工评分构成：' + m.reviewers.map(function (r) { return '<span class="aio-chip">' + esc(r.name) + ' ' + r.total + '</span>'; }).join('') + '</div>'
        : '';
      var rowsHtml = m.dims.map(function (d) {
        var diffCls = d.diff == null ? '' : (d.diff > 0 ? 't-ok' : (d.diff < 0 ? 't-warn' : ''));
        var diffStr = d.diff == null ? '—' : (d.diff > 0 ? '+' + d.diff : '' + d.diff);
        return '<tr><td><div class="aio-cell-title">' + esc(d.name) + '</div></td>' +
          '<td>' + d.weight + ' 分</td>' +
          '<td><b class="aio-score">' + d.ai + '</b></td>' +
          '<td>' + (d.human == null ? '<span class="aio-muted">—</span>' : '<b class="aio-score" style="color:' + BLUE + '">' + d.human + '</b>') + '</td>' +
          '<td class="' + diffCls + '">' + diffStr + '</td></tr>';
      }).join('');
      var table = card('维度对比明细', '<div class="aio-tablewrap"><table class="aio-table"><thead><tr>' +
        '<th>评价维度</th><th>分值</th><th>AI 评分</th><th>人工均分</th><th>差值</th></tr></thead><tbody>' + rowsHtml + '</tbody></table></div>');
      var radar = card('维度对比 · 雷达图', chartBox('aioCmpRadar', 360), 'AI 评分 vs 人工均分');
      return '<div class="aio-page">' + AIO.backBar('报告对比', c.name + ' · ' + c.teacher) +
        '<div class="aio-anawrap">' +
          '<div class="aio-card aio-anacard"><div class="aio-card-b">' + top + reviewerChips + '</div></div>' +
          radar + table +
        '</div></div>';
    },
    mount: function (ctx) {
      disposeAll();
      var c = AIO.courseById(ctx.id) || AIO.courses[0];
      if (!hasEcharts()) {
        var host = document.querySelector('.aio-anawrap');
        if (host) host.insertAdjacentHTML('afterbegin', '<div class="aio-chartwarn">图表需要联网加载 ECharts；当前未能加载，已显示占位。</div>');
        return;
      }
      renderCompareRadar('aioCmpRadar', AIO.buildCompare(c));
      bindResize();
    }
  });

  function renderCompareRadar(id, m) {
    var c = mk(id); if (!c) return;
    var series = [{ name: 'AI 评分', value: m.dims.map(function (d) { return d.ai; }), itemStyle: { color: BRAND }, lineStyle: { color: BRAND }, areaStyle: { color: 'rgba(230,51,35,0.16)' } }];
    if (m.hasHuman) series.push({ name: '人工均分', value: m.dims.map(function (d) { return d.human; }), itemStyle: { color: BLUE }, lineStyle: { color: BLUE }, areaStyle: { color: 'rgba(37,99,235,0.14)' } });
    c.setOption({
      tooltip: {},
      legend: { bottom: 0, textStyle: { color: INK3 }, data: series.map(function (s) { return s.name; }) },
      radar: {
        indicator: m.dims.map(function (d) { return { name: d.name, max: 100 }; }),
        radius: '62%', axisName: { color: INK3, fontSize: 11 },
        splitLine: { lineStyle: { color: LINE } }, splitArea: { areaStyle: { color: ['#fff', '#fef3f2'] } },
        axisLine: { lineStyle: { color: LINE } }
      },
      series: [{ type: 'radar', data: series.map(function (s) { return { name: s.name, value: s.value, itemStyle: s.itemStyle, lineStyle: s.lineStyle, areaStyle: s.areaStyle }; }) }]
    });
  }

  /* ---------------- 各图表 ---------------- */
  function renderRadar(id) {
    var c = mk(id); if (!c) return;
    var dims = AIO.DIMS.filter(function (d) { return d.type === 'score'; });
    c.setOption({
      tooltip: {},
      radar: {
        indicator: dims.map(function (d) { return { name: d.name, max: 100 }; }),
        radius: '62%', axisName: { color: INK3, fontSize: 11 },
        splitLine: { lineStyle: { color: LINE } }, splitArea: { areaStyle: { color: ['#fff', '#fef3f2'] } },
        axisLine: { lineStyle: { color: LINE } }
      },
      series: [{
        type: 'radar', areaStyle: { color: 'rgba(230,51,35,0.18)' }, lineStyle: { color: BRAND }, itemStyle: { color: BRAND },
        data: [{ value: dims.map(function () { return 70 + Math.round(Math.abs(Math.sin(dims.indexOf.length) * 0) + 18 + (Math.random ? 0 : 0)); }).map(function (_, i) { return [88, 82, 79, 85, 90, 84, 86, 91, 83][i % 9]; }) }]
      }]
    });
  }
  function renderPie(id) {
    var c = mk(id); if (!c) return;
    c.setOption({
      tooltip: { trigger: 'item', formatter: '{b}: {d}%' },
      legend: { bottom: 0, textStyle: { color: INK3 } },
      series: [{
        type: 'pie', radius: ['45%', '70%'], center: ['50%', '45%'], avoidLabelOverlap: true,
        label: { formatter: '{b}\n{d}%', color: INK3 },
        data: [
          { name: '教师讲授', value: 48, itemStyle: { color: BRAND } },
          { name: '学生活动', value: 30, itemStyle: { color: GREEN } },
          { name: '师生互动', value: 16, itemStyle: { color: BLUE } },
          { name: '静默思考', value: 6, itemStyle: { color: AMBER } }
        ]
      }]
    });
  }
  function renderST(id) {
    var c = mk(id); if (!c) return;
    // S-T 数据：每分钟标记 T(0) 或 S(1)；绘制阶梯曲线
    var seq = [0, 0, 1, 0, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0];
    var data = seq.map(function (v, i) { return [i, v]; });
    c.setOption({
      grid: { left: 40, right: 16, top: 20, bottom: 28 },
      tooltip: { trigger: 'axis', formatter: function (p) { return p[0].data[0] + ' 分钟：' + (p[0].data[1] ? '学生(S)' : '教师(T)'); } },
      xAxis: { type: 'value', name: '时间/分', min: 0, max: 30, axisLine: { lineStyle: { color: LINE } }, splitLine: { show: false } },
      yAxis: { type: 'value', min: 0, max: 1, interval: 1, axisLabel: { formatter: function (v) { return v ? 'S' : 'T'; } }, axisLine: { lineStyle: { color: LINE } }, splitLine: { lineStyle: { color: LINE } } },
      series: [{ type: 'line', step: 'end', data: data, symbol: 'circle', symbolSize: 5, lineStyle: { color: BRAND }, itemStyle: { color: CORAL }, areaStyle: { color: 'rgba(242,121,107,0.12)' } }]
    });
  }
  function renderSpeed(id) {
    var c = mk(id); if (!c) return;
    var x = [], data = [];
    for (var i = 0; i <= 30; i += 3) { x.push(i + '′'); data.push(180 + Math.round(60 * Math.sin(i / 4) + (i % 6 === 0 ? 20 : -10))); }
    c.setOption({
      grid: { left: 44, right: 16, top: 24, bottom: 28 },
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'category', data: x, axisLine: { lineStyle: { color: LINE } } },
      yAxis: { type: 'value', name: '字/分', axisLine: { lineStyle: { color: LINE } }, splitLine: { lineStyle: { color: LINE } } },
      series: [{ type: 'line', smooth: true, data: data, lineStyle: { color: BRAND, width: 2 }, itemStyle: { color: BRAND }, areaStyle: { color: 'rgba(230,51,35,0.10)' }, markLine: { silent: true, data: [{ type: 'average', name: '均值' }], lineStyle: { color: AMBER } } }]
    });
  }
  function renderWordcloud(id) {
    var c = mk(id); if (!c) return;
    var words = [['分数', 60], ['单位1', 48], ['平均分', 42], ['同学们', 40], ['为什么', 36], ['小组', 34], ['观察', 30], ['思考', 30], ['表示', 28], ['除法', 26], ['关系', 24], ['大屏幕', 22], ['举手', 20], ['真分数', 20], ['假分数', 18], ['练习', 18], ['总结', 16], ['探究', 16], ['回答', 15], ['正确', 14]];
    var opt = {
      tooltip: {},
      series: [{
        type: 'wordCloud', shape: 'circle', width: '95%', height: '95%', sizeRange: [14, 46], rotationRange: [0, 0], gridSize: 8,
        textStyle: { color: function () { var cs = [BRAND, CORAL, BLUE, GREEN, AMBER, '#7c3aed']; return cs[Math.floor((words.length * 7) % cs.length) % cs.length]; } },
        data: words.map(function (w, i) { return { name: w[0], value: w[1], textStyle: { color: [BRAND, CORAL, BLUE, GREEN, AMBER, '#7c3aed'][i % 6] } }; })
      }]
    };
    if (!c.getModel || typeof window.echarts === 'undefined' || !window.echarts.graphic) { /* still try */ }
    try { c.setOption(opt); } catch (e) {
      // wordcloud 插件未加载时降级为条形
      c.setOption({ grid: { left: 60, right: 16, top: 10, bottom: 10 }, xAxis: { type: 'value', show: false }, yAxis: { type: 'category', data: words.slice(0, 8).map(function (w) { return w[0]; }) }, series: [{ type: 'bar', data: words.slice(0, 8).map(function (w) { return w[1]; }), itemStyle: { color: CORAL } }] });
    }
  }
  function renderQA(id) {
    var c = mk(id); if (!c) return;
    c.setOption({
      tooltip: { trigger: 'axis' },
      legend: { bottom: 0, textStyle: { color: INK3 } },
      grid: { left: 40, right: 16, top: 20, bottom: 36 },
      xAxis: { type: 'category', data: ['记忆性', '理解性', '应用性', '分析性', '评价性'], axisLine: { lineStyle: { color: LINE } } },
      yAxis: { type: 'value', axisLine: { lineStyle: { color: LINE } }, splitLine: { lineStyle: { color: LINE } } },
      series: [
        { name: '教师提问', type: 'bar', data: [8, 10, 6, 4, 2], itemStyle: { color: BRAND } },
        { name: '学生回答', type: 'bar', data: [7, 9, 5, 3, 1], itemStyle: { color: BLUE } },
        { name: '教师反馈', type: 'bar', data: [6, 8, 5, 3, 2], itemStyle: { color: GREEN } }
      ]
    });
  }

  /* ---------------- 知识点分析（树） ---------------- */
  function renderKnowTree(id) {
    var c = mk(id); if (!c) return;
    c.setOption({
      tooltip: { trigger: 'item', triggerOn: 'mousemove' },
      series: [{
        type: 'tree', data: [KNOW_TREE],
        left: '1%', right: '20%', top: '2%', bottom: '2%',
        orient: 'LR', symbol: 'emptyCircle', symbolSize: 9,
        expandAndCollapse: true, initialTreeDepth: 2,
        roam: false,
        label: { position: 'left', verticalAlign: 'middle', align: 'right', fontSize: 12, color: '#334155' },
        leaves: { label: { position: 'right', verticalAlign: 'middle', align: 'left', color: INK3 } },
        lineStyle: { color: '#cbd5e1', width: 1.2, curveness: 0.5 },
        itemStyle: { color: '#fff', borderColor: BLUE, borderWidth: 1.6 },
        emphasis: { focus: 'descendant', itemStyle: { borderColor: BRAND } },
        animationDuration: 500, animationDurationUpdate: 450
      }]
    });
  }

  /* ---------------- 知识图谱（力导向图） ---------------- */
  function renderKnowGraph(id) {
    var c = mk(id); if (!c) return;
    var nodes = GRAPH_NODES.map(function (n) {
      return { name: n[0], category: n[1], symbolSize: n[2], value: n[2],
        label: { fontSize: n[2] >= 48 ? 14 : 12, fontWeight: n[2] >= 48 ? 700 : 500 } };
    });
    var links = GRAPH_LINKS.map(function (l) { return { source: l[0], target: l[1] }; });
    c.setOption({
      tooltip: { formatter: '{b}' },
      legend: [{ data: GRAPH_CATS.map(function (g) { return g.name; }), bottom: 0, textStyle: { color: INK3 }, icon: 'circle' }],
      color: GRAPH_CATS.map(function (g) { return g.color; }),
      series: [{
        type: 'graph', layout: 'force', roam: true, draggable: true,
        categories: GRAPH_CATS.map(function (g) { return { name: g.name }; }),
        data: nodes, links: links,
        label: { show: true, position: 'right', color: '#334155' },
        labelLayout: { hideOverlap: true },
        force: { repulsion: 320, edgeLength: [70, 150], gravity: 0.05, friction: 0.2 },
        lineStyle: { color: '#c4b5fd', width: 1.2, curveness: 0.08, opacity: 0.7 },
        emphasis: { focus: 'adjacency', label: { fontWeight: 700 }, lineStyle: { width: 3, opacity: 0.95, color: '#8b5cf6' } },
        scaleLimit: { min: 0.6, max: 2.4 }
      }]
    });
  }

  /* ---------------- 课堂时间分配时序图（自定义甘特） ---------------- */
  var TIMELINE_ROWS = [
    { name: '教师讲授', color: BRAND, segs: [[0, 19], [31, 37.5], [39, 41], [42, 43.5], [44.5, 49], [50.5, 52.5], [53.5, 57], [58, 62], [63.5, 66.5]] },
    { name: '师生互动', color: BLUE, segs: [[1, 1.5], [3, 3.6], [5, 5.5], [6, 6.4], [10, 10.5], [12, 12.8], [14, 14.6], [31.5, 32], [33, 33.5], [34, 34.6], [35.5, 36], [37, 37.5], [38.5, 39], [40, 40.5], [41, 41.5], [43, 43.5], [45, 45.5], [46.5, 47], [48, 48.5], [50, 50.5], [52, 52.5], [54, 54.5], [55.5, 56], [57, 57.5], [59, 59.5], [61, 61.5], [63, 63.5], [65, 65.5], [66.5, 67]] },
    { name: '学生自主', color: GREEN, segs: [[15, 34], [38, 40], [40.5, 42], [43, 44], [45, 47], [48, 49.5], [51, 53], [54, 56], [57, 59], [60, 62], [63, 65]] },
    { name: '其它', color: AMBER, segs: [[17, 17.6], [18.4, 19], [31.5, 32], [32.5, 33], [45.5, 46], [50, 50.5], [54, 54.5], [56.5, 57], [59, 59.5], [64, 64.5]] }
  ];
  function renderTimeline(id) {
    var c = mk(id); if (!c) return;
    var cats = TIMELINE_ROWS.map(function (r) { return r.name; });
    var data = [];
    TIMELINE_ROWS.forEach(function (r, ri) {
      r.segs.forEach(function (s) { data.push({ value: [ri, s[0], s[1]], itemStyle: { color: r.color } }); });
    });
    function renderItem(params, api) {
      var ri = api.value(0);
      var start = api.coord([api.value(1), ri]);
      var end = api.coord([api.value(2), ri]);
      var h = api.size([0, 1])[1] * 0.6;
      var rect = window.echarts.graphic.clipRectByRect(
        { x: start[0], y: start[1] - h / 2, width: Math.max(end[0] - start[0], 1.5), height: h },
        { x: params.coordSys.x, y: params.coordSys.y, width: params.coordSys.width, height: params.coordSys.height }
      );
      return rect && { type: 'rect', shape: rect, style: api.style() };
    }
    c.setOption({
      tooltip: { formatter: function (p) { return cats[p.value[0]] + '：' + p.value[1] + ' - ' + p.value[2] + ' 分'; } },
      grid: { left: 78, right: 24, top: 16, bottom: 44 },
      xAxis: { type: 'value', min: 0, max: 70, name: '课堂时长（分钟）', nameLocation: 'middle', nameGap: 28, nameTextStyle: { color: INK3 }, axisLine: { lineStyle: { color: LINE } }, splitLine: { lineStyle: { color: LINE } } },
      yAxis: { type: 'category', data: cats, inverse: true, axisTick: { show: false }, axisLine: { lineStyle: { color: LINE } }, axisLabel: { color: '#334155', fontWeight: 600 } },
      series: [{ type: 'custom', renderItem: renderItem, encode: { x: [1, 2], y: 0 }, data: data }]
    });
  }

  /* ---------------- 学习行为分布图（柱状） ---------------- */
  var BEHAVIOR_DIST = [
    ['听讲', 57, '#a78bfa'], ['讲解知识', 63, GREEN], ['评价回答', 3, BLUE], ['提问', 13, AMBER],
    ['回答问题', 1, CORAL], ['记笔记', 7, '#64748b'], ['布置作业', 3, '#65a30d'], ['主动提问', 0.4, '#7c3aed'],
    ['维护课堂秩序', 5, '#ea7a3c'], ['阅读书写', 36, '#34d399'], ['做练习', 2, '#db2777']
  ];
  function renderBehaviorDist(id) {
    var c = mk(id); if (!c) return;
    c.setOption({
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, formatter: '{b}：{c}%' },
      grid: { left: 44, right: 16, top: 20, bottom: 78 },
      xAxis: { type: 'category', data: BEHAVIOR_DIST.map(function (b) { return b[0]; }), axisLine: { lineStyle: { color: LINE } }, axisLabel: { color: INK3, interval: 0, rotate: 32 } },
      yAxis: { type: 'value', axisLabel: { formatter: '{value}%', color: INK3 }, axisLine: { lineStyle: { color: LINE } }, splitLine: { lineStyle: { color: LINE } } },
      series: [{
        type: 'bar', barWidth: '52%', data: BEHAVIOR_DIST.map(function (b) { return { value: b[1], itemStyle: { color: b[2], borderRadius: [4, 4, 0, 0] } }; }),
        label: { show: true, position: 'top', formatter: '{c}%', color: INK3, fontSize: 11 }
      }]
    });
  }

  /* ---------------- 思维分析 · 频次统计（嵌套环图） ---------------- */
  function shade(hex, p) {
    var n = parseInt(hex.slice(1), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    r = Math.round(r + (255 - r) * p); g = Math.round(g + (255 - g) * p); b = Math.round(b + (255 - b) * p);
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }
  function renderThinkFreq(id) {
    var c = mk(id); if (!c) return;
    var inner = THINK_GROUPS.map(function (g) {
      var v = g.children.reduce(function (a, x) { return a + x[1]; }, 0);
      return { name: g.name, value: +v.toFixed(2), itemStyle: { color: g.color } };
    });
    var outer = [];
    THINK_GROUPS.forEach(function (g) {
      g.children.forEach(function (ch, i) {
        outer.push({ name: ch[0], value: ch[1], itemStyle: { color: g.children.length > 1 ? shade(g.color, i * 0.32) : g.color } });
      });
    });
    c.setOption({
      tooltip: { trigger: 'item', formatter: '{b}: {c}% ({d}%)' },
      legend: { type: 'scroll', orient: 'horizontal', top: 0, textStyle: { color: INK3, fontSize: 11 }, data: outer.map(function (o) { return o.name; }) },
      series: [
        { name: '大类', type: 'pie', radius: ['0%', '34%'], center: ['50%', '58%'], label: { position: 'inner', fontSize: 10, color: '#fff', formatter: '{b}' }, labelLine: { show: false }, data: inner },
        { name: '细分', type: 'pie', radius: ['46%', '70%'], center: ['50%', '58%'], label: { color: INK3, fontSize: 11, formatter: '{b} {d}%' }, labelLine: { length: 8, length2: 10 }, data: outer }
      ]
    });
  }

  /* ---------------- 思维分析 · 分布统计（气泡散点） ---------------- */
  function renderThinkDist(id) {
    var c = mk(id); if (!c) return;
    var cats = [], colors = [];
    THINK_GROUPS.forEach(function (g) { g.children.forEach(function (ch) { cats.push(ch[0]); colors.push(g.color); }); });
    // 以频次为权重，构造 10 个时段的分布（确定性）
    var data = [];
    cats.forEach(function (name, ci) {
      var weight = 0;
      THINK_GROUPS.forEach(function (g) { g.children.forEach(function (ch) { if (ch[0] === name) weight = ch[1]; }); });
      for (var x = 1; x <= 10; x++) {
        var f = weight * (0.45 + 0.55 * Math.abs(Math.sin(x * 0.9 + ci)));
        if (f < 0.25) continue;
        data.push({ value: [x, ci, +f.toFixed(2)], itemStyle: { color: colors[ci], opacity: 0.7 } });
      }
    });
    c.setOption({
      tooltip: { formatter: function (p) { return cats[p.value[1]] + ' · 第' + p.value[0] + '时段：' + p.value[2] + '%'; } },
      grid: { left: 110, right: 24, top: 12, bottom: 30 },
      xAxis: { type: 'value', min: 0.5, max: 10.5, interval: 1, axisLine: { lineStyle: { color: LINE } }, splitLine: { lineStyle: { color: LINE, type: 'dashed' } }, axisLabel: { color: INK3 } },
      yAxis: { type: 'category', data: cats, inverse: true, axisTick: { show: false }, axisLine: { lineStyle: { color: LINE } }, splitLine: { show: true, lineStyle: { color: LINE, type: 'dashed' } }, axisLabel: { color: INK3, fontSize: 11 } },
      series: [{ type: 'scatter', symbolSize: function (v) { return Math.max(6, Math.sqrt(v[2]) * 7); }, data: data }]
    });
  }

  /* ---------------- 任务详情·数据概览 ---------------- */
  AIO.renderDataOverview = function (containerId, task) {
    var el = document.getElementById(containerId);
    if (!el) return;
    var st = AIO.reportStats(task);
    var reportRate = st.peopleTotal ? Math.round(st.people / st.peopleTotal * 100) : 0;
    var reviewRate = task.reviewTotal ? Math.round(task.reviewCount / task.reviewTotal * 100) : 0;
    var stats = '<div class="aio-ovstats">' +
      ovStat('报课完成率（按人）', reportRate + '%', st.people + '/' + st.peopleTotal + ' 人') +
      ovStat('报课节数', st.sessions + ' 节', '已提交') +
      ovStat('评课完成率（按条）', reviewRate + '%', task.reviewCount + '/' + task.reviewTotal + ' 条') +
      ovStat('催办次数', '5 次', '运营指标') +
    '</div>';
    var taskbar = '<div class="aio-dash-taskbar"><span class="aio-dash-tname">' + esc(task.name) + '</span>' +
      AIO.statusTag(task.status) +
      '<span class="aio-dash-trange">' + esc(task.start.slice(0, 10)) + ' ~ ' + esc(task.end.slice(0, 10)) + '</span>' +
      '<span class="aio-dash-trange">评价量表：' + esc(task.rubric || '—') + '</span></div>';
    el.innerHTML = taskbar + stats +
      '<div class="aio-anagrid">' +
        card('报课 / 评课进度', chartBox('aioOvProgress', 280)) +
        card('各学科开课分布', chartBox('aioOvSubject', 280)) +
        card('各评课老师完成进度', chartBox('aioOvReviewers', 280), '已评 / 应评（条）') +
        card('课题综合评分分布', chartBox('aioOvScore', 280), '人工综合评分（直方图）') +
        card('AI 评分 vs 人工综合评分', chartBox('aioOvAIvsHuman', 280), '按课程并列对比') +
        card('维度平均得分（雷达）', chartBox('aioOvRadar', 280)) +
        card('评课提交趋势', chartBox('aioOvTrend', 280), '近 7 天累计提交（演示）') +
      '</div>';
    disposeAll();
    if (!hasEcharts()) {
      el.insertAdjacentHTML('afterbegin', '<div class="aio-chartwarn">图表需要联网加载 ECharts；当前未能加载，已显示占位。</div>');
      return;
    }
    // 进度
    var c1 = mk('aioOvProgress');
    if (c1) c1.setOption({
      tooltip: {}, legend: { bottom: 0, textStyle: { color: INK3 } },
      grid: { left: 50, right: 16, top: 16, bottom: 36 },
      xAxis: { type: 'category', data: ['报课(人)', '评课(条)'], axisLine: { lineStyle: { color: LINE } } },
      yAxis: { type: 'value', axisLine: { lineStyle: { color: LINE } }, splitLine: { lineStyle: { color: LINE } } },
      series: [
        { name: '已完成', type: 'bar', stack: 'a', data: [st.people, task.reviewCount], itemStyle: { color: BRAND } },
        { name: '未完成', type: 'bar', stack: 'a', data: [st.peopleTotal - st.people, task.reviewTotal - task.reviewCount], itemStyle: { color: '#fde8e6' } }
      ]
    });
    // 学科分布
    var c2 = mk('aioOvSubject');
    if (c2) c2.setOption({
      tooltip: { trigger: 'item' }, legend: { bottom: 0, textStyle: { color: INK3 } },
      series: [{ type: 'pie', radius: ['40%', '68%'], center: ['50%', '44%'], label: { color: INK3 },
        data: [{ name: '语文', value: 4, itemStyle: { color: BRAND } }, { name: '数学', value: 3, itemStyle: { color: BLUE } }, { name: '英语', value: 2, itemStyle: { color: GREEN } }, { name: '其他', value: 2, itemStyle: { color: AMBER } }] }]
    });
    // 评分分布
    var c3 = mk('aioOvScore');
    if (c3) c3.setOption({
      tooltip: { trigger: 'axis' }, grid: { left: 40, right: 16, top: 16, bottom: 28 },
      xAxis: { type: 'category', data: ['<80', '80-85', '85-90', '90-95', '≥95'], axisLine: { lineStyle: { color: LINE } } },
      yAxis: { type: 'value', axisLine: { lineStyle: { color: LINE } }, splitLine: { lineStyle: { color: LINE } } },
      series: [{ type: 'bar', data: [1, 3, 5, 4, 2], itemStyle: { color: CORAL, borderRadius: [4, 4, 0, 0] } }]
    });
    // 维度雷达
    var c4 = mk('aioOvRadar');
    if (c4) {
      var dims = AIO.DIMS.filter(function (d) { return d.type === 'score'; }).slice(0, 8);
      c4.setOption({
        radar: { indicator: dims.map(function (d) { return { name: d.name, max: 100 }; }), radius: '60%', axisName: { color: INK3, fontSize: 10 }, splitLine: { lineStyle: { color: LINE } }, splitArea: { areaStyle: { color: ['#fff', '#fef3f2'] } }, axisLine: { lineStyle: { color: LINE } } },
        series: [{ type: 'radar', areaStyle: { color: 'rgba(37,99,235,0.15)' }, lineStyle: { color: BLUE }, itemStyle: { color: BLUE }, data: [{ value: [85, 82, 80, 84, 88, 83, 86, 81] }] }]
      });
    }
    // 各评课老师完成进度（横向堆叠：已评 / 未评）
    var c5 = mk('aioOvReviewers');
    if (c5) {
      var revMap = {};
      task.assign.forEach(function (a) { a.reviewers.forEach(function (r) { revMap[r] = (revMap[r] || 0) + 1; }); });
      var revNames = Object.keys(revMap);
      if (!revNames.length) { revNames = ['周敏', '刘洋', '孙莉']; revMap = { 周敏: 3, 刘洋: 2, 孙莉: 2 }; }
      var revTotal = revNames.map(function (r) { return revMap[r]; });
      var revDone = revNames.map(function (r, i) { return Math.max(0, revMap[r] - (i % 2)); });
      var revLeft = revNames.map(function (r, i) { return revTotal[i] - revDone[i]; });
      c5.setOption({
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } }, legend: { bottom: 0, textStyle: { color: INK3 } },
        grid: { left: 64, right: 16, top: 16, bottom: 36 },
        xAxis: { type: 'value', axisLine: { lineStyle: { color: LINE } }, splitLine: { lineStyle: { color: LINE } } },
        yAxis: { type: 'category', data: revNames, inverse: true, axisLine: { lineStyle: { color: LINE } }, axisLabel: { color: INK3 } },
        series: [
          { name: '已评', type: 'bar', stack: 'r', data: revDone, itemStyle: { color: BRAND } },
          { name: '未评', type: 'bar', stack: 'r', data: revLeft, itemStyle: { color: '#fde8e6' } }
        ]
      });
    }
    // AI 评分 vs 人工综合评分（按课程分组柱状）
    var c6 = mk('aioOvAIvsHuman');
    if (c6) {
      var courses = AIO.courses.filter(function (c) { return c.taskId === task.id; });
      if (!courses.length) courses = AIO.courses.slice(0, 3);
      c6.setOption({
        tooltip: { trigger: 'axis' }, legend: { bottom: 0, textStyle: { color: INK3 } },
        grid: { left: 40, right: 16, top: 16, bottom: 50 },
        xAxis: { type: 'category', data: courses.map(function (c) { return c.name.length > 8 ? c.name.slice(0, 8) + '…' : c.name; }), axisLine: { lineStyle: { color: LINE } }, axisLabel: { color: INK3, interval: 0, rotate: 18 } },
        yAxis: { type: 'value', min: 60, max: 100, axisLine: { lineStyle: { color: LINE } }, splitLine: { lineStyle: { color: LINE } } },
        series: [
          { name: 'AI 评分', type: 'bar', barGap: '12%', data: courses.map(function (c) { return AIO.buildCompare(c).ai; }), itemStyle: { color: BRAND, borderRadius: [4, 4, 0, 0] } },
          { name: '人工综合', type: 'bar', data: courses.map(function (c) { return c.score || 0; }), itemStyle: { color: BLUE, borderRadius: [4, 4, 0, 0] } }
        ]
      });
    }
    // 评课提交趋势（近 7 天累计，演示数据，收敛到当前已评条数）
    var c7 = mk('aioOvTrend');
    if (c7) {
      var done = task.reviewCount || 0;
      var ratios = [0.15, 0.32, 0.5, 0.62, 0.78, 0.9, 1];
      var trend = ratios.map(function (r) { return Math.round(done * r); });
      c7.setOption({
        tooltip: { trigger: 'axis' }, grid: { left: 40, right: 16, top: 16, bottom: 28 },
        xAxis: { type: 'category', boundaryGap: false, data: ['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7'], axisLine: { lineStyle: { color: LINE } }, axisLabel: { color: INK3 } },
        yAxis: { type: 'value', axisLine: { lineStyle: { color: LINE } }, splitLine: { lineStyle: { color: LINE } } },
        series: [{ name: '累计评课', type: 'line', smooth: true, data: trend, symbolSize: 6, lineStyle: { color: BRAND }, itemStyle: { color: BRAND }, areaStyle: { color: 'rgba(230,51,35,0.10)' } }]
      });
    }
    bindResize();
  };
  function ovStat(label, value, sub) {
    return '<div class="aio-ovstat"><span class="aio-ovstat-l">' + esc(label) + '</span><b class="aio-ovstat-v">' + esc(value) + '</b><i class="aio-ovstat-s">' + esc(sub) + '</i></div>';
  }

  /* ---------------- 整体看板（跨全部任务聚合） ---------------- */
  AIO.renderDashboardOverall = function (containerId) {
    var el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML =
      '<div class="aio-anagrid">' +
        card('各任务完成率对比', chartBox('aioDashRate', 280), '报课率 / 评课率') +
        card('任务状态分布', chartBox('aioDashStatus', 280)) +
        card('各学科开课分布', chartBox('aioDashSubject', 280), '全平台（演示）') +
        card('综合评分分布', chartBox('aioDashScore', 280), '全平台（演示）') +
        card('平台维度平均得分（雷达）', chartBox('aioDashRadar', 280)) +
        card('各任务工作量对比', chartBox('aioDashWorkload', 280), '报课节数 / 评课条数') +
      '</div>';
    disposeAll();
    if (!hasEcharts()) {
      el.insertAdjacentHTML('afterbegin', '<div class="aio-chartwarn">图表需要联网加载 ECharts；当前未能加载，已显示占位。</div>');
      return;
    }
    var tasks = AIO.tasks;
    var names = tasks.map(function (t) { return t.name.length > 9 ? t.name.slice(0, 9) + '…' : t.name; });
    var s = AIO.dashboardStats();
    // 1 各任务完成率对比
    var c1 = mk('aioDashRate');
    if (c1) c1.setOption({
      tooltip: { trigger: 'axis' }, legend: { bottom: 0, textStyle: { color: INK3 } },
      grid: { left: 44, right: 16, top: 16, bottom: 54 },
      xAxis: { type: 'category', data: names, axisLine: { lineStyle: { color: LINE } }, axisLabel: { color: INK3, interval: 0, rotate: 16 } },
      yAxis: { type: 'value', max: 100, axisLine: { lineStyle: { color: LINE } }, splitLine: { lineStyle: { color: LINE } } },
      series: [
        { name: '报课率', type: 'bar', data: tasks.map(function (t) { var rs = AIO.reportStats(t); return rs.peopleTotal ? Math.round(rs.people / rs.peopleTotal * 100) : 0; }), itemStyle: { color: BRAND, borderRadius: [4, 4, 0, 0] } },
        { name: '评课率', type: 'bar', data: tasks.map(function (t) { return t.reviewTotal ? Math.round(t.reviewCount / t.reviewTotal * 100) : 0; }), itemStyle: { color: BLUE, borderRadius: [4, 4, 0, 0] } }
      ]
    });
    // 2 任务状态分布
    var c2 = mk('aioDashStatus');
    if (c2) c2.setOption({
      tooltip: { trigger: 'item' }, legend: { bottom: 0, textStyle: { color: INK3 } },
      series: [{ type: 'pie', radius: ['40%', '68%'], center: ['50%', '44%'], label: { color: INK3 }, data: [
        { name: '进行中', value: s.ongoing, itemStyle: { color: BRAND } },
        { name: '已结束', value: s.ended, itemStyle: { color: INK3 } },
        { name: '未开始', value: s.notstarted, itemStyle: { color: AMBER } }
      ] }]
    });
    // 3 各学科开课分布（演示）
    var c3 = mk('aioDashSubject');
    if (c3) c3.setOption({
      tooltip: { trigger: 'item' }, legend: { bottom: 0, textStyle: { color: INK3 } },
      series: [{ type: 'pie', radius: ['40%', '68%'], center: ['50%', '44%'], label: { color: INK3 }, data: [
        { name: '语文', value: 8, itemStyle: { color: BRAND } }, { name: '数学', value: 6, itemStyle: { color: BLUE } },
        { name: '英语', value: 4, itemStyle: { color: GREEN } }, { name: '其他', value: 5, itemStyle: { color: AMBER } }
      ] }]
    });
    // 4 综合评分分布（演示）
    var c4 = mk('aioDashScore');
    if (c4) c4.setOption({
      tooltip: { trigger: 'axis' }, grid: { left: 40, right: 16, top: 16, bottom: 28 },
      xAxis: { type: 'category', data: ['<80', '80-85', '85-90', '90-95', '≥95'], axisLine: { lineStyle: { color: LINE } }, axisLabel: { color: INK3 } },
      yAxis: { type: 'value', axisLine: { lineStyle: { color: LINE } }, splitLine: { lineStyle: { color: LINE } } },
      series: [{ type: 'bar', data: [2, 5, 9, 7, 3], itemStyle: { color: CORAL, borderRadius: [4, 4, 0, 0] } }]
    });
    // 5 平台维度平均得分（雷达，演示）
    var c5 = mk('aioDashRadar');
    if (c5) {
      var dims = AIO.DIMS.filter(function (d) { return d.type === 'score'; }).slice(0, 8);
      c5.setOption({
        radar: { indicator: dims.map(function (d) { return { name: d.name, max: 100 }; }), radius: '60%', axisName: { color: INK3, fontSize: 10 }, splitLine: { lineStyle: { color: LINE } }, splitArea: { areaStyle: { color: ['#fff', '#fef3f2'] } }, axisLine: { lineStyle: { color: LINE } } },
        series: [{ type: 'radar', areaStyle: { color: 'rgba(230,51,35,0.15)' }, lineStyle: { color: BRAND }, itemStyle: { color: BRAND }, data: [{ value: [86, 83, 81, 85, 88, 84, 87, 82] }] }]
      });
    }
    // 6 各任务工作量对比
    var c6 = mk('aioDashWorkload');
    if (c6) c6.setOption({
      tooltip: { trigger: 'axis' }, legend: { bottom: 0, textStyle: { color: INK3 } },
      grid: { left: 44, right: 16, top: 16, bottom: 54 },
      xAxis: { type: 'category', data: names, axisLine: { lineStyle: { color: LINE } }, axisLabel: { color: INK3, interval: 0, rotate: 16 } },
      yAxis: { type: 'value', axisLine: { lineStyle: { color: LINE } }, splitLine: { lineStyle: { color: LINE } } },
      series: [
        { name: '报课节数', type: 'bar', data: tasks.map(function (t) { return AIO.reportStats(t).sessions; }), itemStyle: { color: BRAND, borderRadius: [4, 4, 0, 0] } },
        { name: '评课条数', type: 'bar', data: tasks.map(function (t) { return t.reviewCount || 0; }), itemStyle: { color: GREEN, borderRadius: [4, 4, 0, 0] } }
      ]
    });
    bindResize();
  };

  /* ---------------- resize ---------------- */
  var resizeBound = false;
  function bindResize() {
    if (resizeBound) return;
    resizeBound = true;
    window.addEventListener('resize', function () { AIO._charts.forEach(function (c) { try { c.resize(); } catch (e) {} }); });
  }
})();
