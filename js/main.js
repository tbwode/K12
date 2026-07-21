// ============================================================
// 统一菜单 / 应用数据结构（阶段 2）
// ------------------------------------------------------------
// MENU_GROUPS：左侧一级 + 二级 appKey 列表（前台菜单单一数据源）
// APP_ROUTES ：appKey → { title, openType, render/url/tab, ... }
//              是后续 openApp(appKey) / PageContainer 的真值表
// 阶段 2 仅"中心化数据"——不改 DOM、不改文案；
// 旧的 APP_GROUPS 字面量改为由这两份数据派生，行为完全一致。
// ============================================================

const MENU_GROUPS = [
  { key: 'home',     title: '首页',          appKey: 'home' },
  { key: 'prepare',  title: 'AI备课',        children: ['prepare.personal', 'prepare.group', 'prepare.workshop'] },
  { key: 'teaching', title: 'AI教学',        children: ['teaching.classroom', 'teaching.space'] },
  { key: 'homework', title: 'AI作业',        children: ['homework.essay', 'homework.reading', 'homework.manage', 'homework.worksheet'] },
  { key: 'student',  title: '学生成长',      children: ['student.comprehensive', 'student.academic', 'student.growth'] },
  { key: 'teacher',  title: '教师发展',      children: ['teacher.observe', 'teacher.training', 'teacher.archive', 'teacher.performance'] },
  { key: 'admin',    title: '教务校务',      children: ['admin.schedule', 'admin.selection', 'admin.venue'] },
  { type: 'divider' },
  { key: 'resource', title: '资源中心',      children: ['resource.square', 'resource.group', 'resource.mine'] },
  { key: 'data',     title: '数据中心',      children: ['data.resource', 'data.teacher'] },
  { key: 'agent',    title: 'AI智能体中心',  children: ['agent.assistant', 'agent.market', 'agent.studio'] },
];

// 字段说明：
//   title       —— 阶段 3 起的正式展示名（如「AI个人备课」）
//   legacyLabel —— 当前 HTML 中 data-children 与 submenu 文本沿用的旧名（如「AI个备」）
//                  阶段 2 渲染应用中心、查找二级菜单时使用 legacyLabel，保证零回归
//   openType    —— 'demo' | 'iframe' | 'external'，阶段 6 由 openApp 消费
//   render      —— openType=demo 时指向的 page-* 节点 id
//   tab         —— demo 内置的子 tab 标识，阶段 6 由 PageContainer 自动激活
//   url         —— iframe / external 的目标
//   parent      —— 一级菜单 key
//   short/color —— 应用中心 tile 视觉
//   hideInCenter—— 数据先到位但暂不在应用中心露出（用于教师绩效评价：占位页阶段 6 才建）

const APP_ROUTES = {
  'home': { parent: 'home', title: '首页', openType: 'demo', render: 'page-home' },

  // AI备课
  'prepare.personal': { parent: 'prepare', title: 'AI个人备课', legacyLabel: 'AI个备',     openType: 'demo', render: 'page-prepare', short: '备', color: 'from-red-400 to-red-600' },
  'prepare.group':    { parent: 'prepare', title: 'AI集体备课', legacyLabel: 'AI集备',     openType: 'iframe', url: 'https://69f9aa1d6a14590bd38f252a--starlit-haupia-9c8d3e.netlify.app/', fallbackType: 'external', embedFull: true, short: '集', color: 'from-red-400 to-red-600' },
  'prepare.workshop': { parent: 'prepare', title: 'AI资源工坊', legacyLabel: 'AI资源工坊', openType: 'iframe', render: 'page-prepare', url: 'https://ai-edu.huayuntiantu.com/aiPrep', fallbackType: 'external', preview: 'workshop', short: '资', color: 'from-red-400 to-red-600' },

  // AI教学
  'teaching.classroom': { parent: 'teaching', title: 'AI互动课堂', legacyLabel: 'AI互动课堂', openType: 'demo', render: 'page-interactive-classroom', url: 'https://ai-edu.huayuntiantu.com/AIInteractiveClassroom', fallbackType: 'external', short: '互', color: 'from-red-400 to-red-600' },
  'teaching.space':     { parent: 'teaching', title: 'AI课程空间', legacyLabel: 'AI课程空间', openType: 'demo', render: 'page-course-space', url: 'https://ai-edu.huayuntiantu.com/aiCourseSpace', fallbackType: 'external', short: '空', color: 'from-red-400 to-red-600' },

  // AI作业
  'homework.essay':     { parent: 'homework', title: 'AI作文批改', legacyLabel: 'AI作文批改', openType: 'demo', render: 'page-essay-correction', short: '文', color: 'from-red-400 to-red-600' },
  'homework.reading':   { parent: 'homework', title: 'AI阅读作业', legacyLabel: 'AI阅读作业', openType: 'demo', render: 'page-homework', short: '读', color: 'from-red-400 to-red-600' },
  'homework.manage':    { parent: 'homework', title: '作业管理',   legacyLabel: '作业管理',   openType: 'demo', render: 'page-homework-manage', url: 'https://ai-edu.huayuntiantu.com/homeworkManagement?rBK=3', fallbackType: 'external', short: '作', color: 'from-red-400 to-red-600' },
  'homework.worksheet': { parent: 'homework', title: '学习单管理', legacyLabel: '学习单管理', openType: 'demo', render: 'page-study-sheet-manage', url: 'https://ai-edu.huayuntiantu.com/studySheetManagement?rBK=2', fallbackType: 'external', short: '单', color: 'from-red-400 to-red-600' },

  // 学生成长
  'student.comprehensive': { parent: 'student', title: '综合评价', legacyLabel: '综合评价', openType: 'demo', render: 'page-student', short: '综', color: 'from-red-400 to-red-600' },
  'student.academic':      { parent: 'student', title: '学业评价', legacyLabel: '学业评价', openType: 'demo', render: 'page-student', short: '学', color: 'from-red-400 to-red-600' },
  'student.growth':        { parent: 'student', title: '成长记录', legacyLabel: '成长记录', openType: 'demo', render: 'page-student', short: '长', color: 'from-red-400 to-red-600' },

  // 教师发展（教师绩效评价 demo 占位页将在阶段 6 建立，本阶段 hideInCenter）
  'teacher.observe':     { parent: 'teacher', title: 'AI听评课',     legacyLabel: 'AI听评课',     openType: 'demo', render: 'page-ai-observe', short: '听', color: 'from-red-400 to-red-600' },
  'teacher.training':    { parent: 'teacher', title: 'AI教师研训',   legacyLabel: 'AI教师研训',   openType: 'demo', render: 'page-teacher', short: '训', color: 'from-red-400 to-red-600' },
  'teacher.archive':     { parent: 'teacher', title: 'AI教师档案',   legacyLabel: 'AI教师档案',   openType: 'demo', render: 'page-teacher', short: '档', color: 'from-red-400 to-red-600' },
  'teacher.performance': { parent: 'teacher', title: '教师绩效评价', legacyLabel: '教师绩效评价', openType: 'demo', render: 'page-teacher-performance', short: '绩', color: 'from-red-400 to-red-600', hideInCenter: true },

  // 教务校务
  'admin.schedule':  { parent: 'admin', title: 'AI排课',   legacyLabel: 'AI排课', openType: 'demo', render: 'page-admin', short: '排', color: 'from-red-400 to-red-600' },
  'admin.selection': { parent: 'admin', title: 'AI选课',   legacyLabel: 'AI选课', openType: 'demo', render: 'page-admin', short: '选', color: 'from-red-400 to-red-600' },
  'admin.venue':     { parent: 'admin', title: '场地预约', legacyLabel: '场地预约', openType: 'demo', render: 'page-admin', short: '场', color: 'from-red-400 to-red-600' },

  // 资源中心
  'resource.square':       { parent: 'resource', title: '资源广场', legacyLabel: '资源广场', openType: 'demo', render: 'page-resource-square', url: 'https://ai-edu.huayuntiantu.com/resSquareV2', fallbackType: 'external', short: '广', color: 'from-red-400 to-red-600' },
  'resource.group':        { parent: 'resource', title: '群组专栏', legacyLabel: '群组专栏', openType: 'iframe', render: 'page-resource', tab: 'group',  url: 'https://ai-edu.huayuntiantu.com/groupSpace/entrance', fallbackType: 'external', short: '组', color: 'from-red-400 to-red-600' },
  'resource.mine':         { parent: 'resource', title: '我的资源', legacyLabel: '我的资源', openType: 'iframe', render: 'page-resource', tab: 'mine',   url: 'https://ai-edu.huayuntiantu.com/personalCenter?tab=myResources', fallbackType: 'external', short: '我', color: 'from-red-400 to-red-600' },
  'resource.favorite':     { parent: 'resource', title: '我的收藏', legacyLabel: '我的收藏', openType: 'iframe', render: 'page-resource', tab: 'mine', mineTab: 'fav', url: 'https://ai-edu.huayuntiantu.com/personalCenter?tab=myFavorites', fallbackType: 'external', short: '藏', color: 'from-red-400 to-red-600', hideInCenter: true },
  'resource.questionBank': { parent: 'resource', title: '我的题库', legacyLabel: '我的题库', openType: 'iframe', render: 'page-resource', tab: 'mine', mineTab: 'question', url: 'https://ai-edu.huayuntiantu.com/personalCenter?tab=myQuestionBank', fallbackType: 'external', short: '题', color: 'from-red-400 to-red-600', hideInCenter: true },

  // 数据中心
  'data.resource': { parent: 'data', title: '资源看板', legacyLabel: '资源看板', openType: 'demo', render: 'page-data', tab: 'resource', url: 'https://ai-edu.huayuntiantu.com/databaseBoard', fallbackType: 'external', short: '板', color: 'from-red-400 to-red-600' },
  'data.teacher': { parent: 'data', title: '教师数据看板', legacyLabel: '教师数据看板', openType: 'demo', render: 'page-data', tab: 'teacher', url: 'https://ai-edu.huayuntiantu.com/databaseBoard', fallbackType: 'external', short: '师', color: 'from-red-400 to-red-600' },
  'data.wecom':   { parent: 'home', title: '企微数据驾驶舱', legacyLabel: '企微数据驾驶舱', openType: 'demo', render: 'page-home', tab: 'wecom', short: '企', color: 'from-red-400 to-red-600' },

  // AI智能体中心
  'agent.assistant': { parent: 'agent', title: '教师AI助手', legacyLabel: '教师AI助手', openType: 'demo', render: 'page-agent', tab: 'teacher', url: 'https://ai-edu.huayuntiantu.com/app/list', fallbackType: 'external', short: '助', color: 'from-red-400 to-red-600' },
  'agent.market':    { parent: 'agent', title: 'AI应用广场', legacyLabel: 'AI应用广场', openType: 'demo', render: 'page-agent', tab: 'zerocode', url: 'https://ai-edu.huayuntiantu.com/aiPlatform', fallbackType: 'external', short: '广', color: 'from-red-400 to-red-600' },
  'agent.studio':    { parent: 'agent', title: 'AI创作空间', legacyLabel: 'AI创作空间', openType: 'demo', render: 'page-agent', tab: 'nav', url: 'https://ai-edu.huayuntiantu.com/zeroCode?tab=create', fallbackType: 'external', short: '创', color: 'from-red-400 to-red-600' },

  // 顶部外链（阶段 3 起被顶部导航复用）
  'top.ai':        { parent: null, title: '通用工作台', openType: 'iframe', url: 'https://ai-edu.huayuntiantu.com/home/home', fallbackType: 'external' },
  'top.knowledge': { parent: null, title: '学校知识库', openType: 'iframe', url: 'https://ai-edu.huayuntiantu.com/cloud/list', fallbackType: 'external' },
  'top.admin':     { parent: null, title: '管理后台',   openType: 'iframe', url: 'https://ai-edu.huayuntiantu.com/tenant/config', fallbackType: 'external' },
  'top.wecom': { parent: null, title: '企微OA管理系统', openType: 'external', url: 'https://work.weixin.qq.com' },
};

