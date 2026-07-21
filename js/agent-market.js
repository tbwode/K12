/**
 * AI 应用广场（零代码空间）— 对齐 https://ai-edu.huayuntiantu.com/aiPlatform
 */
(function () {
  const ONLINE_PLATFORM_URL = 'https://ai-edu.huayuntiantu.com/aiPlatform';
  const URL_CREATE_SIMPLE = 'https://ai-edu.huayuntiantu.com/zeroCode?tab=simple';
  const URL_CREATE_ADVANCED = 'https://ai-edu.huayuntiantu.com/zeroCode?tab=create';

  /** @type {Array<{id:string,title:string,type:string,status:'published'|'draft',updatedAt:string,short:string,gradient:string}>} */
  const MY_APPS = [
    {
      id: 'app-essay',
      title: '作文智能点评助手',
      type: '简易应用',
      status: 'published',
      updatedAt: '2026-05-22',
      short: '作',
      gradient: 'linear-gradient(135deg,#f2796b,#c0271b)',
    },
    {
      id: 'app-layered',
      title: '数学分层练习生成',
      type: '高阶应用',
      status: 'published',
      updatedAt: '2026-05-18',
      short: '数',
      gradient: 'linear-gradient(135deg,#f2796b,#c0271b)',
    },
    {
      id: 'app-parent',
      title: '家长会发言稿生成',
      type: '简易应用',
      status: 'draft',
      updatedAt: '2026-05-15',
      short: '家',
      gradient: 'linear-gradient(135deg,#f2796b,#e63323)',
    },
    {
      id: 'app-read',
      title: '整本书阅读导学',
      type: '高阶应用',
      status: 'published',
      updatedAt: '2026-05-10',
      short: '阅',
      gradient: 'linear-gradient(135deg,#f2796b,#c0271b)',
    },
  ];

  /** @type {Array<{id:string,title:string,docCount:number,updatedAt:string}>} */
  const KNOWLEDGE_BASES = [
    { id: 'kb-cn3', title: '小学语文三年级备课库', docCount: 128, updatedAt: '2026-05-20' },
    { id: 'kb-math', title: '初中数学知识点库', docCount: 86, updatedAt: '2026-05-16' },
    { id: 'kb-school', title: '校本课程纲要', docCount: 42, updatedAt: '2026-05-08' },
  ];

  const els = {
    appGrid: null,
    appEmpty: null,
    appCount: null,
    kbList: null,
    kbEmpty: null,
  };

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function openOnline(url) {
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function openCreate(type) {
    const url = type === 'simple' ? URL_CREATE_SIMPLE : URL_CREATE_ADVANCED;
    if (typeof window.openApp === 'function') {
      window.openApp('agent.studio');
    }
    openOnline(url);
  }

  function openAppDetail(app) {
    openOnline(`${ONLINE_PLATFORM_URL}?appId=${encodeURIComponent(app.id)}`);
  }

  function openKnowledgeBase(kb) {
    if (typeof window.openApp === 'function') {
      window.openApp('top.knowledge');
      return;
    }
    openOnline('https://ai-edu.huayuntiantu.com/cloud/list');
  }

  function renderApps() {
    if (!els.appGrid || !els.appEmpty) return;
    const list = MY_APPS;

    if (els.appCount) {
      els.appCount.textContent = list.length ? `共 ${list.length} 个` : '';
    }

    if (!list.length) {
      els.appGrid.classList.add('hidden');
      els.appEmpty.classList.remove('hidden');
      els.appGrid.innerHTML = '';
      return;
    }

    els.appEmpty.classList.add('hidden');
    els.appGrid.classList.remove('hidden');
    els.appGrid.innerHTML = list
      .map((app) => {
        const badgeClass = app.status === 'published' ? 'is-published' : 'is-draft';
        const badgeText = app.status === 'published' ? '已发布' : '草稿';
        return `
        <button type="button" class="am-app-card" data-app-id="${escapeHtml(app.id)}">
          <span class="am-app-icon" style="background:${app.gradient}">${escapeHtml(app.short)}</span>
          <span class="am-app-body">
            <span class="am-app-name">${escapeHtml(app.title)}</span>
            <span class="am-app-info">${escapeHtml(app.type)} · 更新于 ${escapeHtml(app.updatedAt)}</span>
          </span>
          <span class="am-app-badge ${badgeClass}">${badgeText}</span>
        </button>`;
      })
      .join('');

    els.appGrid.querySelectorAll('.am-app-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const app = MY_APPS.find((a) => a.id === btn.dataset.appId);
        if (app) openAppDetail(app);
      });
    });
  }

  function renderKnowledgeBases() {
    if (!els.kbList || !els.kbEmpty) return;
    const list = KNOWLEDGE_BASES;

    if (!list.length) {
      els.kbList.classList.add('hidden');
      els.kbEmpty.classList.remove('hidden');
      els.kbList.innerHTML = '';
      return;
    }

    els.kbEmpty.classList.add('hidden');
    els.kbList.classList.remove('hidden');
    els.kbList.innerHTML = list
      .map(
        (kb) => `
      <button type="button" class="am-kb-card" data-kb-id="${escapeHtml(kb.id)}">
        <span class="am-kb-icon" aria-hidden="true">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
          </svg>
        </span>
        <span class="am-kb-body">
          <span class="am-kb-name">${escapeHtml(kb.title)}</span>
          <span class="am-kb-info">${kb.docCount} 篇文档 · 更新于 ${escapeHtml(kb.updatedAt)}</span>
        </span>
      </button>`,
      )
      .join('');

    els.kbList.querySelectorAll('.am-kb-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const kb = KNOWLEDGE_BASES.find((k) => k.id === btn.dataset.kbId);
        if (kb) openKnowledgeBase(kb);
      });
    });
  }

  let eventsBound = false;

  function bindEvents() {
    if (eventsBound) return;
    eventsBound = true;
    document.getElementById('amCreateSimple')?.addEventListener('click', () => openCreate('simple'));
    document.getElementById('amCreateAdvanced')?.addEventListener('click', () => openCreate('advanced'));
    document.getElementById('amKbCreate')?.addEventListener('click', () => {
      if (typeof window.openApp === 'function') {
        window.openApp('top.knowledge');
      } else {
        openOnline('https://ai-edu.huayuntiantu.com/cloud/list');
      }
    });
  }

  function cacheElements() {
    els.appGrid = document.getElementById('amAppGrid');
    els.appEmpty = document.getElementById('amAppEmpty');
    els.appCount = document.getElementById('amAppCount');
    els.kbList = document.getElementById('amKbList');
    els.kbEmpty = document.getElementById('amKbEmpty');
  }

  function initAgentMarketPage() {
    cacheElements();
    if (!els.appGrid) return;
    renderApps();
    renderKnowledgeBases();
    bindEvents();
  }

  window.initAgentMarketPage = initAgentMarketPage;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      if (document.getElementById('agent-zerocode')) initAgentMarketPage();
    });
  } else if (document.getElementById('agent-zerocode')) {
    initAgentMarketPage();
  }
})();
