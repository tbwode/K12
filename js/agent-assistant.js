/**
 * 教师 AI 助手 — 对齐 https://ai-edu.huayuntiantu.com/app/list
 */
(function () {
  const ONLINE_LIST_URL = 'https://ai-edu.huayuntiantu.com/app/list';

  const CATEGORIES = [
    { id: 'mine', label: '我的应用' },
    { id: 'teach', label: 'AI教学' },
    { id: 'exclusive', label: '专属' },
    { id: 'llm', label: '大模型' },
    { id: 'admin', label: 'AI行政' },
    { id: 'learn', label: 'AI学习' },
    { id: 'other', label: '其他' },
    { id: 'eval', label: 'AI评价' },
  ];

  const CATEGORY_LABEL = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label]));

  /** @type {Array<{id:string,title:string,desc:string,category:string,short:string,gradient:string,frequent?:boolean,mine?:boolean,appKey?:string}>} */
  const TEACHER_AGENTS = [
    { id: 'math', title: '数学助手', desc: '数学讲解、题目分析、练习生成', category: 'teach', short: '数', gradient: 'linear-gradient(135deg,#f2796b,#c0271b)', frequent: true, mine: true },
    { id: 'text2img', title: '文生图', desc: '根据文字描述生成教学配图', category: 'llm', short: '图', gradient: 'linear-gradient(135deg,#f2796b,#c0271b)', frequent: true, mine: true },
    { id: 'lesson-design', title: '教学设计_培训专用', desc: '生成完整教学设计方案', category: 'teach', short: '设', gradient: 'linear-gradient(135deg,#f2796b,#e63323)', frequent: true, mine: true, appKey: 'prepare.personal' },
    { id: 'score', title: '成绩分析', desc: '成绩分级、分析与教学建议', category: 'eval', short: '成', gradient: 'linear-gradient(135deg,#f2796b,#9e1f15)', frequent: true, mine: true, appKey: 'data.resource' },
    { id: 'reading-design', title: '整本书阅读教学设计', desc: '整本书阅读教学方案一键生成', category: 'teach', short: '阅', gradient: 'linear-gradient(135deg,#f2796b,#c0271b)', mine: true },
    { id: 'roleplay', title: '角色扮演', desc: '历史人物、名人情景对话', category: 'learn', short: '角', gradient: 'linear-gradient(135deg,#f2796b,#c0271b)', mine: true },
    { id: 'essay', title: '语文作文批改', desc: '文本 / OCR 作文智能批改', category: 'eval', short: '文', gradient: 'linear-gradient(135deg,#f2796b,#c0271b)', frequent: true, mine: true, appKey: 'homework.essay' },
    { id: 'physics-q', title: '高中物理出题', desc: '按知识点与难度生成物理试题', category: 'teach', short: '物', gradient: 'linear-gradient(135deg,#f2796b,#c0271b)' },
    { id: 'math-q', title: '高中数学命题', desc: '高中数学试卷与单题命题辅助', category: 'teach', short: '题', gradient: 'linear-gradient(135deg,#f2796b,#e63323)' },
    { id: 'layered', title: '数学分层练习', desc: '按学情生成分层作业与练习', category: 'teach', short: '层', gradient: 'linear-gradient(135deg,#f2796b,#c0271b)', appKey: 'agent.assistant' },
    { id: 'classroom', title: 'AI互动课堂', desc: '课堂互动、即时反馈与学情采集', category: 'teach', short: '课', gradient: 'linear-gradient(135deg,#f2796b,#c0271b)', appKey: 'teaching.classroom' },
    { id: 'homework', title: '作业管理', desc: '布置、批改与学情分析一体化', category: 'admin', short: '作', gradient: 'linear-gradient(135deg,#e63323,#c0271b)', appKey: 'homework.manage' },
    { id: 'resource', title: '资源广场', desc: '检索、下载与分享优质教学资源', category: 'other', short: '资', gradient: 'linear-gradient(135deg,#e63323,#9e1f15)', appKey: 'resource.square' },
    { id: 'listen', title: 'AI听评课', desc: '课堂观察记录与评课报告生成', category: 'eval', short: '听', gradient: 'linear-gradient(135deg,#f2796b,#c0271b)', appKey: 'teacher.observe' },
    { id: 'training', title: 'AI教师研训', desc: '研修活动、笔记与反思辅助', category: 'learn', short: '训', gradient: 'linear-gradient(135deg,#e63323,#c0271b)', appKey: 'teacher.training' },
    { id: 'schedule', title: 'AI排课', desc: '智能排课与课表冲突检测', category: 'admin', short: '排', gradient: 'linear-gradient(135deg,#f2796b,#c0271b)', appKey: 'admin.schedule' },
    { id: 'knowledge', title: '学校知识库', desc: '校本知识检索与智能问答引用', category: 'exclusive', short: '库', gradient: 'linear-gradient(135deg,#f2796b,#c0271b)' },
    { id: 'general-ai', title: '通用工作台', desc: '多模态对话与日常办公辅助', category: 'llm', short: '通', gradient: 'linear-gradient(135deg,#c0271b,#9e1f15)' },
  ];

  let activeCategory = 'mine';
  let searchQuery = '';

  const els = {
    frequent: null,
    filters: null,
    grid: null,
    empty: null,
    search: null,
  };

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function highlight(text, query) {
    const safe = escapeHtml(text);
    if (!query) return safe;
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'ig');
    return safe.replace(regex, '<mark>$1</mark>');
  }

  function normalizeQuery(q) {
    return (q || '').trim().toLowerCase();
  }

  function matchesSearch(agent, query) {
    if (!query) return true;
    return [agent.title, agent.desc, CATEGORY_LABEL[agent.category]]
      .some((field) => normalizeQuery(field).includes(query));
  }

  function matchesCategory(agent, categoryId) {
    if (categoryId === 'mine') return Boolean(agent.mine);
    return agent.category === categoryId;
  }

  function getFilteredAgents() {
    const q = normalizeQuery(searchQuery);
    return TEACHER_AGENTS.filter(
      (agent) => matchesCategory(agent, activeCategory) && matchesSearch(agent, q),
    );
  }

  function openAgent(agent) {
    if (agent.appKey && typeof window.openApp === 'function') {
      window.openApp(agent.appKey);
      return;
    }
    window.open(ONLINE_LIST_URL, '_blank', 'noopener,noreferrer');
  }

  function renderFrequent() {
    if (!els.frequent) return;
    const items = TEACHER_AGENTS.filter((a) => a.frequent);
    els.frequent.innerHTML = items
      .map(
        (agent) => `
      <button type="button" class="aa-frequent-card" data-agent-id="${escapeHtml(agent.id)}">
        <span class="aa-frequent-icon" style="background:${agent.gradient}">${escapeHtml(agent.short)}</span>
        <span class="aa-frequent-name">${escapeHtml(agent.title)}</span>
      </button>`,
      )
      .join('');

    els.frequent.querySelectorAll('.aa-frequent-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const agent = TEACHER_AGENTS.find((a) => a.id === btn.dataset.agentId);
        if (agent) openAgent(agent);
      });
    });
  }

  function renderFilters() {
    if (!els.filters) return;
    els.filters.innerHTML = CATEGORIES.map(
      (cat) => `
      <button type="button" class="aa-filter${cat.id === activeCategory ? ' active' : ''}" data-aa-category="${cat.id}">
        ${escapeHtml(cat.label)}
      </button>`,
    ).join('');

    els.filters.querySelectorAll('.aa-filter').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.aaCategory || 'mine';
        renderFilters();
        renderGrid();
      });
    });
  }

  function renderGrid() {
    if (!els.grid || !els.empty) return;
    const q = normalizeQuery(searchQuery);
    const list = getFilteredAgents();

    els.grid.innerHTML = list
      .map(
        (agent) => `
      <button type="button" class="aa-card" data-agent-id="${escapeHtml(agent.id)}">
        <div class="aa-card-head">
          <span class="aa-card-icon" style="background:${agent.gradient}">${escapeHtml(agent.short)}</span>
          <div class="aa-card-meta">
            <div class="aa-card-title">${highlight(agent.title, q)}</div>
            <span class="aa-card-tag">${escapeHtml(CATEGORY_LABEL[agent.category] || '')}</span>
          </div>
        </div>
        <p class="aa-card-desc">${highlight(agent.desc, q)}</p>
      </button>`,
      )
      .join('');

    els.empty.classList.toggle('hidden', list.length > 0);
    els.grid.classList.toggle('hidden', list.length === 0);

    els.grid.querySelectorAll('.aa-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const agent = TEACHER_AGENTS.find((a) => a.id === btn.dataset.agentId);
        if (agent) openAgent(agent);
      });
    });
  }

  function bindEvents() {
    els.search?.addEventListener('input', () => {
      searchQuery = els.search.value;
      renderGrid();
    });

    document.getElementById('aaAddFrequentBtn')?.addEventListener('click', () => {
      if (typeof window.openApp === 'function') {
        window.openApp('agent.market');
      }
    });
  }

  function cacheElements() {
    els.frequent = document.getElementById('aaFrequentTrack');
    els.filters = document.getElementById('aaCategoryFilters');
    els.grid = document.getElementById('aaAgentGrid');
    els.empty = document.getElementById('aaEmpty');
    els.search = document.getElementById('aaSearchInput');
  }

  function initAgentAssistantPage() {
    cacheElements();
    if (!els.grid) return;
    activeCategory = 'mine';
    searchQuery = '';
    if (els.search) els.search.value = '';
    renderFrequent();
    renderFilters();
    renderGrid();
    bindEvents();
  }

  window.initAgentAssistantPage = initAgentAssistantPage;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      if (document.getElementById('agent-teacher')) initAgentAssistantPage();
    });
  } else if (document.getElementById('agent-teacher')) {
    initAgentAssistantPage();
  }
})();