// ========== 二级菜单图标映射 ==========
const CHILD_ICON_PATHS = {
  // AI备课
  'AI个备': 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
  'AI集备': 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
  'AI资源工坊': 'M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z',
  // AI教学
  'AI互动课堂': 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z',
  'AI课程空间': 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z',
  // AI作业
  'AI作文批改': 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z',
  'AI阅读作业': 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
  '作业管理': 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4',
  '学习单管理': 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
  // AI学生成长
  '综合评价': 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z',
  '学业评价': 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z',
  '成长记录': 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
  // 教师发展
  'AI听评课': 'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9',
  'AI教师研训': 'M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222',
  'AI教师档案': 'M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z',
  // 教务校务
  'AI排课': 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
  'AI选课': 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
  '场地预约': 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
  // 资源中心
  '资源广场': 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10',
  '群组专栏': 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
  '我的资源': 'M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z',
  // 数据中心
  '资源看板': 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z',
  '教师数据看板': 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
  '企微数据驾驶舱': 'M3 3v18h18M7 14l3-4 3 3 4-6',
  // AI智能体中心
  '教师AI助手': 'M13 10V3L4 14h7v7l9-11h-7z',
  'AI应用广场': 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
  'AI创作空间': 'M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 7m0 13V7m0 0L9 4',
};

function getChildIconPath(name) {
  return CHILD_ICON_PATHS[name] || 'M9 5l7 7-7 7';
}

let currentPage = 'home';
let currentApp = APP_ROUTES.home;
let iframeUrl = '';
let iframeFallbackTimer = null;

function findAppByKey(appKey) {
  return APP_ROUTES[appKey] || null;
}

function findAppKeyByLegacy(parentKey, legacyLabel) {
  const group = MENU_GROUPS.find(g => g.key === parentKey);
  return group?.children?.find(key => APP_ROUTES[key]?.legacyLabel === legacyLabel || APP_ROUTES[key]?.title === legacyLabel) || null;
}

function hideAllPages() {
  document.querySelectorAll('.page-section').forEach(section => {
    section.classList.add('hidden');
  });
}

function showPageSection(sectionId) {
  hideAllPages();
  const targetPage = document.getElementById(sectionId);
  if (targetPage) {
    targetPage.classList.remove('hidden');
  }
  document.getElementById('mainContent').scrollTop = 0;
}

function syncNavState(app) {
  const parentPage = app?.parent || (app?.render === 'page-home' ? 'home' : null);

  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
    if (parentPage && item.dataset.page === parentPage) {
      item.classList.add('active');
    }
  });

  document.querySelectorAll('.nav-top-item').forEach(item => {
    item.classList.remove('active');
    if (item.dataset.page === 'home' && app?.render === 'page-home') {
      item.classList.add('active');
    }
  });
}

function activateScopedTab(selector, dataName, value, contentSelector, contentPrefix) {
  if (!value) return;
  const target = document.querySelector(`${selector}[data-${dataName}="${value}"]`);
  if (!target) return;

  document.querySelectorAll(selector).forEach(btn => {
    btn.classList.remove('active');
    btn.classList.add('text-gray-600');
    btn.setAttribute('aria-selected', 'false');
  });
  target.classList.add('active');
  target.classList.remove('text-gray-600');
  target.setAttribute('aria-selected', 'true');

  document.querySelectorAll(contentSelector).forEach(content => content.classList.add('hidden'));
  document.getElementById(`${contentPrefix}-${value}`)?.classList.remove('hidden');
}

function activateResourceMineTab(value) {
  if (!value) return;
  const target = document.querySelector(`#res-mine .mine-subtab[data-mine="${value}"]`);
  if (!target) return;

  document.querySelectorAll('#res-mine .mine-subtab').forEach(btn => {
    btn.classList.remove('active', 'bg-red-50', 'border-red-200', 'text-red-700');
    btn.classList.add('border-gray-200', 'text-gray-600');
    btn.setAttribute('aria-selected', 'false');
  });
  target.classList.add('active', 'bg-red-50', 'border-red-200', 'text-red-700');
  target.classList.remove('border-gray-200', 'text-gray-600');
  target.setAttribute('aria-selected', 'true');

  document.querySelectorAll('#res-mine .mine-content').forEach(content => content.classList.add('hidden'));
  document.getElementById(`mine-${value}`)?.classList.remove('hidden');
}

function activateDemoTab(app) {
  if (app.render === 'page-resource') {
    activateScopedTab('.res-tab', 'restab', app.tab || 'square', '.res-content', 'res');
    activateResourceMineTab(app.mineTab);
  }
  if (app.render === 'page-data') {
    activateScopedTab('.data-tab', 'datatab', app.tab || 'resource', '.data-content', 'data');
  }
  if (app.render === 'page-agent') {
    activateScopedTab('.agent-tab', 'agenttab', app.tab || 'teacher', '.agent-content', 'agent');
  }
  if (app.render === 'page-home') {
    switchHomeTab(app.tab || 'home');
  }
}

function updateIframeFallback(show) {
  document.getElementById('iframeFallback')?.classList.toggle('hidden', !show);
}

function syncIframeEmbedMode(app) {
  document.getElementById('page-iframe')?.classList.toggle('iframe-embed-full', Boolean(app?.embedFull));
}

function toggleIframePreview(previewName) {
  const workshopPreview = document.getElementById('workshopPreview');
  const iframe = document.getElementById('platformIframe');
  const showWorkshop = previewName === 'workshop';
  workshopPreview?.classList.toggle('hidden', !showWorkshop);
  iframe?.classList.toggle('hidden', showWorkshop);
  if (showWorkshop) {
    iframe?.removeAttribute('src');
  }
  return showWorkshop;
}

function openCurrentIframeInNewWindow() {
  if (currentApp?.url) {
    window.open(currentApp.url, '_blank', 'noopener,noreferrer');
  }
}

function openDemoRoute(app) {
  currentPage = app.render || 'page-home';
  currentApp = app;
  iframeUrl = '';
  if (iframeFallbackTimer) clearTimeout(iframeFallbackTimer);
  const iframe = document.getElementById('platformIframe');
  if (iframe) iframe.removeAttribute('src');
  toggleIframePreview(null);
  updateIframeFallback(false);
  syncIframeEmbedMode(null);
  showPageSection(app.render || 'page-home');
  syncNavState(app);
  activateDemoTab(app);
  if (app.render === 'page-essay-correction' && typeof window.showEssayCorrectionList === 'function') {
    window.showEssayCorrectionList();
  }
  if (app.render === 'page-resource-square' && typeof window.showResourceSquareHome === 'function') {
    window.showResourceSquareHome();
  }
  if (app.render === 'page-homework-manage' && typeof window.showHomeworkList === 'function') {
    window.showHomeworkList();
  }
  if (app.render === 'page-agent' && app.tab === 'teacher' && typeof window.initAgentAssistantPage === 'function') {
    window.initAgentAssistantPage();
  }
  if (app.render === 'page-agent' && app.tab === 'zerocode' && typeof window.initAgentMarketPage === 'function') {
    window.initAgentMarketPage();
  }
  if (app.render === 'page-agent' && app.tab === 'nav' && typeof window.initAgentStudioPage === 'function') {
    window.initAgentStudioPage();
  }
  if (app.render === 'page-data' && app.tab === 'resource' && typeof window.initDataResourceBoard === 'function') {
    window.initDataResourceBoard();
  }
  if (app.render === 'page-ai-observe' && typeof window.initAIObserve === 'function') {
    window.initAIObserve();
  }
}

function openIframeRoute(app) {
  if (!app.url) {
    openDemoRoute({ ...app, openType: 'demo' });
    return;
  }

  currentPage = 'iframe';
  currentApp = app;
  iframeUrl = app.url;
  showPageSection('page-iframe');
  syncNavState(app);
  syncIframeEmbedMode(app);
  updateIframeFallback(false);

  document.getElementById('iframeTitle').textContent = app.title;
  document.getElementById('iframeUrlText').textContent = app.url;

  const isPreview = toggleIframePreview(app.preview);
  const iframe = document.getElementById('platformIframe');
  if (iframe && !isPreview) {
    iframe.src = app.url;
  }

  if (iframeFallbackTimer) clearTimeout(iframeFallbackTimer);
  if (!isPreview) {
    iframeFallbackTimer = setTimeout(() => updateIframeFallback(true), 4500);
  }
}

function showRoutePlaceholder(appKey) {
  const placeholder = {
    title: '功能建设中',
    parent: null,
    openType: 'demo',
    render: 'page-route-placeholder',
  };
  document.getElementById('routePlaceholderName').textContent = appKey || '未知功能';
  openDemoRoute(placeholder);
}

function openApp(appKey, options = {}) {
  const app = findAppByKey(appKey);
  if (!app) {
    showRoutePlaceholder(appKey);
    return;
  }

  closeAppCenter();
  if (options.expandParent !== false && app.parent) {
    sidebarNavApi?.showParent(app.parent, appKey);
  }

  if (app.openType === 'iframe') {
    openIframeRoute(app);
    return;
  }

  if (app.openType === 'external') {
    window.open(app.url, '_blank', 'noopener,noreferrer');
    return;
  }

  openDemoRoute(app);
}

// ========== 页面路由切换（兼容旧入口，内部转为 openApp） ==========
function switchPage(pageId) {
  const group = MENU_GROUPS.find(g => g.key === pageId);
  const appKey = group?.appKey || group?.children?.[0] || pageId;
  openApp(appKey);
}

// ========== 首页 / 企微数据驾驶舱 tab 切换 ==========
let homeWecomInited = false;
function switchHomeTab(tab) {
  const home = document.getElementById('page-home');
  if (!home) return;
  const container = home.querySelector('.max-w-7xl');
  if (!container) return;

  // 切换 tab 按钮态（内联样式确保优先级）
  document.querySelectorAll('.home-tab').forEach(b => {
    const active = b.dataset.hometab === tab;
    b.classList.toggle('active', active);
    b.classList.toggle('text-gray-600', !active);
    b.setAttribute('aria-selected', String(active));
    if (active) {
      b.setAttribute('style', 'background-color: #e63323 !important; color: #fff !important;');
    } else {
      b.removeAttribute('style');
    }
  });

  // 显示/隐藏内容
  const wecom = document.getElementById('data-wecom');
  Array.from(container.children).forEach(child => {
    if (child.id === 'homeTabBar') return;          // tab 栏始终显示
    if (child.id === 'data-wecom') {
      child.classList.toggle('hidden', tab !== 'wecom');
    } else {
      child.classList.toggle('hidden', tab === 'wecom');
    }
  });

  // 首次切到驾驶舱时初始化
  if (tab === 'wecom' && !homeWecomInited) {
    homeWecomInited = true;
    if (typeof window.initWecomDataBoard === 'function') {
      window.initWecomDataBoard();
    }
  }
}

function initHomeTabs() {
  // 将 #data-wecom 从 page-data 移到 page-home
  const wecom = document.getElementById('data-wecom');
  const home = document.getElementById('page-home');
  if (wecom && home) {
    const container = home.querySelector('.max-w-7xl');
    if (container && wecom.parentElement !== container) {
      container.appendChild(wecom);
    }
    wecom.classList.add('hidden'); // 默认隐藏
  }
  // tab 点击
  document.querySelectorAll('.home-tab').forEach(btn => {
    btn.addEventListener('click', () => switchHomeTab(btn.dataset.hometab));
  });
}

// ========== 侧边栏：一级 + 二级悬浮联动 ==========
const SIDEBAR_STORAGE_KEY = 'aiSchoolSidebarState';
let sidebarNavApi = null;

