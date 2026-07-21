/**
 * 学习单管理 — 对齐原平台 studySheetManagement (rBK=2 阶段模式)
 */
(function () {
  const SSM_TABS = [
    { key: 'active', label: '进行中' },
    { key: 'pending', label: '待发布' },
    { key: 'ended', label: '已结束' },
    { key: 'draft', label: '草稿箱' },
  ];

  const SSM_STATE = {
    listTab: 'active',
    timeFilter: 'all',
  };

  const SSM_COMPARE = [{ name: '高一1班', value: 100 }];

  const SSM_COLUMNS = {
    active: [
      { key: 'task', label: '学习单任务' },
      { key: 'class', label: '班级' },
      { key: 'term', label: '学年/学期' },
      { key: 'progress', label: '提交进度' },
      { key: 'status', label: '发布状态' },
      { key: 'publishedAt', label: '发布时间', sortable: true },
      { key: 'deadline', label: '截止提交时间', sortable: true },
      { key: 'actions', label: '操作' },
    ],
    ended: [
      { key: 'task', label: '学习单任务' },
      { key: 'class', label: '班级' },
      { key: 'term', label: '学年/学期' },
      { key: 'progress', label: '提交进度' },
      { key: 'status', label: '发布状态' },
      { key: 'publishedAt', label: '发布时间', sortable: true },
      { key: 'deadline', label: '截止提交时间', sortable: true },
      { key: 'actions', label: '操作' },
    ],
    pending: [
      { key: 'task', label: '学习单任务' },
      { key: 'class', label: '班级' },
      { key: 'term', label: '学年/学期' },
      { key: 'status', label: '发布状态' },
      { key: 'publishedAt', label: '预计发布时间' },
      { key: 'deadline', label: '截止提交时间' },
      { key: 'actions', label: '操作' },
    ],
    draft: [
      { key: 'task', label: '学习单任务' },
      { key: 'class', label: '班级' },
      { key: 'term', label: '学年/学期' },
      { key: 'created', label: '创建时间' },
      { key: 'deadline', label: '截止提交时间' },
      { key: 'actions', label: '操作' },
    ],
  };

  const SSM_ROWS = {
    active: [
      {
        title: '2026年05月20日 语文 第一课学习单',
        meta: '张老师 于 05月20日 09:30 创建',
        subject: '语文',
        typeName: '课程类',
        className: '高一2班',
        term: '2025-2026学年 / 第2学期',
        submitLabel: '已提交',
        submitCount: '42/45',
        submitPercent: 93,
        publishStatus: '进行中',
        statusClass: 'hm-status-tag-active',
        publishedAt: '2026-05-20 09:30',
        deadline: '2026-05-25 18:00',
      },
    ],
    pending: [
      {
        title: '2026年05月28日 数学 单元复习学习单',
        meta: '李老师 于 05月27日 14:00 创建',
        subject: '数学',
        typeName: '课程类',
        className: '高一1班',
        term: '2025-2026学年 / 第2学期',
        publishStatus: '待发布',
        statusClass: 'hm-status-tag-pending',
        publishedAt: '2026-05-28 08:00',
        deadline: '2026-05-30 18:00',
      },
    ],
    ended: [
      {
        title: '2026年05月14日 数学 自定义作业',
        meta: 'Tim Wong 于 05月14日 11:54 创建',
        subject: '数学',
        typeName: '非课程类',
        className: '高一1班',
        term: '2025-2026学年 / 第2学期',
        submitLabel: '已提交',
        submitCount: '1/1',
        submitPercent: 100,
        publishStatus: '已截止',
        statusClass: 'hm-status-tag-ended',
        publishedAt: '2026-05-14 11:54',
        deadline: '2026-05-14 11:53',
      },
    ],
    draft: [
      {
        title: '2026年05月27日 数学 分层学习单',
        meta: '王老师 于 05月27日 10:25 创建',
        subject: '数学',
        typeName: '课程类',
        className: '高一1班',
        term: '2025-2026学年 / 第2学期',
        created: '2026-05-27 10:25',
        deadline: '2026-05-27 10:25',
      },
    ],
  };

  const ICON_SORT = `<span class="hm-th-sort" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-width="2" d="M8 9l4-4 4 4M8 15l4 4 4-4"/></svg></span>`;

  function isPublishedTab() {
    return SSM_STATE.listTab === 'active' || SSM_STATE.listTab === 'ended';
  }

  function renderCompare() {
    const body = document.getElementById('ssmCompareBody');
    if (!body) return;
    body.innerHTML = SSM_COMPARE.map(
      (row) => `
      <div class="hm-compare-row">
        <span class="hm-compare-name">${row.name}</span>
        <div class="hm-compare-track"><div class="hm-compare-fill" style="width:${row.value}%"></div></div>
        <span class="hm-compare-value">${row.value}%</span>
      </div>
    `
    ).join('');
  }

  function renderTaskCell(row) {
    const metaHtml = row.meta ? `<div class="hm-task-meta">${row.meta}</div>` : '';
    const typeHtml = row.typeName ? `<span class="hm-type-tag">${row.typeName}</span>` : '';
    return `
      <div class="hm-task-cell">
        <span class="hm-task-book hm-task-book-purple" aria-hidden="true">
          <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
        </span>
        <div>
          <div class="hm-task-name">${row.title}</div>
          ${metaHtml}
          <span class="hm-subject-tag">${row.subject}</span>${typeHtml}
        </div>
      </div>
    `;
  }

  function renderPublishedActions() {
    return `
      <div class="hm-row-actions">
        <button type="button" class="hm-action-btn hm-action-btn-bordered" title="打印" aria-label="打印">
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/></svg>
        </button>
        <button type="button" class="hm-action-btn hm-action-btn-danger-bg" title="删除" aria-label="删除">
          <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
        </button>
      </div>
    `;
  }

  function renderDraftActions() {
    return `
      <div class="hm-row-actions hm-row-actions-text">
        <button type="button" class="hm-text-action hm-text-action-primary">立即发布</button>
        <button type="button" class="hm-text-action">编辑</button>
        <button type="button" class="hm-text-action hm-text-action-danger">删除</button>
      </div>
    `;
  }

  function renderProgressCell(row) {
    return `
      <div class="hm-submit-progress">
        <div class="hm-submit-track"><div class="hm-submit-fill" style="width:${row.submitPercent}%"></div></div>
        <div class="hm-submit-meta"><span>${row.submitLabel}</span><span>${row.submitCount}</span></div>
      </div>
    `;
  }

  function renderRow(row) {
    const cols = SSM_COLUMNS[SSM_STATE.listTab] || [];
    const cells = {};

    cells.task = renderTaskCell(row);
    cells.class = `<span class="hm-class-tag">${row.className}</span>`;
    cells.term = row.term;
    cells.progress = renderProgressCell(row);
    cells.status = `<span class="hm-status-tag ${row.statusClass || ''}">${row.publishStatus}</span>`;
    cells.publishedAt = row.publishedAt || '—';
    cells.deadline = row.deadline;
    cells.created = row.created || '—';
    cells.actions = isPublishedTab() ? renderPublishedActions() : renderDraftActions();

    return `<tr>${cols.map((col) => `<td>${cells[col.key] || ''}</td>`).join('')}</tr>`;
  }

  function renderTableHead() {
    const thead = document.getElementById('ssmTableHead');
    if (!thead) return;
    const cols = SSM_COLUMNS[SSM_STATE.listTab] || [];
    thead.innerHTML = `
      <tr>
        ${cols.map((col) => `<th>${col.label}${col.sortable ? ICON_SORT : ''}</th>`).join('')}
      </tr>
    `;
  }

  function renderTable() {
    const tbody = document.getElementById('ssmTableBody');
    const totalEl = document.getElementById('ssmPaginationTotal');
    if (!tbody) return;

    renderTableHead();

    const rows = SSM_ROWS[SSM_STATE.listTab] || [];
    const colCount = (SSM_COLUMNS[SSM_STATE.listTab] || []).length;
    if (totalEl) totalEl.textContent = `共 ${rows.length} 项数据`;

    if (!rows.length) {
      tbody.innerHTML = `<tr class="hm-empty-row"><td colspan="${colCount || 6}">未筛选出符合条件的学习单</td></tr>`;
      return;
    }

    tbody.innerHTML = rows.map(renderRow).join('');
  }

  function bindListTabs() {
    document.querySelectorAll('.ssm-list-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        SSM_STATE.listTab = tab.dataset.ssmListTab || 'active';
        document.querySelectorAll('.ssm-list-tab').forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        renderTable();
      });
    });
  }

  function bindTimePills() {
    document.querySelectorAll('#ssmTimePills .hm-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        SSM_STATE.timeFilter = pill.dataset.ssmTime || 'all';
        document.querySelectorAll('#ssmTimePills .hm-pill').forEach((p) => p.classList.toggle('active', p === pill));
      });
    });

    document.getElementById('ssmResetFilters')?.addEventListener('click', () => {
      SSM_STATE.timeFilter = 'all';
      document.querySelectorAll('#ssmTimePills .hm-pill').forEach((p) => {
        p.classList.toggle('active', p.dataset.ssmTime === 'all');
      });
      const search = document.querySelector('#page-study-sheet-manage .hm-search');
      if (search) search.value = '';
    });
  }

  function bindModeSelect() {
    const modeSelect = document.querySelector('#page-study-sheet-manage .hm-global-filters select[aria-label="学习单模式"]');
    if (!modeSelect) return;
    modeSelect.addEventListener('change', () => {
      if (modeSelect.selectedIndex === 1 && typeof window.openApp === 'function') {
        window.openApp('homework.manage');
        modeSelect.selectedIndex = 0;
      }
    });
  }

  function initStudySheetManagePage() {
    renderCompare();
    renderTable();
    bindListTabs();
    bindTimePills();
    bindModeSelect();

    document.getElementById('ssmGroupManageBtn')?.addEventListener('click', () => {
      window.open('https://ai-edu.huayuntiantu.com/studySheetManagement/group', '_blank', 'noopener,noreferrer');
    });
  }

  window.initStudySheetManagePage = initStudySheetManagePage;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initStudySheetManagePage);
  } else {
    initStudySheetManagePage();
  }
})();
