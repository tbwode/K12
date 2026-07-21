/**
 * AI课程空间 — 对齐原平台 https://ai-edu.huayuntiantu.com/aiCourseSpace
 */
(function () {
  const CS_STATE = {
    curriculumId: 'chinese-g1',
    unitName: '我上学了',
    lessonName: '我是中国人',
    mainTab: 'square',
    mineSubTab: 'all',
    notebook: [],
  };

  const CS_CURRICULA = {
    'chinese-g1': {
      label: '一年级 语文-统编版 (2024)',
      units: [
        {
          name: '我上学了',
          expanded: true,
          lessons: [
            { name: '我是中国人', tag: '新授' },
            { name: '我爱我们的祖国', tag: '新授' },
            { name: '我是小学生', tag: '新授' },
            { name: '我爱学语文', tag: '新授' },
          ],
        },
        { name: '第一单元·识字', collapsed: true },
        { name: '第二单元·汉语拼音', collapsed: true },
        { name: '第三单元·汉语拼音', collapsed: true },
        { name: '第四单元·汉语拼音', collapsed: true },
        { name: '第五单元·识字', collapsed: true },
        { name: '第六单元·阅读', collapsed: true },
        { name: '第七单元·阅读', collapsed: true },
        { name: '第八单元·阅读', collapsed: true },
      ],
    },
    'math-g1': {
      label: '一年级 数学-北师大版 (2024)',
      units: [
        {
          name: '我上学啦',
          expanded: true,
          lessons: [
            { name: '可爱的校园', tag: '新授' },
            { name: '认识新同学', tag: '新授' },
            { name: '我们的操场', tag: '新授' },
            { name: '开心上学啦', tag: '新授' },
          ],
        },
        { name: '第一单元 生活中的数', collapsed: true },
        { name: '第二单元 5以内数加与减', collapsed: true },
        { name: '第三单元 整理与复习', collapsed: true },
        { name: '第四单元 10以内数加与减', collapsed: true },
        { name: '第五单元 图形的认识', collapsed: true },
        { name: '第六单元 20以内数进位加法', collapsed: true },
      ],
    },
  };

  const CS_SQUARE_RESOURCES = [
    { title: '统编版《春》课件设计', type: 'ppt', tags: ['课件', '语文', '统编版 (2024)'] },
    { title: '春天写景佳作赏析课件', type: 'ppt', tags: ['课件', '语文'], badge: '校本' },
    { title: '《济南的冬天》助学案-教学评一体化', type: 'word', tags: ['助学案', '语文'] },
    { title: '小升初古诗趣味课', type: 'ppt', tags: ['课件', '语文'] },
    { title: '长安三万里教学设计', type: 'ppt', tags: ['课件', '语文'] },
    { title: '《济南的冬天》课课练', type: 'word', tags: ['作业', '语文'] },
    { title: '写作训练·《济南的冬天》', type: 'video', tags: ['视频', '语文'] },
    { title: '《雨的四季》课后作业', type: 'word', tags: ['作业', '语文'], badge: '官方' },
  ];

  const CS_PLAN_SECTIONS = [
    {
      title: '助学案',
      items: [{ title: '课表导入模板+(1)', type: 'excel' }],
    },
    {
      title: '学习单',
      items: [{ title: '课表导入模板', type: 'excel' }],
    },
    {
      title: 'PPT',
      items: [{ title: '课表导入模板+(1)', type: 'ppt' }],
    },
  ];

  function getMineResources() {
    if (CS_STATE.curriculumId === 'math-g1') {
      return {
        all: [{ title: '可爱的校园 一案三单', type: 'folder', tags: ['一案三单', '北师大版 (2024)', '一年级'] }],
        mine: [],
        shared: [],
        fav: [],
      };
    }
    return { all: [], mine: [], shared: [], fav: [] };
  }

  function fileIconClass(type) {
    const map = {
      ppt: 'cs-file-icon-ppt',
      word: 'cs-file-icon-word',
      excel: 'cs-file-icon-excel',
      video: 'cs-file-icon-video',
      folder: 'cs-file-icon-folder',
    };
    return map[type] || 'cs-file-icon-word';
  }

  function fileIconLetter(type) {
    const map = { ppt: 'P', word: 'W', excel: 'X', video: '▶', folder: '📁' };
    return map[type] || 'W';
  }

  function emptyIllustration() {
    return `<svg class="cs-empty-illus" viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="20" y="30" width="80" height="50" rx="8" fill="#fde8e6"/>
      <path d="M35 45h50M35 55h35M35 65h45" stroke="#f8a99e" stroke-width="3" stroke-linecap="round"/>
      <circle cx="90" cy="22" r="12" fill="#f5c6c0"/>
      <path d="M86 22l3 3 6-6" stroke="#f2796b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
  }

  function renderResourceRow(item, actions) {
    const badgeHtml = item.badge
      ? `<span class="cs-meta-tag cs-meta-tag-${item.badge === '官方' ? 'official' : 'school'}">${item.badge}</span>`
      : '';
    const tagsHtml = (item.tags || [])
      .map((t) => `<span class="cs-meta-tag">${t}</span>`)
      .join('');
    return `
      <article class="cs-resource-row">
        <div class="cs-file-icon ${fileIconClass(item.type)}">${fileIconLetter(item.type)}</div>
        <div class="cs-resource-main">
          <h4 class="cs-resource-title">${item.title}</h4>
          <div class="cs-resource-tags">${badgeHtml}${tagsHtml}</div>
        </div>
        <div class="cs-resource-actions">${actions}</div>
      </article>
    `;
  }

  function renderSquarePanel() {
    const rows = CS_SQUARE_RESOURCES.map((item) =>
      renderResourceRow(item, `
        <button type="button" class="cs-link-action" data-cs-preview>预览</button>
        <button type="button" class="cs-link-action" data-cs-add-notebook>加入备课本</button>
      `)
    ).join('');
    return `
      <div class="cs-toolbar">
        <div class="cs-toolbar-left">
          <select class="cs-filter-select" aria-label="全部类型"><option>全部类型</option><option>课件</option><option>助学案</option><option>作业</option></select>
          <select class="cs-filter-select" aria-label="全部来源"><option>全部来源</option><option>官方</option><option>校本</option></select>
          <select class="cs-filter-select" aria-label="全部格式"><option>全部格式</option><option>PPT</option><option>Word</option><option>视频</option></select>
        </div>
        <div class="cs-search-wrap">
          <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          <input type="search" class="cs-search" placeholder="请输入资源名称" aria-label="搜索资源">
        </div>
      </div>
      <div class="cs-resource-list">${rows}</div>
    `;
  }

  function renderPlanPanel() {
    const sections = CS_PLAN_SECTIONS.map(
      (sec) => `
        <section class="cs-plan-section">
          <div class="cs-plan-section-head"><span class="cs-plan-section-bar"></span>${sec.title}</div>
          <div class="cs-resource-list">
            ${sec.items
              .map((item) =>
                renderResourceRow(item, `
                  <button type="button" class="cs-link-action" data-cs-preview>预览</button>
                  <button type="button" class="cs-link-action" data-cs-add-notebook>加入备课本</button>
                  <button type="button" class="cs-link-action cs-link-danger" data-cs-delete>删除</button>
                `)
              )
              .join('')}
          </div>
        </section>
      `
    ).join('');
    return `
      <div class="cs-toolbar">
        <button type="button" class="cs-upload-btn">
          <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
          上传一案三单
        </button>
        <button type="button" class="cs-link-action" id="csAddAllPlan">全部添加</button>
      </div>
      ${sections}
    `;
  }

  function renderHomeworkPanel() {
    return `
      <div class="cs-empty">
        ${emptyIllustration()}
        <p>暂无资源~</p>
        <button type="button" class="cs-empty-btn">作业组卷</button>
      </div>
    `;
  }

  function renderMinePanel() {
    const subTabs = [
      { key: 'all', label: '全部' },
      { key: 'mine', label: '我的资源' },
      { key: 'shared', label: '共享资源' },
      { key: 'fav', label: '我的收藏' },
    ];
    const items = getMineResources()[CS_STATE.mineSubTab] || [];
    const listHtml = items.length
      ? items
          .map((item) =>
            renderResourceRow(item, `
              <button type="button" class="cs-link-action" data-cs-preview>预览</button>
              <button type="button" class="cs-link-action" data-cs-add-notebook>加入备课本</button>
            `)
          )
          .join('')
      : `<div class="cs-empty">${emptyIllustration()}<p>暂无资源~</p></div>`;
    return `
      <div class="cs-toolbar">
        <div class="cs-sub-tabs" role="tablist">
          ${subTabs
            .map(
              (t) =>
                `<button type="button" class="cs-sub-tab${t.key === CS_STATE.mineSubTab ? ' active' : ''}" data-cs-mine-sub="${t.key}" role="tab">${t.label}</button>`
            )
            .join('')}
        </div>
        <button type="button" class="cs-upload-btn">
          <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
          上传资源
        </button>
      </div>
      <div class="cs-toolbar" style="margin-top:0">
        <div class="cs-toolbar-left">
          <select class="cs-filter-select"><option>全部类型</option></select>
        </div>
        <div class="cs-search-wrap">
          <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          <input type="search" class="cs-search" placeholder="请输入资源名称" aria-label="搜索资源">
        </div>
      </div>
      <div class="cs-resource-list">${listHtml}</div>
      ${items.length ? '<div class="cs-list-footer">没有更多数据了</div>' : ''}
    `;
  }

  function renderTabPanel() {
    const panel = document.getElementById('csTabPanel');
    if (!panel) return;
    const map = {
      square: renderSquarePanel,
      plan: renderPlanPanel,
      homework: renderHomeworkPanel,
      mine: renderMinePanel,
    };
    panel.innerHTML = (map[CS_STATE.mainTab] || renderSquarePanel)();
    bindTabPanelActions(panel);
  }

  function bindTabPanelActions(panel) {
    panel.querySelectorAll('[data-cs-add-notebook]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const row = btn.closest('.cs-resource-row');
        const title = row?.querySelector('.cs-resource-title')?.textContent?.trim();
        if (!title) return;
        if (CS_STATE.notebook.some((n) => n.title === title)) {
          btn.textContent = '已添加';
          btn.disabled = true;
          return;
        }
        CS_STATE.notebook.push({ title, type: 'excel', pushed: false });
        btn.textContent = '已添加';
        btn.disabled = true;
        renderNotebook();
      });
    });

    panel.querySelectorAll('[data-cs-mine-sub]').forEach((tab) => {
      tab.addEventListener('click', () => {
        CS_STATE.mineSubTab = tab.dataset.csMineSub || 'all';
        renderTabPanel();
      });
    });

    document.getElementById('csAddAllPlan')?.addEventListener('click', () => {
      panel.querySelectorAll('[data-cs-add-notebook]').forEach((btn) => btn.click());
    });
  }

  function renderCurriculumSelect() {
    const select = document.getElementById('csCurriculumSelect');
    if (!select) return;
    select.innerHTML = Object.entries(CS_CURRICULA)
      .map(([id, c]) => `<option value="${id}"${id === CS_STATE.curriculumId ? ' selected' : ''}>${c.label}</option>`)
      .join('');
  }

  function renderChapterTree() {
    const tree = document.getElementById('csChapterTree');
    const curriculum = CS_CURRICULA[CS_STATE.curriculumId];
    if (!tree || !curriculum) return;

    tree.innerHTML = curriculum.units
      .map((unit) => {
        if (unit.collapsed) {
          return `
            <button type="button" class="cs-unit-collapsed-item" data-cs-unit="${unit.name}">
              <span>${unit.name}</span>
              <span class="cs-chevron">›</span>
            </button>
          `;
        }
        const collapsed = unit.expanded === false;
        return `
          <div class="cs-unit-block${collapsed ? ' is-collapsed' : ''}">
            <button type="button" class="cs-unit-toggle" data-cs-unit-toggle>
              <span>${unit.name}</span>
              <span class="cs-chevron">⌄</span>
            </button>
            <ul class="cs-lesson-list">
              ${(unit.lessons || [])
                .map(
                  (lesson) => `
                <li>
                  <button type="button" class="cs-lesson-btn${lesson.name === CS_STATE.lessonName && unit.name === CS_STATE.unitName ? ' is-active' : ''}"
                    data-cs-lesson="${lesson.name}" data-cs-unit="${unit.name}">
                    <span class="cs-lesson-tag">${lesson.tag || '新授'}</span>
                    <span>${lesson.name}</span>
                  </button>
                </li>
              `
                )
                .join('')}
            </ul>
          </div>
        `;
      })
      .join('');

    tree.querySelectorAll('[data-cs-unit-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        btn.closest('.cs-unit-block')?.classList.toggle('is-collapsed');
      });
    });

    tree.querySelectorAll('.cs-lesson-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        CS_STATE.lessonName = btn.dataset.csLesson || '';
        CS_STATE.unitName = btn.dataset.csUnit || '';
        syncLessonHeader();
        renderChapterTree();
      });
    });
  }

  function syncLessonHeader() {
    const titleEl = document.getElementById('csLessonTitle');
    const tagEl = document.getElementById('csUnitTag');
    if (titleEl) titleEl.textContent = CS_STATE.lessonName;
    if (tagEl) tagEl.textContent = CS_STATE.unitName;
  }

  function renderNotebook() {
    const body = document.getElementById('csNotebookBody');
    const countEl = document.getElementById('csNotebookCount');
    if (countEl) countEl.textContent = String(CS_STATE.notebook.length);

    if (!body) return;
    if (!CS_STATE.notebook.length) {
      body.innerHTML = `<div class="cs-empty">${emptyIllustration()}<p>暂无备课资源</p></div>`;
      return;
    }

    body.innerHTML = CS_STATE.notebook
      .map(
        (item) => `
      <div class="cs-notebook-item">
        <div class="cs-file-icon ${fileIconClass(item.type)}">${fileIconLetter(item.type)}</div>
        <span class="cs-notebook-item-title">${item.title}</span>
        ${item.pushed ? '<span class="cs-tag-pushed">已推送</span>' : ''}
      </div>
    `
      )
      .join('');
  }

  function bindMainTabs() {
    document.querySelectorAll('.cs-main-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        CS_STATE.mainTab = tab.dataset.csMainTab || 'square';
        document.querySelectorAll('.cs-main-tab').forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        renderTabPanel();
      });
    });
  }

  function initCourseSpacePage() {
    const curriculum = CS_CURRICULA[CS_STATE.curriculumId];
    if (curriculum?.units?.[0]) {
      CS_STATE.unitName = curriculum.units[0].name;
      CS_STATE.lessonName = curriculum.units[0].lessons?.[0]?.name || CS_STATE.lessonName;
    }

    renderCurriculumSelect();
    renderChapterTree();
    syncLessonHeader();
    renderTabPanel();
    renderNotebook();
    bindMainTabs();

    document.getElementById('csCurriculumSelect')?.addEventListener('change', (e) => {
      CS_STATE.curriculumId = e.target.value;
      const c = CS_CURRICULA[CS_STATE.curriculumId];
      if (c?.units?.[0]) {
        CS_STATE.unitName = c.units[0].name;
        CS_STATE.lessonName = c.units[0].lessons?.[0]?.name || '第一课';
      }
      renderChapterTree();
      syncLessonHeader();
      if (CS_STATE.mainTab === 'mine') renderTabPanel();
    });

    document.getElementById('csAiControlBtn')?.addEventListener('click', () => {
      document.getElementById('csAiControlPanel')?.classList.toggle('hidden');
    });
    document.getElementById('csAiControlClose')?.addEventListener('click', () => {
      document.getElementById('csAiControlPanel')?.classList.add('hidden');
    });

    document.getElementById('csGroupManageBtn')?.addEventListener('click', () => {
      window.open('https://ai-edu.huayuntiantu.com/studySheetManagement/group', '_blank', 'noopener,noreferrer');
    });

    document.getElementById('csNotebookClear')?.addEventListener('click', () => {
      CS_STATE.notebook = [];
      renderNotebook();
      renderTabPanel();
    });
  }

  window.initCourseSpacePage = initCourseSpacePage;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCourseSpacePage);
  } else {
    initCourseSpacePage();
  }
})();