function initSidebar() {
  const sidebar = document.getElementById('sidebar');
  const subMenuTitle = document.getElementById('subMenuTitle');
  const subMenuList = document.getElementById('subMenuList');
  const subMenuPanel = document.getElementById('subMenuPanel');
  const togglePrimaryRail = document.getElementById('togglePrimaryRail');

  let activeParentPage = null;
  let hoverTimer = null;

  // 为收起模式准备 tooltip 文案
  document.querySelectorAll('#primaryMenu .nav-item').forEach(item => {
    const label = item.dataset.title || item.querySelector('span')?.textContent?.trim();
    if (label) item.dataset.tooltip = label;
  });

  function readStoredState() {
    try {
      const raw = localStorage.getItem(SIDEBAR_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function persistSidebarState() {
    try {
      localStorage.setItem(SIDEBAR_STORAGE_KEY, JSON.stringify({
        primaryCollapsed: sidebar.classList.contains('primary-collapsed'),
        activeParentPage,
      }));
    } catch {
      /* ignore */
    }
  }

  function syncSidebarWidthVar() {
    const width = sidebar.offsetWidth;
    document.documentElement.style.setProperty('--sidebar-width', `${width}px`);
  }

  function updateToggleButtons() {
    const primaryCollapsed = sidebar.classList.contains('primary-collapsed');

    if (togglePrimaryRail) {
      togglePrimaryRail.setAttribute('aria-expanded', primaryCollapsed ? 'false' : 'true');
      togglePrimaryRail.title = primaryCollapsed ? '展开一级菜单' : '收起一级菜单';
      togglePrimaryRail.querySelector('.toggle-icon-expanded')?.classList.toggle('hidden', primaryCollapsed);
      togglePrimaryRail.querySelector('.toggle-icon-collapsed')?.classList.toggle('hidden', !primaryCollapsed);
      const label = togglePrimaryRail.querySelector('.sidebar-toggle-label');
      if (label) label.textContent = primaryCollapsed ? '展开菜单' : '收起菜单';
    }
  }

  function applySidebarClasses() {
    updateToggleButtons();
    requestAnimationFrame(syncSidebarWidthVar);
    persistSidebarState();
  }

  function setPrimaryCollapsed(collapsed) {
    sidebar.classList.toggle('primary-collapsed', collapsed);
    applySidebarClasses();
  }

  function openSubMenu(pageId, title, navItem) {
    const routeGroup = MENU_GROUPS.find(group => group.key === pageId);
    const children = routeGroup?.children || [];
    activeParentPage = pageId;

    subMenuTitle.textContent = title;

    subMenuList.innerHTML = children.map(appKey => {
      const route = APP_ROUTES[appKey];
      const label = route?.legacyLabel || route?.title || appKey;
      return `
        <a href="#" class="submenu-item flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors" data-parent="${pageId}" data-app-key="${appKey}">
          <svg class="w-4 h-4 submenu-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${getChildIconPath(label)}"/>
          </svg>
          <span class="truncate">${label}</span>
        </a>
      `;
    }).join('');

    subMenuList.querySelectorAll('.submenu-item').forEach(sub => {
      sub.addEventListener('click', (ev) => {
        ev.preventDefault();
        subMenuList.querySelectorAll('.submenu-item').forEach(s => s.classList.remove('active'));
        sub.classList.add('active');
        openApp(sub.dataset.appKey, { expandParent: false });
      });
    });

    // 计算悬浮位置：跟随一级菜单项
    if (navItem) {
      const sidebarRect = sidebar.getBoundingClientRect();
      const itemRect = navItem.getBoundingClientRect();
      const topOffset = itemRect.top - sidebarRect.top;
      subMenuPanel.style.top = topOffset + 'px';
    }

    sidebar.classList.add('sub-open');
    applySidebarClasses();
  }

  function closeSubMenu() {
    activeParentPage = null;
    sidebar.classList.remove('sub-open');
    subMenuList.innerHTML = '';
    document.querySelectorAll('.nav-has-children').forEach(nav => nav.classList.remove('active'));
    applySidebarClasses();
  }

  function togglePrimaryCollapse() {
    setPrimaryCollapsed(!sidebar.classList.contains('primary-collapsed'));
  }

  // 悬浮显示二级菜单
  document.querySelectorAll('.nav-has-children').forEach(item => {
    item.addEventListener('mouseenter', () => {
      clearTimeout(hoverTimer);
      const pageId = item.dataset.page;
      const title = item.dataset.title;
      document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
      item.classList.add('active');
      openSubMenu(pageId, title, item);
    });

    item.addEventListener('mouseleave', () => {
      hoverTimer = setTimeout(() => {
        closeSubMenu();
      }, 150);
    });
  });

  // 鼠标进入二级悬浮面板时取消关闭
  subMenuPanel.addEventListener('mouseenter', () => {
    clearTimeout(hoverTimer);
  });

  // 鼠标离开二级悬浮面板时关闭
  subMenuPanel.addEventListener('mouseleave', () => {
    hoverTimer = setTimeout(() => {
      closeSubMenu();
    }, 150);
  });

  // 点击无子菜单的导航项 → 关闭二级
  document.querySelectorAll('.nav-item:not(.nav-has-children)').forEach(item => {
    item.addEventListener('click', (e) => {
      const appKey = item.dataset.appKey || item.dataset.page;
      if (appKey) {
        e.preventDefault();
        closeSubMenu();
        document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
        openApp(appKey);
      }
    });
  });

  togglePrimaryRail?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    togglePrimaryCollapse();
  });

  // 底部「更多」入口 → 切换全部应用面板
  const appCenterLink = document.getElementById('appCenterLink');
  if (appCenterLink) {
    appCenterLink.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleAppCenter();
    });
  }

  // Logo 和顶部导航点击 → 关闭二级
  document.querySelectorAll('.logo-link, .nav-top-item').forEach(link => {
    link.addEventListener('click', (e) => {
      const appKey = link.dataset.appKey || link.dataset.page;
      if (appKey) {
        e.preventDefault();
        closeSubMenu();
        document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
        openApp(appKey);
      }
    });
  });

  // 恢复上次侧栏状态（可选）
  const stored = readStoredState();
  if (stored?.primaryCollapsed) sidebar.classList.add('primary-collapsed');
  applySidebarClasses();

  sidebarNavApi = {
    showParent(parentPage, activeAppKey) {
      const nav = document.querySelector(`.nav-has-children[data-page="${parentPage}"]`);
      if (!nav) return;
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      nav.classList.add('active');
      openSubMenu(parentPage, nav.dataset.title || '菜单');
      if (activeAppKey) {
        subMenuList.querySelectorAll('.submenu-item').forEach(s => {
          s.classList.toggle('active', s.dataset.appKey === activeAppKey);
        });
      }
    },
  };

  window.addEventListener('resize', syncSidebarWidthVar);
}

initSidebar();
initHomeTabs();

// ========== 用户头像下拉菜单 ==========
const userMenu = document.getElementById('userMenu');
const userDropdown = userMenu.querySelector('.user-dropdown');

userMenu.addEventListener('click', (e) => {
  e.stopPropagation();
  userDropdown.classList.toggle('hidden');
});

document.addEventListener('click', () => {
  userDropdown.classList.add('hidden');
});

// ========== 个人资料弹窗 ==========
const profileLink = document.getElementById('profileLink');
const profileModal = document.getElementById('profileModal');
const profileCloseBtn = document.getElementById('profileCloseBtn');
const profileBackdrop = document.getElementById('profileBackdrop');
const profileEditBtn = document.getElementById('profileEditBtn');
const profileCancelBtn = document.getElementById('profileCancelBtn');
const profileSaveBtn = document.getElementById('profileSaveBtn');
const profileFoot = document.getElementById('profileFoot');

// 可编辑字段
const editableFields = profileModal.querySelectorAll('[data-field]');
let isEditing = false;

// 教学职务编辑相关
const addTeachingDutyBtn = document.getElementById('addTeachingDutyBtn');
const teachingDutyRow = document.getElementById('teachingDutyRow');
const teachingDutyInputRow = document.getElementById('teachingDutyInputRow');
const teachingDutyInput = document.getElementById('teachingDutyInput');

function openProfileModal() {
  profileModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  userDropdown.classList.add('hidden');
}

function closeProfileModal() {
  profileModal.classList.add('hidden');
  document.body.style.overflow = '';
  exitEditMode();
}

function enterEditMode() {
  isEditing = true;
  editableFields.forEach(field => {
    field.disabled = false;
  });
  profileEditBtn.classList.add('editing');
  profileEditBtn.querySelector('span').textContent = '编辑中';
  profileFoot.style.display = 'flex';
  // 显示教学职务编辑控件
  addTeachingDutyBtn.classList.remove('hidden');
  teachingDutyRow.querySelectorAll('.profile-tag-remove').forEach(btn => btn.classList.remove('hidden'));
}

function exitEditMode() {
  isEditing = false;
  editableFields.forEach(field => {
    field.disabled = true;
  });
  profileEditBtn.classList.remove('editing');
  profileEditBtn.querySelector('span').textContent = '编辑';
  profileFoot.style.display = 'none';
  // 隐藏教学职务编辑控件
  addTeachingDutyBtn.classList.add('hidden');
  teachingDutyInputRow.classList.add('hidden');
  teachingDutyInput.value = '';
  teachingDutyRow.querySelectorAll('.profile-tag-remove').forEach(btn => btn.classList.add('hidden'));
}

profileLink.addEventListener('click', (e) => {
  e.preventDefault();
  openProfileModal();
});

profileCloseBtn.addEventListener('click', closeProfileModal);
profileBackdrop.addEventListener('click', closeProfileModal);

profileEditBtn.addEventListener('click', () => {
  if (isEditing) {
    exitEditMode();
  } else {
    enterEditMode();
  }
});

profileCancelBtn.addEventListener('click', () => {
  exitEditMode();
});

profileSaveBtn.addEventListener('click', () => {
  // 保存逻辑（原型中仅退出编辑模式）
  exitEditMode();
  // 可选：显示保存成功提示
});

// ========== 教学职务添加/删除 ==========
addTeachingDutyBtn.addEventListener('click', () => {
  teachingDutyInputRow.classList.toggle('hidden');
  if (!teachingDutyInputRow.classList.contains('hidden')) {
    teachingDutyInput.focus();
  }
});

teachingDutyInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    const value = teachingDutyInput.value.trim();
    if (!value) return;
    const tag = document.createElement('span');
    tag.className = 'profile-duty-tag';
    tag.innerHTML = value + '<button type="button" class="profile-tag-remove">×</button>';
    tag.querySelector('.profile-tag-remove').addEventListener('click', function() {
      tag.remove();
    });
    teachingDutyRow.appendChild(tag);
    teachingDutyInput.value = '';
  }
});

// 删除已有教学职务标签
teachingDutyRow.addEventListener('click', (e) => {
  if (e.target.classList.contains('profile-tag-remove')) {
    e.target.parentElement.remove();
  }
});

// ESC 关闭弹窗
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!profileModal.classList.contains('hidden')) closeProfileModal();
    if (!pwdModal.classList.contains('hidden')) closePwdModal();
    if (!logoutModal.classList.contains('hidden')) closeLogoutModal();
    if (!helpManualModal.classList.contains('hidden')) closeHelpManual();
  }
});

// ========== 账号设置（修改密码）弹窗 ==========
const accountSettingsLink = document.getElementById('accountSettingsLink');
const pwdModal = document.getElementById('pwdModal');
const pwdCloseBtn = document.getElementById('pwdCloseBtn');
const pwdBackdrop = document.getElementById('pwdBackdrop');
const pwdCancelBtn = document.getElementById('pwdCancelBtn');
const pwdSaveBtn = document.getElementById('pwdSaveBtn');
const pwdCurrent = document.getElementById('pwdCurrent');
const pwdNew = document.getElementById('pwdNew');
const pwdConfirm = document.getElementById('pwdConfirm');
const pwdMatchHint = document.getElementById('pwdMatchHint');

