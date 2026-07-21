/**
 * 作业管理 — 对齐原平台 homeworkManagement
 */
(function () {
  const HM_STATE = {
    listTab: 'drafts',
    compareTab: 'submit',
    timeFilter: 'all',
  };

  const HM_COMPARE = {
    submit: [{ name: '高一1班', value: 100 }],
    accuracy: [{ name: '高一1班', value: 86 }],
  };

  const HM_TABLE_COLUMNS = {
    published: [
      { key: 'task', label: '作业任务' },
      { key: 'class', label: '班级' },
      { key: 'term', label: '学年/学期' },
      { key: 'progress', label: '提交进度' },
      { key: 'status', label: '发布状态' },
      { key: 'publishedAt', label: '发布时间', sortable: true },
      { key: 'deadline', label: '截止提交时间', sortable: true },
      { key: 'actions', label: '操作' },
    ],
    drafts: [
      { key: 'task', label: '作业任务' },
      { key: 'class', label: '班级' },
      { key: 'term', label: '学年/学期' },
      { key: 'created', label: '创建时间' },
      { key: 'deadline', label: '截止提交时间' },
      { key: 'actions', label: '操作' },
    ],
  };

  const HM_ROWS = {
    published: [
      {
        title: '2026年05月14日 数学 自定义作业',
        meta: 'Tim Wong 于 05月14日 11:54 创建',
        subject: '数学',
        className: '高一1班',
        term: '2025-2026学年 / 第2学期',
        submitLabel: '已提交',
        submitCount: '1/1',
        submitPercent: 100,
        publishStatus: '已截止',
        publishedAt: '2026-05-14 11:54',
        deadline: '2026-05-14 11:53',
      },
    ],
    drafts: [
      {
        title: '2026年05月27日 数学 分层作业',
        subject: '数学',
        className: '高一1班',
        term: '2025-2026学年 / 第2学期',
        created: '2026-05-27 10:25',
        deadline: '2026-05-27 10:25',
      },
    ],
  };

  const ICON_SORT = `<span class="hm-th-sort" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-width="2" d="M8 9l4-4 4 4M8 15l4 4 4-4"/></svg></span>`;

  function renderCompare() {
    const body = document.getElementById('hmCompareBody');
    if (!body) return;
    const rows = HM_COMPARE[HM_STATE.compareTab] || [];
    body.innerHTML = rows
      .map(
        (row) => `
      <div class="hm-compare-row">
        <span class="hm-compare-name">${row.name}</span>
        <div class="hm-compare-track"><div class="hm-compare-fill" style="width:${row.value}%"></div></div>
        <span class="hm-compare-value">${row.value}%</span>
      </div>
    `
      )
      .join('');
  }

  function renderTaskCell(row) {
    const metaHtml = row.meta ? `<div class="hm-task-meta">${row.meta}</div>` : '';
    return `
      <div class="hm-task-cell">
        <span class="hm-task-book hm-task-book-purple" aria-hidden="true">
          <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
        </span>
        <div>
          <div class="hm-task-name">${row.title}</div>
          ${metaHtml}
          <span class="hm-subject-tag">${row.subject}</span>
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

  function renderPublishedRow(row) {
    return `
      <tr>
        <td>${renderTaskCell(row)}</td>
        <td><span class="hm-class-tag">${row.className}</span></td>
        <td>${row.term}</td>
        <td>
          <div class="hm-submit-progress">
            <div class="hm-submit-track"><div class="hm-submit-fill" style="width:${row.submitPercent}%"></div></div>
            <div class="hm-submit-meta"><span>${row.submitLabel}</span><span>${row.submitCount}</span></div>
          </div>
        </td>
        <td><span class="hm-status-tag">${row.publishStatus}</span></td>
        <td>${row.publishedAt}</td>
        <td>${row.deadline}</td>
        <td>${renderPublishedActions()}</td>
      </tr>
    `;
  }

  function renderDraftRow(row) {
    return `
      <tr>
        <td>${renderTaskCell(row)}</td>
        <td><span class="hm-class-tag">${row.className}</span></td>
        <td>${row.term}</td>
        <td>${row.created}</td>
        <td>${row.deadline}</td>
        <td>${renderDraftActions()}</td>
      </tr>
    `;
  }

  function renderTableHead() {
    const thead = document.getElementById('hmTableHead');
    if (!thead) return;
    const cols = HM_TABLE_COLUMNS[HM_STATE.listTab] || [];
    thead.innerHTML = `
      <tr>
        ${cols
          .map(
            (col) =>
              `<th>${col.label}${col.sortable ? ICON_SORT : ''}</th>`
          )
          .join('')}
      </tr>
    `;
  }

  function renderTable() {
    const tbody = document.getElementById('hmTableBody');
    const totalEl = document.getElementById('hmPaginationTotal');
    if (!tbody) return;

    renderTableHead();

    const rows = HM_ROWS[HM_STATE.listTab] || [];
    const colCount = (HM_TABLE_COLUMNS[HM_STATE.listTab] || []).length;
    if (totalEl) totalEl.textContent = `共 ${rows.length} 项数据`;

    if (!rows.length) {
      tbody.innerHTML = `<tr class="hm-empty-row"><td colspan="${colCount || 6}">暂无数据</td></tr>`;
      return;
    }

    const renderRow = HM_STATE.listTab === 'published' ? renderPublishedRow : renderDraftRow;
    tbody.innerHTML = rows.map(renderRow).join('');
  }

  function bindListTabs() {
    document.querySelectorAll('.hm-list-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        HM_STATE.listTab = tab.dataset.hmListTab || 'drafts';
        document.querySelectorAll('.hm-list-tab').forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        renderTable();
      });
    });
  }

  function bindCompareTabs() {
    document.querySelectorAll('.hm-compare-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        HM_STATE.compareTab = tab.dataset.hmCompare || 'submit';
        document.querySelectorAll('.hm-compare-tab').forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        renderCompare();
      });
    });
  }

  function bindTimePills() {
    document.querySelectorAll('#hmTimePills .hm-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        HM_STATE.timeFilter = pill.dataset.hmTime || 'all';
        document.querySelectorAll('#hmTimePills .hm-pill').forEach((p) => p.classList.toggle('active', p === pill));
      });
    });

    document.getElementById('hmResetFilters')?.addEventListener('click', () => {
      HM_STATE.timeFilter = 'all';
      document.querySelectorAll('#hmTimePills .hm-pill').forEach((p) => {
        p.classList.toggle('active', p.dataset.hmTime === 'all');
      });
      const search = document.querySelector('.hm-search');
      if (search) search.value = '';
    });
  }

  function initHomeworkManagePage() {
    const params = new URLSearchParams(window.location.search);
    const openAnalysis = params.get('hmView') === 'analysis';
    if (!openAnalysis && typeof window.showHomeworkList === 'function') {
      window.showHomeworkList();
    }
    renderCompare();
    renderTable();
    bindListTabs();
    bindCompareTabs();
    bindTimePills();
    window.initHomeworkAnalysis?.();
  }

  window.initHomeworkManagePage = initHomeworkManagePage;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHomeworkManagePage);
  } else {
    initHomeworkManagePage();
  }
})();
