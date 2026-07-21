/**
 * AI 创作空间 — 对齐 https://ai-edu.huayuntiantu.com/zeroCode?tab=create
 */
(function () {
  const ONLINE_CREATE_URL = 'https://ai-edu.huayuntiantu.com/zeroCode?tab=create';
  const ONLINE_SIMPLE_URL = 'https://ai-edu.huayuntiantu.com/zeroCode?tab=simple';

  const MY_APPS = [
    { id: 'app-1', name: '数学分层练习生成', type: '高阶应用', updatedAt: '2026-05-22' },
    { id: 'app-2', name: '作文智能点评助手', type: '简易应用', updatedAt: '2026-05-20' },
    { id: 'app-3', name: '家长会发言稿生成', type: '简易应用', updatedAt: '2026-05-15' },
  ];

  const KNOWLEDGE_BASES = [
    { id: 'kb-1', name: '小学语文三年级备课库', docs: 128 },
    { id: 'kb-2', name: '初中数学知识点库', docs: 86 },
  ];

  const WORKFLOW_NODES = [
    {
      id: 'start',
      type: 'start',
      title: '流程开始',
      desc: '工作流入口',
      x: 260,
      y: 24,
      className: 'is-start',
    },
    {
      id: 'dataset',
      type: 'dataset',
      title: '知识库搜索',
      desc: '从知识库检索与问题相关的参考内容',
      x: 260,
      y: 120,
      className: 'is-dataset',
    },
    {
      id: 'llm',
      type: 'llm',
      title: 'AI 对话',
      desc: '调用大模型生成回答',
      x: 260,
      y: 240,
      className: 'is-llm',
    },
    {
      id: 'reply',
      type: 'reply',
      title: '指定回复',
      desc: '将模型输出返回给用户',
      x: 260,
      y: 360,
      className: 'is-reply',
    },
  ];

  const NODE_EDGES = [
    ['start', 'dataset'],
    ['dataset', 'llm'],
    ['llm', 'reply'],
  ];

  const PALETTE_NODES = [
    'AI 对话',
    '知识库搜索',
    '指定回复',
    '问题分类',
    '工具调用',
    'HTTP 请求',
    '文本拼接',
    '代码运行',
  ];

  let activeMenu = 'editor';
  let selectedNodeId = 'llm';
  let eventsBound = false;

  const els = {};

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

  function getNodeCenter(nodeId) {
    const node = WORKFLOW_NODES.find((n) => n.id === nodeId);
    if (!node) return { x: 0, y: 0 };
    return { x: node.x + 100, y: node.y + 48 };
  }

  function renderEdges(svg) {
    if (!svg) return;
    const paths = NODE_EDGES.map(([from, to]) => {
      const a = getNodeCenter(from);
      const b = getNodeCenter(to);
      const midY = (a.y + b.y) / 2;
      return `<path d="M ${a.x} ${a.y} C ${a.x} ${midY}, ${b.x} ${midY}, ${b.x} ${b.y}" fill="none" stroke="#94a3b8" stroke-width="2" marker-end="url(#as-arrow)"/>`;
    }).join('');
    svg.innerHTML = `
      <defs>
        <marker id="as-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#94a3b8"/>
        </marker>
      </defs>
      ${paths}`;
  }

  function renderCanvas() {
    const canvas = els.canvas;
    if (!canvas) return;

    const svg = canvas.querySelector('.as-edges');
    const nodesHtml = WORKFLOW_NODES.map(
      (node) => `
      <div class="as-wf-node ${node.className}${node.id === selectedNodeId ? ' is-selected' : ''}"
           data-node-id="${node.id}"
           style="left:${node.x}px;top:${node.y}px">
        <div class="as-wf-node-type">${escapeHtml(node.type === 'start' ? '系统' : '模块')}</div>
        <div class="as-wf-node-title">${escapeHtml(node.title)}</div>
        <div class="as-wf-node-desc">${escapeHtml(node.desc)}</div>
      </div>`,
    ).join('');

    const paletteHtml = `
      <div class="as-node-palette">
        <span class="as-palette-label">添加节点</span>
        ${PALETTE_NODES.map((name) => `<button type="button" class="as-palette-chip" data-palette="${escapeHtml(name)}">${escapeHtml(name)}</button>`).join('')}
      </div>`;

    canvas.innerHTML = `<svg class="as-edges" aria-hidden="true"></svg>${nodesHtml}${paletteHtml}`;
    renderEdges(canvas.querySelector('.as-edges'));

    canvas.querySelectorAll('.as-wf-node').forEach((el) => {
      el.addEventListener('click', () => {
        selectedNodeId = el.dataset.nodeId;
        renderCanvas();
      });
    });
  }

  function renderAppsList(filter = '') {
    const listEl = els.appList;
    if (!listEl) return;
    const q = filter.trim().toLowerCase();
    const list = MY_APPS.filter(
      (app) => !q || app.name.toLowerCase().includes(q) || app.type.toLowerCase().includes(q),
    );

    if (!list.length) {
      listEl.innerHTML = '<div class="as-empty-tip">暂无应用</div>';
      return;
    }

    listEl.innerHTML = list
      .map(
        (app) => `
      <button type="button" class="as-app-item" data-app-id="${escapeHtml(app.id)}">
        <div class="as-app-item-name">${escapeHtml(app.name)}</div>
        <div class="as-app-item-meta">${escapeHtml(app.type)} · 更新于 ${escapeHtml(app.updatedAt)}</div>
      </button>`,
      )
      .join('');

    listEl.querySelectorAll('.as-app-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const app = MY_APPS.find((a) => a.id === btn.dataset.appId);
        if (app && els.appNameInput) {
          els.appNameInput.value = app.name;
        }
        switchView('editor');
      });
    });
  }

  function renderKbList() {
    const listEl = els.kbList;
    if (!listEl) return;
    listEl.innerHTML = KNOWLEDGE_BASES.map(
      (kb) => `
      <button type="button" class="as-kb-item" data-kb-id="${escapeHtml(kb.id)}">
        <span class="as-kb-icon">库</span>
        <span>
          <div class="as-app-item-name">${escapeHtml(kb.name)}</div>
          <div class="as-app-item-meta">${kb.docs} 篇文档</div>
        </span>
      </button>`,
    ).join('');

    listEl.querySelectorAll('.as-kb-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (typeof window.openApp === 'function') {
          window.openApp('top.knowledge');
        } else {
          openOnline('https://ai-edu.huayuntiantu.com/cloud/list');
        }
      });
    });
  }

  function switchView(view) {
    activeMenu = view;
    els.editorView?.classList.toggle('hidden', view !== 'editor');
    els.appsView?.classList.toggle('hidden', view !== 'apps');
    els.kbView?.classList.toggle('hidden', view !== 'kb');

    document.querySelectorAll('.as-menu-btn').forEach((btn) => {
      const menu = btn.dataset.asMenu;
      btn.classList.toggle('active', menu === view && (view === 'apps' || view === 'kb'));
    });

    document.getElementById('asCreateAdvanced')?.classList.toggle('active', view === 'editor');

    if (view === 'apps') renderAppsList(els.appsSearch?.value || '');
    if (view === 'kb') renderKbList();
    if (view === 'editor') renderCanvas();
  }

  function bindEvents() {
    if (eventsBound) return;
    eventsBound = true;

    document.querySelectorAll('.as-menu-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const menu = btn.dataset.asMenu;
        if (menu === 'apps' || menu === 'kb') switchView(menu);
      });
    });

    document.getElementById('asCreateSimple')?.addEventListener('click', () => {
      openOnline(ONLINE_SIMPLE_URL);
    });

    document.getElementById('asCreateAdvanced')?.addEventListener('click', () => {
      switchView('editor');
    });

    els.backBtn?.addEventListener('click', () => switchView('apps'));

    els.appsSearch?.addEventListener('input', () => {
      renderAppsList(els.appsSearch.value);
    });

    document.querySelectorAll('.as-mode-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.as-mode-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        if (tab.dataset.mode === 'simple') {
          openOnline(ONLINE_SIMPLE_URL);
        }
      });
    });

    document.getElementById('asSaveBtn')?.addEventListener('click', () => {
      const name = els.appNameInput?.value?.trim() || '未命名应用';
      alert(`已保存应用「${name}」（原型演示）`);
    });

    document.getElementById('asPublishBtn')?.addEventListener('click', () => {
      alert('发布成功，已生成新版本（原型演示）');
    });

    document.getElementById('asDebugSend')?.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      const text = e.target.value.trim();
      if (!text) return;
      const chat = els.debugChat;
      if (!chat) return;
      chat.insertAdjacentHTML(
        'beforeend',
        `<div class="as-chat-bubble is-user">${escapeHtml(text)}</div>
         <div class="as-chat-bubble is-bot">已收到你的测试问题。当前为原型调试预览，完整能力请在线上创作空间使用。</div>`,
      );
      chat.scrollTop = chat.scrollHeight;
      e.target.value = '';
    });
  }

  function cacheElements() {
    els.editorView = document.getElementById('asEditorView');
    els.appsView = document.getElementById('asAppsView');
    els.kbView = document.getElementById('asKbView');
    els.canvas = document.getElementById('asCanvas');
    els.appList = document.getElementById('asAppList');
    els.kbList = document.getElementById('asKbList');
    els.appsSearch = document.getElementById('asAppsSearch');
    els.appNameInput = document.getElementById('asAppNameInput');
    els.backBtn = document.getElementById('asBackBtn');
    els.debugChat = document.getElementById('asDebugChat');
  }

  function initAgentStudioPage() {
    cacheElements();
    if (!els.editorView) return;
    selectedNodeId = 'llm';
    bindEvents();
    switchView('editor');
    renderKbList();
  }

  window.initAgentStudioPage = initAgentStudioPage;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      if (document.getElementById('agent-nav')) initAgentStudioPage();
    });
  } else if (document.getElementById('agent-nav')) {
    initAgentStudioPage();
  }
})();