function openPwdModal() {
  pwdModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  userDropdown.classList.add('hidden');
  pwdCurrent.value = '';
  pwdNew.value = '';
  pwdConfirm.value = '';
  pwdMatchHint.style.display = 'none';
}

function closePwdModal() {
  pwdModal.classList.add('hidden');
  document.body.style.overflow = '';
}

accountSettingsLink.addEventListener('click', (e) => {
  e.preventDefault();
  openPwdModal();
});

pwdCloseBtn.addEventListener('click', closePwdModal);
pwdBackdrop.addEventListener('click', closePwdModal);
pwdCancelBtn.addEventListener('click', closePwdModal);

pwdConfirm.addEventListener('input', () => {
  if (pwdNew.value && pwdConfirm.value && pwdNew.value !== pwdConfirm.value) {
    pwdMatchHint.style.display = 'block';
  } else {
    pwdMatchHint.style.display = 'none';
  }
});

pwdSaveBtn.addEventListener('click', () => {
  if (!pwdCurrent.value || !pwdNew.value || !pwdConfirm.value) {
    alert('请填写所有密码字段');
    return;
  }
  if (pwdNew.value !== pwdConfirm.value) {
    pwdMatchHint.style.display = 'block';
    return;
  }
  // 原型中仅关闭弹窗
  closePwdModal();
});

// ========== 消息通知弹窗 ==========
const msgBtn = document.getElementById('msgBtn');
const msgPopup = document.getElementById('msgPopup');

// ========== 退出账号确认弹窗 ==========
const logoutLink = document.getElementById('logoutLink');
const logoutModal = document.getElementById('logoutModal');
const logoutBackdrop = document.getElementById('logoutBackdrop');
const logoutCancelBtn = document.getElementById('logoutCancelBtn');
const logoutConfirmBtn = document.getElementById('logoutConfirmBtn');

function openLogoutModal() {
  logoutModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  userDropdown.classList.add('hidden');
}

function closeLogoutModal() {
  logoutModal.classList.add('hidden');
  document.body.style.overflow = '';
}

logoutLink.addEventListener('click', (e) => {
  e.preventDefault();
  openLogoutModal();
});

logoutCancelBtn.addEventListener('click', closeLogoutModal);
logoutBackdrop.addEventListener('click', closeLogoutModal);

logoutConfirmBtn.addEventListener('click', () => {
  // 原型中仅关闭弹窗，实际项目中应调用登出接口并跳转登录页
  closeLogoutModal();
  alert('已退出账号');
});

// ========== 帮助文档弹窗 ==========
const helpManualLink = document.getElementById('helpManualLink');
const helpManualModal = document.getElementById('helpManualModal');
const helpManualBackdrop = document.getElementById('helpManualBackdrop');
const helpManualCloseBtn = document.getElementById('helpManualCloseBtn');
const helpManualContent = document.getElementById('helpManualContent');
const helpSectionTitle = document.getElementById('helpSectionTitle');
const helpPrevBtn = document.getElementById('helpPrevBtn');
const helpNextBtn = document.getElementById('helpNextBtn');
const helpPageIndicator = document.getElementById('helpPageIndicator');
const helpNavItems = document.querySelectorAll('.help-nav-item');

// 帮助文档内容数据
const helpSections = {
  quickstart: {
    title: '快速入门',
    pages: [
      { title: '欢迎使用 AI未来学校平台', content: '<p>AI未来学校平台是面向教师的 AI 教学工作台与校园数字化统一入口。</p><h4 class="font-medium text-gray-800 mt-4 mb-2">平台核心能力</h4><ul class="list-disc pl-5 space-y-1"><li><b>Chalk AI 助手</b> —— 首页核心 AI 对话入口，支持深度思考、图片、写作、编程等</li><li><b>AI 智能体中心</b> —— 集合教学、行政、评价、学习等多类智能体</li><li><b>资源中心</b> —— 教学资源发现、群组共享、个人资源沉淀</li><li><b>数据中心</b> —— 资源看板与教师数据看板</li></ul>' },
      { title: '首页导航介绍', content: '<p>登录后默认进入工作台（首页），页面分为三个区域：</p><ul class="list-disc pl-5 space-y-2 mt-3"><li><b>中间主区</b>：Chalk AI 助手 + 我常用的（最近访问 / 常用应用）</li><li><b>右侧栏目</b>：学校资讯、资源推荐、AI智能体推荐（根据您的职务角色智能推荐）</li><li><b>左侧菜单</b>：进入课前、课中、课后、学生成长、教师发展、教务校务等业务</li></ul>' },
      { title: '顶部导航说明', content: '<p>顶部导航包含以下入口：</p><ul class="list-disc pl-5 space-y-2 mt-3"><li><b>工作台</b>：回到首页</li><li><b>管理后台</b>：进入学校管理后台</li><li><b>校本知识库</b>：进入数据空间</li><li><b>全局搜索</b>：搜索应用、资源、智能体</li><li><b>AI 图标</b>：进入通用 AI 工作台</li><li><b>消息通知</b>：查看各类通知</li><li><b>用户头像</b>：帮助中心、帮助文档、个人资料、账号设置、用户协议、退出账号</li></ul>' }
    ]
  },
  teaching: {
    title: 'AI教学工具',
    pages: [
      { title: 'AI 备课工具', content: '<p>平台提供多种备课辅助工具：</p><ul class="list-disc pl-5 space-y-2 mt-3"><li><b>教学设计</b>：协助教师生成完整教学设计，支持表格式输出</li><li><b>五生四环教学设计</b>：基于五生四环理念的教学设计</li><li><b>跨学科融合教学设计</b>：整合多学科知识与技能</li><li><b>项目化学习课程开发</b>：设计项目化教学方案</li><li><b>整本书阅读教学设计</b>：生成整本书阅读教学方案</li></ul>' },
      { title: 'AI 出题与批改', content: '<p>支持多学科智能出题与批改：</p><ul class="list-disc pl-5 space-y-2 mt-3"><li><b>语文作文批改</b>：支持文本/OCR识别，批改小初高语文作文</li><li><b>英语作文批改</b>：支持文本/OCR识别，批改小初高英语作文</li><li><b>化学方程式批改</b>：批量批改化学方程式作业</li><li><b>高中数学命题</b> / <b>高中物理出题</b>：智能命题</li><li><b>情景化出题</b>：结合本地试卷出专项训练</li></ul>' },
      { title: '课堂教学辅助', content: '<ul class="list-disc pl-5 space-y-2 mt-1"><li><b>角色扮演</b>：与历史人物、古人对话，增强课堂体验</li><li><b>古诗词故事化</b> / <b>古诗词分析</b>：丰富语文教学手段</li><li><b>激发课堂讨论</b>：设计和引导课堂讨论</li><li><b>文生图</b>：根据文字描述生成图片辅助教学</li><li><b>物理实验助手</b>：辅助物理实验教学与实验设计</li></ul>' }
    ]
  },
  admin: {
    title: 'AI行政管理',
    pages: [
      { title: '公文与写作', content: '<ul class="list-disc pl-5 space-y-2 mt-1"><li><b>行政公文撰写</b>：高效撰写结构清晰、逻辑严密的行政公文</li><li><b>公众号文章撰写</b>：基于学校活动主题创作高质量公众号文章</li><li><b>新闻稿撰写</b>：根据新闻信息迅速撰写规范新闻稿</li><li><b>文案撰写助手</b>：专注提升文案创作效率</li><li><b>文本润色</b>：优化文本使其表达流畅准确</li></ul>' },
      { title: '事务管理', content: '<ul class="list-disc pl-5 space-y-2 mt-1"><li><b>活动方案策划</b>：提供多样活动策划方案</li><li><b>会议纪要</b>：从图片或文件中提取关键信息生成结构化纪要</li><li><b>家校沟通</b>：帮助教师与家长建立有效沟通</li><li><b>政策解读</b>：政策解读与分析</li><li><b>证书统计助手</b>：提升证书管理效率</li><li><b>大事记</b>：记录学校重大事件</li><li><b>健康数据智能分析</b>：学生健康数据分析</li></ul>' }
    ]
  },
  evaluation: {
    title: 'AI评价系统',
    pages: [
      { title: '学生评价', content: '<ul class="list-disc pl-5 space-y-2 mt-1"><li><b>学生画像</b>：多节课时学生课堂表现数据对比分析</li><li><b>学生评估</b>：撰写评语、生成学习进度报告、分析学习风格</li><li><b>学生综合素质报告</b>：撰写学生综合素质报告</li><li><b>个人发展综合评价</b>：学生评价手册查询与数据分析</li><li><b>行为表现</b>：学生行为规范制定、出勤审查</li><li><b>班主任寄语</b>：基于学生多维度表现给班主任寄语</li></ul>' },
      { title: '教师与教学评价', content: '<ul class="list-disc pl-5 space-y-2 mt-1"><li><b>教师画像</b>：多节课时教师教学数据对比分析</li><li><b>教学评估</b>：教学效果评估、课程评价、评语撰写</li><li><b>教学反思助手</b>：AI评课助手，辅助教学反思</li><li><b>测试质量分析</b>：学生测试质量数据分析与评价</li><li><b>成绩分析助手</b>：成绩数据分析与学情诊断</li><li><b>AI评价系统</b>：构建全面公正的评价体系</li></ul>' }
    ]
  },
  learning: {
    title: 'AI学习工具',
    pages: [
      { title: '内容创作工具', content: '<ul class="list-disc pl-5 space-y-2 mt-1"><li><b>思维导图</b>：将内容转化为直观易懂的思维导图</li><li><b>PPT内容设计</b>：设计出能激发观众兴趣的PPT内容</li><li><b>演讲稿</b>：撰写能够打动听众的演讲稿</li><li><b>文创大师</b>：创作具有地方特色的文创作品</li><li><b>神笔马良</b>：运用文字创造精彩图片</li></ul>' },
      { title: '学习与研究工具', content: '<ul class="list-disc pl-5 space-y-2 mt-1"><li><b>项目化学习</b>：支持任务规划、知识整合与团队协作</li><li><b>个性化学习方案</b>：为学生定制个性化学习方案</li><li><b>根据主题生成阅读材料</b>：生成高质量阅读材料</li><li><b>听课记录小助手</b>：根据课程教案制作听课记录</li><li><b>项目策划</b>：为项目制定策划方案</li><li><b>提示词优化</b>：生成专业结构化prompt</li></ul>' }
    ]
  },
  faq: {
    title: '常见问题',
    pages: [
      { title: '账号与密码', content: '<div class="space-y-4"><div><h4 class="font-medium text-gray-800">Q：忘记密码怎么办？</h4><p class="mt-1">点击登录页"忘记密码"，通过手机号验证后可重设密码。也可在登录后通过 头像 → 账号设置 修改密码。</p></div><div><h4 class="font-medium text-gray-800">Q：如何修改个人资料？</h4><p class="mt-1">点击右上角头像 → 个人资料，点击"编辑"按钮后可修改姓名、手机号、性别、工号、初始日期。</p></div></div>' },
      { title: '权限与使用', content: '<div class="space-y-4"><div><h4 class="font-medium text-gray-800">Q：看不到某个应用/智能体？</h4><p class="mt-1">部分应用和智能体根据职务角色进行权限控制，如无法访问请联系学校管理员配置权限。</p></div><div><h4 class="font-medium text-gray-800">Q：推荐使用什么浏览器？</h4><p class="mt-1">推荐使用 Chrome 或 Edge 最新版本，以获得最佳体验。</p></div><div><h4 class="font-medium text-gray-800">Q：如何导出数据？</h4><p class="mt-1">在数据中心或对应应用内，点击"导出"按钮即可下载数据文件。</p></div></div>' }
    ]
  },
  feedback: {
    title: '意见反馈',
    pages: [
      { title: '提交反馈', content: '<p>如果您在使用过程中遇到问题或有改进建议，请通过以下方式反馈：</p><div class="mt-4 p-4 bg-gray-50 rounded-xl"><div class="space-y-3"><div><label class="block text-xs font-medium text-gray-700 mb-1">反馈类型</label><select class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"><option>功能建议</option><option>使用问题</option><option>体验优化</option><option>其他</option></select></div><div><label class="block text-xs font-medium text-gray-700 mb-1">反馈内容</label><textarea class="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm h-24 resize-none" placeholder="请详细描述您的问题或建议..."></textarea></div><button class="px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors">提交反馈</button></div></div>' }
    ]
  }
};

let currentSection = 'quickstart';
let helpCurrentPage = 0;

function openHelpManual() {
  helpManualModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  userDropdown.classList.add('hidden');
  switchSection('quickstart', 0);
}

function closeHelpManual() {
  helpManualModal.classList.add('hidden');
  document.body.style.overflow = '';
}

function switchSection(sectionKey, pageIndex) {
  currentSection = sectionKey;
  helpCurrentPage = pageIndex || 0;
  const section = helpSections[currentSection];
  helpSectionTitle.textContent = section.title;
  renderPage();
  // 更新左侧导航高亮
  helpNavItems.forEach(item => {
    if (item.dataset.section === currentSection) {
      item.className = 'help-nav-item active block px-3 py-2 text-sm rounded-lg text-red-700 bg-red-50 font-medium';
    } else {
      item.className = 'help-nav-item block px-3 py-2 text-sm rounded-lg text-gray-600 hover:bg-gray-100';
    }
  });
}

function renderPage() {
  const section = helpSections[currentSection];
  const page = section.pages[helpCurrentPage];
  helpManualContent.innerHTML = '<h4 class="text-base font-semibold text-gray-800 mb-3">' + page.title + '</h4>' + page.content;
  helpPageIndicator.textContent = (helpCurrentPage + 1) + ' / ' + section.pages.length;
  helpPrevBtn.disabled = helpCurrentPage === 0;
  helpNextBtn.disabled = helpCurrentPage >= section.pages.length - 1;
}

helpManualLink.addEventListener('click', (e) => {
  e.preventDefault();
  openHelpManual();
});

helpManualCloseBtn.addEventListener('click', closeHelpManual);
helpManualBackdrop.addEventListener('click', closeHelpManual);

helpNavItems.forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    switchSection(item.dataset.section, 0);
  });
});

helpPrevBtn.addEventListener('click', () => {
  if (helpCurrentPage > 0) { helpCurrentPage--; renderPage(); }
});

helpNextBtn.addEventListener('click', () => {
  const section = helpSections[currentSection];
  if (helpCurrentPage < section.pages.length - 1) { helpCurrentPage++; renderPage(); }
});

msgBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  msgPopup.classList.toggle('hidden');
});

msgPopup.addEventListener('click', (e) => {
  e.stopPropagation();
});

document.addEventListener('click', () => {
  msgPopup.classList.add('hidden');
});

// ========== 我常用的 Tab 切换 ==========
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tabId = btn.dataset.tab;

    document.querySelectorAll('.tab-btn').forEach(b => {
      b.classList.remove('active');
      b.classList.add('text-gray-600');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.classList.remove('text-gray-600');
    btn.setAttribute('aria-selected', 'true');

    document.querySelectorAll('.tab-content').forEach(content => {
      content.classList.add('hidden');
    });
    document.getElementById('tab-' + tabId).classList.remove('hidden');
  });
});

// ========== 资源中心 Tab 切换 ==========
document.querySelectorAll('.res-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    const tabId = btn.dataset.restab;

    document.querySelectorAll('.res-tab').forEach(b => {
      b.classList.remove('active');
      b.classList.add('text-gray-600');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.classList.remove('text-gray-600');
    btn.setAttribute('aria-selected', 'true');

    document.querySelectorAll('.res-content').forEach(content => {
      content.classList.add('hidden');
    });
    document.getElementById('res-' + tabId).classList.remove('hidden');
  });
});

// ========== 我的资源子Tab 切换 ==========
document.querySelectorAll('[data-common-tab]').forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.commonTab;
    const tablist = btn.closest('[role="tablist"]');
    tablist?.querySelectorAll('[data-common-tab]').forEach(b => {
      b.classList.remove('active');
      b.classList.add('text-gray-600');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.classList.remove('text-gray-600');
    btn.setAttribute('aria-selected', 'true');
    document.getElementById('mineTitle').textContent = tab === 'frequent' ? '我常用的' : '最近访问';
    document.getElementById('commonAppModeText').textContent = tab === 'frequent' ? '常用应用 · 12个' : '最近访问的 · 7个';

    document.querySelectorAll('.common-app-grid').forEach(group => {
      group.classList.add('hidden');
      group.classList.remove('is-switching');
    });
    const targetGroup = document.getElementById(tab === 'frequent' ? 'commonAppsFrequent' : 'commonAppsRecent');
    targetGroup?.classList.remove('hidden');
    requestAnimationFrame(() => targetGroup?.classList.add('is-switching'));
  });
});

document.querySelectorAll('.common-app-grid .app-icon-item:not(.add-app-entry)').forEach(card => {
  card.addEventListener('click', () => {
    const group = card.closest('.common-app-grid');
    group?.querySelectorAll('.app-icon-item').forEach(item => item.classList.remove('is-selected'));
    card.classList.add('is-selected');
  });
});

document.querySelectorAll('#res-mine .mine-subtab').forEach(btn => {
  btn.addEventListener('click', () => {
    const tabId = btn.dataset.mine;

    document.querySelectorAll('#res-mine .mine-subtab').forEach(b => {
      b.classList.remove('active');
      b.classList.remove('bg-red-50', 'border-red-200', 'text-red-700');
      b.classList.add('border-gray-200', 'text-gray-600');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active', 'bg-red-50', 'border-red-200', 'text-red-700');
    btn.classList.remove('border-gray-200', 'text-gray-600');
    btn.setAttribute('aria-selected', 'true');

    document.querySelectorAll('#res-mine .mine-content').forEach(content => {
      content.classList.add('hidden');
    });
    document.getElementById('mine-' + tabId)?.classList.remove('hidden');
  });
});

// ========== 数据中心 Tab 切换 ==========
document.querySelectorAll('.data-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    const tabId = btn.dataset.datatab;

    document.querySelectorAll('.data-tab').forEach(b => {
      b.classList.remove('active');
      b.classList.add('text-gray-600');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.classList.remove('text-gray-600');
    btn.setAttribute('aria-selected', 'true');

    document.querySelectorAll('.data-content').forEach(content => {
      content.classList.add('hidden');
    });
    document.getElementById('data-' + tabId).classList.remove('hidden');
    if (tabId === 'resource' && typeof window.initDataResourceBoard === 'function') {
      window.initDataResourceBoard();
    }
  });
});

// ========== AI智能体中心 Tab 切换 ==========
document.querySelectorAll('.agent-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    const tabId = btn.dataset.agenttab;

    document.querySelectorAll('.agent-tab').forEach(b => {
      b.classList.remove('active');
      b.classList.add('text-gray-600');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.classList.remove('text-gray-600');
    btn.setAttribute('aria-selected', 'true');

    document.querySelectorAll('.agent-content').forEach(content => {
      content.classList.add('hidden');
    });
    document.getElementById('agent-' + tabId).classList.remove('hidden');

    if (tabId === 'teacher' && typeof window.initAgentAssistantPage === 'function') {
      window.initAgentAssistantPage();
    }
    if (tabId === 'zerocode' && typeof window.initAgentMarketPage === 'function') {
      window.initAgentMarketPage();
    }
    if (tabId === 'nav' && typeof window.initAgentStudioPage === 'function') {
      window.initAgentStudioPage();
    }
  });
});

// ========== AI 工具按钮交互 ==========
const aiToolButtons = document.querySelectorAll('.ai-tool-btn');
aiToolButtons.forEach(btn => {
  btn.setAttribute('aria-pressed', String(btn.classList.contains('active')));
  btn.addEventListener('click', () => {
    aiToolButtons.forEach(item => {
      item.classList.remove('active', 'bg-red-50', 'border-red-200', 'text-red-700');
      item.classList.add('bg-white', 'border-gray-200', 'text-gray-600');
      item.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active', 'bg-red-50', 'border-red-200', 'text-red-700');
    btn.classList.remove('bg-white', 'border-gray-200', 'text-gray-600');
    btn.setAttribute('aria-pressed', 'true');
  });
});

// ========== 发送按钮交互 ==========
document.querySelectorAll('.send-btn, .send-btn-alt').forEach(btn => {
  btn.addEventListener('click', () => {
    const textarea = document.querySelector('.ai-textarea');
    if (textarea && textarea.value.trim()) {
      // 模拟发送效果
      btn.style.transform = 'scale(0.9)';
      setTimeout(() => {
        btn.style.transform = '';
        textarea.value = '';
      }, 150);
    }
  });
});

document.querySelector('.ai-textarea')?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    document.querySelector('.send-btn-alt, .send-btn')?.click();
  }
});

// ========== 键盘快捷键 ==========
document.addEventListener('keydown', (e) => {
  // Cmd/Ctrl + Shift + F 聚焦搜索框
  if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key === 'F') {
    e.preventDefault();
    document.querySelector('.search-input')?.focus();
  }
});

// ========== 全部应用面板：渲染 + 联动（数据由顶部 MENU_GROUPS / APP_ROUTES 派生） ==========
const APP_GROUPS = MENU_GROUPS
  .filter(g => g.key && g.key !== 'home' && Array.isArray(g.children))
  .map(g => ({
    parent: g.key,
    title: g.title,
    apps: g.children
      .map(k => APP_ROUTES[k])
      .filter(r => r && !r.hideInCenter)
      .map(r => ({
        key: Object.keys(APP_ROUTES).find(key => APP_ROUTES[key] === r),
        label: r.legacyLabel || r.title,
        icon:  r.short,
        color: r.color,
      })),
  }));

function renderAppCenter() {
  const body = document.getElementById('appCenterBody');
  if (!body || body.dataset.rendered === '1') return;
  body.innerHTML = APP_GROUPS.map(group => `
    <div class="app-group">
      <div class="app-group-title">${group.title}</div>
      <div class="app-grid">
        ${group.apps.map(app => `
          <a class="app-card" href="#" data-app-key="${app.key}">
            <span class="app-icon bg-gradient-to-br ${app.color}">${app.icon}</span>
            <span class="app-label">${app.label}</span>
          </a>
        `).join('')}
      </div>
    </div>
  `).join('');
  body.dataset.rendered = '1';

  body.querySelectorAll('.app-card').forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      openApp(card.dataset.appKey);
    });
  });
}

function openAppCenter() {
  const panel = document.getElementById('appCenterPanel');
  const link = document.getElementById('appCenterLink');
  if (!panel) return;
  renderAppCenter();
  panel.classList.remove('hidden');
  link?.classList.add('active');
}

function closeAppCenter() {
  const panel = document.getElementById('appCenterPanel');
  const link = document.getElementById('appCenterLink');
  if (!panel) return;
  panel.classList.add('hidden');
  link?.classList.remove('active');
}

function toggleAppCenter() {
  const panel = document.getElementById('appCenterPanel');
  if (!panel) return;
  if (panel.classList.contains('hidden')) openAppCenter();
  else closeAppCenter();
}

// 点击应用：兼容旧调用，内部转换为统一 appKey
function openAppFromCenter(parentPage, childName) {
  const appKey = findAppKeyByLegacy(parentPage, childName) || parentPage;
  openApp(appKey);
}

// 点击面板外区域关闭
document.addEventListener('click', (e) => {
  const panel = document.getElementById('appCenterPanel');
  const link = document.getElementById('appCenterLink');
  if (!panel || panel.classList.contains('hidden')) return;
  if (panel.contains(e.target)) return;
  if (link && link.contains(e.target)) return;
  closeAppCenter();
});

document.getElementById('appCenterClose')?.addEventListener('click', closeAppCenter);

// ========== 首页快捷入口卡 ==========
document.querySelectorAll('.quick-card').forEach(card => {
  card.addEventListener('click', (e) => {
    e.preventDefault();
    if (card.dataset.appKey) {
      openApp(card.dataset.appKey);
      return;
    }
    const target = card.dataset.quick;
    if (!target) return;
    switchPage(target);
  });
});

// ========== 静态功能入口统一跳转 ==========
document.querySelectorAll('.todo-row[data-app-key], .app-icon-item[data-app-key], .agent-row[data-app-key]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    openApp(link.dataset.appKey);
  });
});

// ========== 我的待办：展开 / 收起 ==========
const todoToggleBtn = document.getElementById('todoToggleBtn');
if (todoToggleBtn) {
  todoToggleBtn.addEventListener('click', () => {
    const willExpand = todoToggleBtn.getAttribute('aria-expanded') !== 'true';
    document.querySelectorAll('.todo-extra').forEach(row => {
      row.classList.toggle('hidden', !willExpand);
    });
    document.getElementById('todoToggleText').textContent = willExpand ? '收起待办' : '展开全部 10 个待办';
    document.getElementById('todoCountText').textContent = willExpand ? '10/198' : '5/198';
    document.getElementById('todoToggleIcon')?.classList.toggle('is-expanded', willExpand);
    todoToggleBtn.closest('.home-card')?.classList.toggle('is-expanded', willExpand);
    todoToggleBtn.setAttribute('aria-expanded', String(willExpand));
  });
}

document.querySelectorAll('[data-open-appcenter="true"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    openAppCenter();
  });
});

const addAppModal = document.getElementById('addAppModal');
const addAppTip = document.getElementById('addAppTip');
let selectedAddAppName = '';

document.querySelectorAll('[data-add-app-modal="true"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    selectedAddAppName = '';
    addAppTip.textContent = '请选择一个应用';
    document.querySelectorAll('[data-add-app-name]').forEach(btn => btn.classList.remove('is-selected'));
    addAppModal?.classList.remove('hidden');
  });
});

document.getElementById('addAppCloseBtn')?.addEventListener('click', () => {
  addAppModal?.classList.add('hidden');
});

addAppModal?.addEventListener('click', (e) => {
  if (e.target === addAppModal) addAppModal.classList.add('hidden');
});

document.querySelectorAll('[data-add-app-name]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-add-app-name]').forEach(item => item.classList.remove('is-selected'));
    btn.classList.add('is-selected');
    selectedAddAppName = btn.dataset.addAppName;
    addAppTip.textContent = `已选择：${selectedAddAppName}`;
  });
});

document.getElementById('addAppConfirmBtn')?.addEventListener('click', () => {
  addAppTip.textContent = selectedAddAppName ? `已添加：${selectedAddAppName}` : '请先选择一个应用';
  if (selectedAddAppName) {
    setTimeout(() => addAppModal?.classList.add('hidden'), 450);
  }
});

// ========== 首页卡片拖拽排序 ==========
const dashboardStacks = Array.from(document.querySelectorAll('.home-main-stack, .home-side-stack'));
let draggedDashboardCard = null;
const dashboardLayoutStorageKey = 'aiSchoolDashboardLayout';

function getDashboardCardId(card) {
  return card.getAttribute('aria-labelledby') || '';
}

function saveDashboardLayout() {
  if (!dashboardStacks.length) return;
  const layout = {
    main: [...document.querySelectorAll('.home-main-stack > .dashboard-draggable-card')].map(getDashboardCardId),
    side: [...document.querySelectorAll('.home-side-stack > .dashboard-draggable-card')].map(getDashboardCardId)
  };
  try {
    localStorage.setItem(dashboardLayoutStorageKey, JSON.stringify(layout));
  } catch (error) {
    // 本地存储不可用时不影响拖拽排序。
  }
}

function restoreDashboardLayout() {
  const mainStack = document.querySelector('.home-main-stack');
  const sideStack = document.querySelector('.home-side-stack');
  if (!mainStack || !sideStack) return;
  let savedLayout = null;
  try {
    savedLayout = JSON.parse(localStorage.getItem(dashboardLayoutStorageKey) || 'null');
  } catch (error) {
    savedLayout = null;
  }
  if (!savedLayout) return;
  const allCards = [...document.querySelectorAll('.home-main-stack > .home-card, .home-side-stack > .home-card')];
  const cardsById = new Map(allCards.map(card => [getDashboardCardId(card), card]));
  ['main', 'side'].forEach(area => {
    const stack = area === 'main' ? mainStack : sideStack;
    (savedLayout[area] || []).forEach(id => {
      const card = cardsById.get(id);
      if (card) stack.appendChild(card);
    });
  });
}

function getDashboardDragAfterElement(container, y) {
  const draggableCards = [...container.querySelectorAll('.dashboard-draggable-card:not(.is-dragging)')];
  return draggableCards.reduce((closest, child) => {
    const box = child.getBoundingClientRect();
    const offset = y - box.top - box.height / 2;
    if (offset < 0 && offset > closest.offset) {
      return { offset, element: child };
    }
    return closest;
  }, { offset: Number.NEGATIVE_INFINITY, element: null }).element;
}

function clearDashboardDropState() {
  dashboardStacks.forEach(stack => stack.classList.remove('is-drag-over'));
  document.querySelectorAll('.dashboard-draggable-card').forEach(card => {
    card.classList.remove('is-drop-before', 'is-drop-after');
  });
}

function initDashboardDragSort() {
  if (!dashboardStacks.length) return;
  restoreDashboardLayout();
  const cards = document.querySelectorAll('.home-main-stack > .home-card, .home-side-stack > .home-card');
  cards.forEach(card => {
    card.classList.add('dashboard-draggable-card');
    card.setAttribute('draggable', 'true');
    card.querySelector('.home-card-header')?.setAttribute('title', '拖拽调整卡片位置');
    if (!card.querySelector('.dashboard-drag-chrome')) {
      const chrome = document.createElement('div');
      chrome.className = 'dashboard-drag-chrome';
      chrome.setAttribute('aria-hidden', 'true');
      chrome.innerHTML = `
        <span class="dashboard-drag-grip"><i></i><i></i><i></i><i></i><i></i><i></i></span>
        <span class="dashboard-drag-bar dashboard-drag-bar-top"></span>
        <span class="dashboard-drag-bar dashboard-drag-bar-left"></span>
        <span class="dashboard-drag-bar dashboard-drag-bar-right"></span>
        <span class="dashboard-drag-bar dashboard-drag-bar-bottom"></span>
        <span class="dashboard-drag-corner">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M8 8h8v8M16 8l-8 8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
      `;
      card.appendChild(chrome);
    }

    card.addEventListener('dragstart', (e) => {
      const interactive = e.target.closest('a, button, input, textarea, select, [role="button"], .app-icon-item, .todo-row, .agent-row, .feed-row');
      if (interactive) {
        e.preventDefault();
        return;
      }
      draggedDashboardCard = card;
      card.classList.add('is-dragging');
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', card.getAttribute('aria-labelledby') || 'dashboard-card');
    });

    card.addEventListener('dragend', () => {
      card.classList.remove('is-dragging');
      draggedDashboardCard = null;
      clearDashboardDropState();
    });
  });

  dashboardStacks.forEach(stack => {
    stack.addEventListener('dragover', (e) => {
      if (!draggedDashboardCard) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      clearDashboardDropState();
      stack.classList.add('is-drag-over');
      const afterElement = getDashboardDragAfterElement(stack, e.clientY);
      if (afterElement) {
        afterElement.classList.add('is-drop-before');
      } else {
        stack.querySelector('.dashboard-draggable-card:last-of-type')?.classList.add('is-drop-after');
      }
    });

    stack.addEventListener('drop', (e) => {
      if (!draggedDashboardCard) return;
      e.preventDefault();
      const afterElement = getDashboardDragAfterElement(stack, e.clientY);
      if (afterElement) {
        stack.insertBefore(draggedDashboardCard, afterElement);
      } else {
        stack.appendChild(draggedDashboardCard);
      }
      saveDashboardLayout();
      clearDashboardDropState();
    });

    stack.addEventListener('dragleave', (e) => {
      if (!stack.contains(e.relatedTarget)) stack.classList.remove('is-drag-over');
    });
  });
}

initDashboardDragSort();

document.getElementById('iframeRefreshBtn')?.addEventListener('click', () => {
  const iframe = document.getElementById('platformIframe');
  if (currentApp?.preview === 'workshop') {
    toggleIframePreview('workshop');
    updateIframeFallback(false);
    return;
  }
  if (iframe && iframeUrl) {
    updateIframeFallback(false);
    iframe.src = iframeUrl;
    if (iframeFallbackTimer) clearTimeout(iframeFallbackTimer);
    iframeFallbackTimer = setTimeout(() => updateIframeFallback(true), 4500);
  }
});

document.getElementById('iframeOpenBtn')?.addEventListener('click', openCurrentIframeInNewWindow);
document.getElementById('iframeFallbackOpenBtn')?.addEventListener('click', openCurrentIframeInNewWindow);
document.getElementById('placeholderHomeBtn')?.addEventListener('click', () => openApp('home'));
document.getElementById('placeholderAppsBtn')?.addEventListener('click', openAppCenter);
document.getElementById('platformIframe')?.addEventListener('load', () => {
  if (iframeFallbackTimer) clearTimeout(iframeFallbackTimer);
});

// ========== AI 对话框「更多」弹出菜单 ==========
const moreBtn = document.getElementById('moreBtn');
const morePopup = document.getElementById('morePopup');
if (moreBtn && morePopup) {
  moreBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    morePopup.classList.toggle('hidden');
    moreBtn.setAttribute('aria-expanded', String(!morePopup.classList.contains('hidden')));
  });
  morePopup.addEventListener('click', (e) => e.stopPropagation());
  document.addEventListener('click', () => {
    morePopup.classList.add('hidden');
    moreBtn.setAttribute('aria-expanded', 'false');
  });

  morePopup.querySelectorAll('.more-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      morePopup.classList.add('hidden');
      moreBtn.setAttribute('aria-expanded', 'false');
      // 占位交互：后续可对接具体功能
    });
  });
}

// ========== 全局搜索弹窗 ==========
const globalSearchInput = document.getElementById('globalSearch');
const globalSearchModal = document.getElementById('globalSearchModal');
const globalSearchModalInput = document.getElementById('globalSearchModalInput');
const globalSearchCloseBtn = document.getElementById('globalSearchCloseBtn');
const globalSearchTabs = document.querySelectorAll('.global-search-tab');
const globalSearchResultsSection = document.getElementById('globalSearchResultsSection');
const globalSearchResults = document.getElementById('globalSearchResults');
const globalSearchResultsFooter = document.getElementById('globalSearchResultsFooter');
const globalSearchResultsSummary = document.getElementById('globalSearchResultsSummary');
const globalSearchViewAllBtn = document.getElementById('globalSearchViewAllBtn');
const globalSearchHistorySection = document.getElementById('globalSearchHistorySection');
const globalSearchEmpty = document.getElementById('globalSearchEmpty');

const GLOBAL_SEARCH_TAB_LABELS = {
  all: '全部',
  apps: '应用',
  resources: '资源',
  agents: '智能体',
};

/** 「全部」Tab 下每组最多展示条数 */
const GLOBAL_SEARCH_PREVIEW_ALL_GROUP = 5;
/** 单分类 Tab 下最多展示条数 */
const GLOBAL_SEARCH_PREVIEW_SINGLE_TAB = 15;

const GLOBAL_SEARCH_RESOURCES = [
  { id: 'res-1', title: '《春》优秀教案资料集锦', subtitle: '课件 · ↓ 1.2万', typeLabel: '课件', keywords: ['春', '教案', '语文', '课件'] },
  { id: 'res-2', title: '小学数学趣味课件模板', subtitle: 'PPT · ↓ 8564', typeLabel: 'PPT', keywords: ['数学', '课件', 'PPT', '趣味'] },
  { id: 'res-3', title: '初中英语语法讲解视频', subtitle: '视频 · ↓ 2.3万', typeLabel: '视频', keywords: ['英语', '语法', '视频', '初中'] },
  { id: 'res-4', title: '三年级数学课件', subtitle: '课件 · ↓ 5621', typeLabel: '课件', keywords: ['三年级', '数学', '课件'] },
  { id: 'res-5', title: '分数加减法动画', subtitle: '动画 · ↓ 3890', typeLabel: '动画', keywords: ['分数', '加减法', '动画', '数学'] },
  { id: 'res-6', title: '古诗词朗诵音频合集', subtitle: '音频 · ↓ 2108', typeLabel: '音频', keywords: ['古诗', '朗诵', '音频', '语文'] },
  { id: 'res-7', title: '四年级语文阅读理解课件', subtitle: '课件 · ↓ 4320', typeLabel: '课件', keywords: ['四年级', '语文', '阅读', '课件'] },
  { id: 'res-8', title: '五年级数学单元复习 PPT', subtitle: 'PPT · ↓ 3988', typeLabel: 'PPT', keywords: ['五年级', '数学', '复习', 'PPT', '课件'] },
  { id: 'res-9', title: '六年级英语听力训练包', subtitle: '音频 · ↓ 2876', typeLabel: '音频', keywords: ['六年级', '英语', '听力', '音频'] },
  { id: 'res-10', title: '小学科学实验微课视频', subtitle: '视频 · ↓ 6540', typeLabel: '视频', keywords: ['科学', '实验', '微课', '视频', '课件'] },
  { id: 'res-11', title: '二年级识字动画课件', subtitle: '动画 · ↓ 3210', typeLabel: '动画', keywords: ['二年级', '识字', '动画', '语文', '课件'] },
  { id: 'res-12', title: '初中物理力学专题教案', subtitle: '教案 · ↓ 1890', typeLabel: '教案', keywords: ['物理', '力学', '教案', '初中'] },
  { id: 'res-13', title: '高中化学方程式课件集', subtitle: '课件 · ↓ 5120', typeLabel: '课件', keywords: ['化学', '方程式', '高中', '课件'] },
  { id: 'res-14', title: '历史朝代时间轴 PPT', subtitle: 'PPT · ↓ 2765', typeLabel: 'PPT', keywords: ['历史', '时间轴', 'PPT', '课件'] },
  { id: 'res-15', title: '地理气候分布互动课件', subtitle: '课件 · ↓ 4455', typeLabel: '课件', keywords: ['地理', '气候', '互动', '课件'] },
  { id: 'res-16', title: '音乐节奏训练音频素材', subtitle: '音频 · ↓ 980', typeLabel: '音频', keywords: ['音乐', '节奏', '音频'] },
  { id: 'res-17', title: '美术色彩基础教学视频', subtitle: '视频 · ↓ 1560', typeLabel: '视频', keywords: ['美术', '色彩', '视频', '课件'] },
  { id: 'res-18', title: '体育篮球基础动作教案', subtitle: '教案 · ↓ 720', typeLabel: '教案', keywords: ['体育', '篮球', '教案'] },
  { id: 'res-19', title: '信息技术 Scratch 入门课件', subtitle: '课件 · ↓ 3340', typeLabel: '课件', keywords: ['信息技术', 'Scratch', '编程', '课件'] },
  { id: 'res-20', title: '道德与法治主题班会 PPT', subtitle: 'PPT · ↓ 2100', typeLabel: 'PPT', keywords: ['道德', '法治', '班会', 'PPT'] },
  { id: 'res-21', title: '三年级下册数学同步课件', subtitle: '课件 · ↓ 6780', typeLabel: '课件', keywords: ['三年级', '数学', '同步', '课件'] },
  { id: 'res-22', title: '四年级数学应用题专项', subtitle: '课件 · ↓ 4020', typeLabel: '课件', keywords: ['四年级', '数学', '应用题', '课件'] },
  { id: 'res-23', title: '初中语文古诗词鉴赏', subtitle: '视频 · ↓ 8900', typeLabel: '视频', keywords: ['初中', '语文', '古诗', '鉴赏', '视频'] },
  { id: 'res-24', title: '小学英语单词卡片 PPT', subtitle: 'PPT · ↓ 5230', typeLabel: 'PPT', keywords: ['小学', '英语', '单词', 'PPT', '课件'] },
  { id: 'res-25', title: '跨学科项目式学习资源包', subtitle: '资源包 · ↓ 1120', typeLabel: '资源', keywords: ['跨学科', '项目式', '资源', '课件'] },
];

const GLOBAL_SEARCH_AGENTS = [
  { id: 'agent-1', title: '成绩分析', subtitle: '分析班级成绩并生成建议', appKey: 'data.resource', keywords: ['成绩', '分析', '班级'] },
  { id: 'agent-2', title: '语文作文批改', subtitle: '文本 / OCR 作文批改', appKey: 'homework.essay', keywords: ['作文', '批改', '语文'] },
  { id: 'agent-3', title: '教学设计_培训专用', subtitle: '生成完整教学设计', appKey: 'prepare.personal', keywords: ['教学设计', '培训', '备课'] },
  { id: 'agent-4', title: '数学分层练习', subtitle: '按学情生成分层作业', appKey: 'agent.assistant', keywords: ['数学', '分层', '练习', '作业'] },
  { id: 'agent-5', title: '教学智能体', subtitle: '辅助日常教学问答与备课', appKey: 'agent.assistant', keywords: ['教学', '智能体', '问答'] },
  { id: 'agent-6', title: 'AI创作空间', subtitle: '创建专属教学智能体', appKey: 'agent.studio', keywords: ['创作', '智能体', '自定义'] },
];

function getMenuGroupTitle(parentKey) {
  if (!parentKey) return '平台功能';
  return MENU_GROUPS.find(group => group.key === parentKey)?.title || '平台功能';
}

function buildGlobalSearchAppIndex() {
  return Object.entries(APP_ROUTES)
    .filter(([key]) => !key.startsWith('top.'))
    .map(([key, route]) => ({
      id: key,
      category: 'apps',
      title: route.title,
      subtitle: getMenuGroupTitle(route.parent),
      appKey: key,
      short: route.short || route.title.slice(0, 1),
      color: route.color || 'from-red-400 to-red-600',
      keywords: [route.title, route.legacyLabel, getMenuGroupTitle(route.parent)].filter(Boolean),
    }));
}

const GLOBAL_SEARCH_INDEX = [
  ...buildGlobalSearchAppIndex(),
  ...GLOBAL_SEARCH_RESOURCES.map(item => ({ ...item, category: 'resources', appKey: 'resource.square' })),
  ...GLOBAL_SEARCH_AGENTS.map(item => ({ ...item, category: 'agents' })),
];

function normalizeSearchText(text) {
  return (text || '').trim().toLowerCase();
}

function itemMatchesQuery(item, query) {
  const fields = [item.title, item.subtitle, ...(item.keywords || [])];
  return fields.some(field => normalizeSearchText(field).includes(query));
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function highlightSearchText(text, query) {
  const safeText = escapeHtml(text);
  if (!query) return safeText;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'ig');
  return safeText.replace(regex, '<mark>$1</mark>');
}

function getActiveGlobalSearchTab() {
  return document.querySelector('.global-search-tab.active')?.dataset.tab || 'all';
}

function filterGlobalSearchResults(query, tabType = 'all') {
  if (!query) return [];
  return GLOBAL_SEARCH_INDEX.filter(item => {
    if (tabType !== 'all' && item.category !== tabType) return false;
    return itemMatchesQuery(item, query);
  });
}

function countGlobalSearchByCategory(query) {
  const counts = { all: 0, apps: 0, resources: 0, agents: 0 };
  if (!query) return counts;
  GLOBAL_SEARCH_INDEX.forEach(item => {
    if (!itemMatchesQuery(item, query)) return;
    counts[item.category] += 1;
    counts.all += 1;
  });
  return counts;
}

function updateGlobalSearchTabLabels(query) {
  const counts = countGlobalSearchByCategory(query);
  globalSearchTabs.forEach(tab => {
    const key = tab.dataset.tab || 'all';
    const base = GLOBAL_SEARCH_TAB_LABELS[key] || key;
    const n = counts[key];
    tab.textContent = query && n > 0 ? `${base}(${n})` : base;
  });
}

function getGlobalSearchPreviewData(query, tabType) {
  const all = filterGlobalSearchResults(query, tabType);
  if (tabType === 'all') {
    const categories = ['apps', 'resources', 'agents'];
    const groups = categories.map(category => {
      const catItems = all.filter(item => item.category === category);
      return {
        category,
        total: catItems.length,
        items: catItems.slice(0, GLOBAL_SEARCH_PREVIEW_ALL_GROUP),
      };
    }).filter(group => group.items.length > 0);
    const displayed = groups.reduce((sum, group) => sum + group.items.length, 0);
    return { total: all.length, displayed, groups, items: [] };
  }
  const items = all.slice(0, GLOBAL_SEARCH_PREVIEW_SINGLE_TAB);
  return { total: all.length, displayed: items.length, groups: null, items };
}

function resolveGlobalSearchViewAllTarget(tabType, query) {
  if (tabType !== 'all') return tabType;
  const counts = countGlobalSearchByCategory(query);
  if (counts.resources >= counts.apps && counts.resources >= counts.agents) return 'resources';
  if (counts.apps >= counts.agents) return 'apps';
  return 'agents';
}

function openGlobalSearchViewAll(tabType, rawQuery) {
  const query = (rawQuery || '').trim();
  const normalized = normalizeSearchText(query);
  const target = resolveGlobalSearchViewAllTarget(tabType, normalized);
  closeGlobalSearchModal();

  if (target === 'resources') {
    openApp('resource.square');
    requestAnimationFrame(() => {
      if (typeof window.openResourceSquareSearch === 'function') {
        window.openResourceSquareSearch(query);
      }
    });
    return;
  }
  if (target === 'apps') {
    openAppCenter();
    return;
  }
  if (target === 'agents') {
    openApp('agent.market');
  }
}

function renderGlobalSearchResultIcon(item) {
  if (item.category === 'apps') {
    return `<span class="global-search-result-icon bg-gradient-to-br ${item.color}">${escapeHtml(item.short)}</span>`;
  }
  if (item.category === 'resources') {
    return `<span class="global-search-result-icon is-resource">${escapeHtml(item.typeLabel || '资')}</span>`;
  }
  return `<span class="global-search-result-icon is-agent">${escapeHtml(item.title.slice(0, 1))}</span>`;
}

function renderGlobalSearchResultItem(item, query) {
  return `
    <button type="button" class="global-search-result-item" data-search-id="${escapeHtml(item.id)}" data-search-category="${item.category}" data-app-key="${escapeHtml(item.appKey || '')}">
      ${renderGlobalSearchResultIcon(item)}
      <span class="global-search-result-main">
        <span class="global-search-result-title">${highlightSearchText(item.title, query)}</span>
        <span class="global-search-result-subtitle">${escapeHtml(item.subtitle || '')}</span>
      </span>
      <span class="global-search-result-tag">${GLOBAL_SEARCH_TAB_LABELS[item.category] || '结果'}</span>
    </button>
  `;
}

function bindGlobalSearchResultClicks() {
  globalSearchResults?.querySelectorAll('.global-search-result-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const appKey = btn.dataset.appKey;
      if (appKey) openApp(appKey);
      closeGlobalSearchModal();
    });
  });
}

function renderGlobalSearchResults(previewData, query) {
  if (!globalSearchResults) return;

  if (previewData.groups?.length) {
    globalSearchResults.innerHTML = previewData.groups.map(group => `
      <div class="global-search-group">
        <div class="global-search-group-title">${GLOBAL_SEARCH_TAB_LABELS[group.category]}（${group.total}）</div>
        ${group.items.map(item => renderGlobalSearchResultItem(item, query)).join('')}
      </div>
    `).join('');
  } else {
    globalSearchResults.innerHTML = previewData.items.map(item => renderGlobalSearchResultItem(item, query)).join('');
  }

  bindGlobalSearchResultClicks();

  const hasMore = previewData.total > previewData.displayed;
  if (globalSearchResultsFooter) {
    globalSearchResultsFooter.classList.toggle('hidden', !hasMore);
  }
  if (hasMore && globalSearchResultsSummary) {
    globalSearchResultsSummary.textContent = `共找到 ${previewData.total} 条，当前展示 ${previewData.displayed} 条`;
  }
}

function updateGlobalSearchView() {
  const query = normalizeSearchText(globalSearchModalInput?.value);
  const tabType = getActiveGlobalSearchTab();

  updateGlobalSearchTabLabels(query);

  if (!query) {
    globalSearchResultsSection?.classList.add('hidden');
    globalSearchEmpty?.classList.add('hidden');
    globalSearchHistorySection?.classList.remove('hidden');
    globalSearchResultsFooter?.classList.add('hidden');
    if (globalSearchResults) globalSearchResults.innerHTML = '';
    return;
  }

  const previewData = getGlobalSearchPreviewData(query, tabType);
  globalSearchHistorySection?.classList.add('hidden');

  if (previewData.total > 0) {
    globalSearchResultsSection?.classList.remove('hidden');
    globalSearchEmpty?.classList.add('hidden');
    renderGlobalSearchResults(previewData, query);
    return;
  }

  globalSearchResultsSection?.classList.add('hidden');
  globalSearchEmpty?.classList.remove('hidden');
  globalSearchResultsFooter?.classList.add('hidden');
  if (globalSearchResults) globalSearchResults.innerHTML = '';
}

function openGlobalSearchModal(initialQuery = '') {
  globalSearchModal?.classList.remove('hidden');
  if (globalSearchModalInput) {
    globalSearchModalInput.value = initialQuery;
    updateGlobalSearchView();
  }
  setTimeout(() => globalSearchModalInput?.focus(), 100);
}

function closeGlobalSearchModal() {
  globalSearchModal?.classList.add('hidden');
  if (globalSearchModalInput) globalSearchModalInput.value = '';
  updateGlobalSearchView();
}

// 点击顶部搜索框打开弹窗
globalSearchInput?.addEventListener('click', (e) => {
  e.preventDefault();
  openGlobalSearchModal(globalSearchInput.value.trim());
});

globalSearchInput?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    openGlobalSearchModal(globalSearchInput.value.trim());
  }
});

// 弹窗内实时搜索
globalSearchModalInput?.addEventListener('input', updateGlobalSearchView);

// 关闭弹窗
globalSearchCloseBtn?.addEventListener('click', closeGlobalSearchModal);

// 点击背景关闭
globalSearchModal?.addEventListener('click', (e) => {
  if (e.target === globalSearchModal) closeGlobalSearchModal();
});

// ESC 键关闭
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !globalSearchModal?.classList.contains('hidden')) {
    closeGlobalSearchModal();
  }
});

// Tab 切换
globalSearchTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    globalSearchTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    updateGlobalSearchView();
  });
});

globalSearchViewAllBtn?.addEventListener('click', () => {
  const rawQuery = globalSearchModalInput?.value?.trim() || '';
  openGlobalSearchViewAll(getActiveGlobalSearchTab(), rawQuery);
});

// 搜索历史项点击
document.querySelectorAll('.global-search-history-item').forEach(item => {
  item.addEventListener('click', (e) => {
    if (e.target.closest('svg:last-child')) {
      e.stopPropagation();
      item.remove();
      return;
    }
    const text = item.querySelector('span')?.textContent?.trim();
    if (text && globalSearchModalInput) {
      globalSearchModalInput.value = text;
      globalSearchModalInput.focus();
      updateGlobalSearchView();
    }
  });
});

// ========== AI互动课堂页面 ==========
const IC_PERFORMANCE_DATA = {
  preview: [
    { name: '初一3班', value1: 86.5, value2: 78.2 },
    { name: '初一5班', value1: 72.0, value2: 68.4 },
    { name: '初二2班', value1: 64.8, value2: 61.3 },
    { name: '初二4班', value1: 58.2, value2: 55.0 },
    { name: '初三1班', value1: 91.4, value2: 88.6 },
    { name: '初三3班', value1: 79.6, value2: 74.1 },
  ],
  class: [
    { name: '初一3班', value1: 92.3, value2: 85.7 },
    { name: '初一5班', value1: 81.5, value2: 76.2 },
    { name: '初二2班', value1: 70.4, value2: 66.8 },
    { name: '初二4班', value1: 63.9, value2: 60.5 },
    { name: '初三1班', value1: 94.1, value2: 90.2 },
  ],
  after: [
    { name: '初一3班', value1: 88.0, value2: 80.5 },
    { name: '初一5班', value1: 75.6, value2: 71.2 },
    { name: '初二2班', value1: 68.3, value2: 64.0 },
    { name: '初三1班', value1: 89.7, value2: 86.3 },
    { name: '初三3班', value1: 77.8, value2: 73.5 },
    { name: '初三5班', value1: 82.4, value2: 79.1 },
  ],
};

function renderInteractiveClassroomChart(containerId, rows) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = rows.map((row, index) => `
    <div class="ic-chart-row${index >= 5 ? ' is-hidden' : ''}" data-chart-row>
      <div class="ic-chart-row-name">${row.name}</div>
      <div class="ic-chart-bars">
        <div class="ic-chart-bar-line">
          <div class="ic-chart-bar-track"><div class="ic-chart-bar-fill blue" style="width:${Math.min(row.value1, 100)}%"></div></div>
          <span class="ic-chart-bar-value">${row.value1.toFixed(1)}%</span>
        </div>
        <div class="ic-chart-bar-line">
          <div class="ic-chart-bar-track"><div class="ic-chart-bar-fill green" style="width:${Math.min(row.value2, 100)}%"></div></div>
          <span class="ic-chart-bar-value">${row.value2.toFixed(1)}%</span>
        </div>
      </div>
    </div>
  `).join('');
}

function initOriginalPageCompareFloat({ panelId, revealId, hideBtnId, linkId, url, storageKey }) {
  const panel = document.getElementById(panelId);
  const reveal = document.getElementById(revealId);
  const link = document.getElementById(linkId);
  if (link && url) link.href = url;

  const setVisible = (visible) => {
    panel?.classList.toggle('is-hidden', !visible);
    reveal?.classList.toggle('hidden', visible);
    try {
      localStorage.setItem(storageKey, visible ? '0' : '1');
    } catch (error) {
      // 本地存储不可用时忽略。
    }
  };

  let hidden = false;
  try {
    hidden = localStorage.getItem(storageKey) === '1';
  } catch (error) {
    hidden = false;
  }
  setVisible(!hidden);

  document.getElementById(hideBtnId)?.addEventListener('click', () => setVisible(false));
  document.getElementById(revealId)?.addEventListener('click', () => setVisible(true));
}

function initInteractiveClassroomCompareFloat() {
  initOriginalPageCompareFloat({
    panelId: 'icCompareFloat',
    revealId: 'icCompareRevealBtn',
    hideBtnId: 'icCompareHideBtn',
    linkId: 'icCompareLink',
    url: APP_ROUTES['teaching.classroom']?.url,
    storageKey: 'icCompareFloatHidden',
  });
}

function initInteractiveClassroomPage() {
  initInteractiveClassroomCompareFloat();
  renderInteractiveClassroomChart('icChartPreview', IC_PERFORMANCE_DATA.preview);
  renderInteractiveClassroomChart('icChartClass', IC_PERFORMANCE_DATA.class);
  renderInteractiveClassroomChart('icChartAfter', IC_PERFORMANCE_DATA.after);

  document.querySelectorAll('[data-chart-more]').forEach(btn => {
    btn.addEventListener('click', () => {
      const chart = document.getElementById(btn.dataset.chartMore);
      if (!chart) return;
      const rows = chart.querySelectorAll('.ic-chart-row');
      const isExpanded = btn.classList.contains('is-expanded');
      rows.forEach((row, index) => {
        if (index >= 5) row.classList.toggle('is-hidden', isExpanded);
      });
      btn.classList.toggle('is-expanded', !isExpanded);
      btn.textContent = isExpanded ? '展开更多' : '收起';
    });
  });

  const filterIds = ['icFilterSemester', 'icFilterSubject', 'icFilterGrade', 'icFilterClass'];
  filterIds.forEach(id => {
    document.getElementById(id)?.addEventListener('change', applyInteractiveClassroomFilters);
  });

  document.querySelectorAll('.ic-action-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.icAction;
      const card = btn.closest('.ic-class-card');
      const className = card?.querySelector('.ic-class-name')?.textContent?.trim() || '班级';
      if (action === 'monitor') {
        window.open('https://ai-edu.huayuntiantu.com/AIInteractiveClassroom', '_blank', 'noopener,noreferrer');
        return;
      }
      window.open('https://ai-edu.huayuntiantu.com/AIInteractiveClassroom/courseDetails', '_blank', 'noopener,noreferrer');
    });
  });
}

function applyInteractiveClassroomFilters() {
  const grade = document.getElementById('icFilterGrade')?.value || 'all';
  const classId = document.getElementById('icFilterClass')?.value || 'all';
  const cards = document.querySelectorAll('#icClassGrid .ic-class-card');
  let visibleCount = 0;

  cards.forEach(card => {
    const name = card.querySelector('.ic-class-name')?.textContent || '';
    let visible = true;
    if (grade === '7' && !name.includes('初一')) visible = false;
    if (grade === '8' && !name.includes('初二')) visible = false;
    if (grade === '9' && !name.includes('初三')) visible = false;
    if (classId === '3' && !name.includes('3班')) visible = false;
    if (classId === '5' && !name.includes('5班')) visible = false;
    if (classId === '2' && !name.includes('2班')) visible = false;
    card.classList.toggle('is-hidden', !visible);
    if (visible) visibleCount += 1;
  });

  const statEl = document.getElementById('icStatMyClasses');
  if (statEl) statEl.textContent = String(visibleCount || cards.length);
}

initInteractiveClassroomPage();

// ========== 启动：支持本地 file:// 直接打开 HTML ==========
function bootstrapDefaultPage() {
  const params = new URLSearchParams(window.location.search);
  const presetKey = window.__BOOT_APP_KEY__;
  const queryKey = params.get('app');
  const hashKey = window.location.hash.replace(/^#\/?/, '').trim();
  const appKey = presetKey || queryKey || hashKey;

  if (appKey && findAppByKey(appKey)) {
    openApp(appKey);
    return;
  }

  // 双击 HTML（file://）时默认进入 AI 课程空间，无需本地服务器
  if (window.location.protocol === 'file:') {
    openApp('teaching.space');
    return;
  }

  showPageSection('page-home');
}

bootstrapDefaultPage();

// ========== 初始化：默认首页 ==========
console.log('AI未来学校平台 - 首页原型已加载');
