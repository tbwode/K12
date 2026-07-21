/**
 * 资源看板 — 对齐 https://ai-edu.huayuntiantu.com/databaseBoard（校本资源数据看板）
 */
(function () {
  const ONLINE_URL = 'https://ai-edu.huayuntiantu.com/databaseBoard';

  const SUBJECT_COLORS = {
    课件: '#c0271b',
    教案: '#e63323',
    PPT: '#e63323',
    视频: '#c0271b',
    试卷: '#ef4444',
    学案: '#e63323',
    教参: '#64748b',
  };

  const FILE_TYPE_COLORS = {
    PDF: '#ef4444',
    PPT: '#c0271b',
    DOC: '#e63323',
    MP4: '#e63323',
    图片: '#e63323',
    其他: '#94a3b8',
  };

  const MOCK = {
    kpis: {
      totalResources: 12458,
      newResources: 892,
      usedResources: 8234,
      hitRate: 66.1,
      trends: {
        total: { dir: 'up', text: '▲ 12% 较上期' },
        new: { dir: 'up', text: '▲ 8% 较上期' },
        used: { dir: 'up', text: '▲ 15% 较上期' },
        hit: { dir: 'down', text: '▼ 2% 较上期' },
      },
    },
    resourceTypes: [
      { name: '课件', count: 4520, percent: 36 },
      { name: '教案', count: 2810, percent: 23 },
      { name: 'PPT', count: 1980, percent: 16 },
      { name: '视频', count: 1560, percent: 12 },
      { name: '试卷', count: 980, percent: 8 },
      { name: '学案', count: 608, percent: 5 },
    ],
    fileTypes: [
      { name: 'PDF', count: 4200, percent: 34 },
      { name: 'PPT', count: 3100, percent: 25 },
      { name: 'DOC', count: 2680, percent: 21 },
      { name: 'MP4', count: 1560, percent: 13 },
      { name: '图片', count: 620, percent: 5 },
      { name: '其他', count: 298, percent: 2 },
    ],
    usageTrend: [
      { month: '12月', value: 6200 },
      { month: '1月', value: 6800 },
      { month: '2月', value: 7100 },
      { month: '3月', value: 7450 },
      { month: '4月', value: 7890 },
      { month: '5月', value: 8234 },
    ],
    hotResources: [
      { rank: 1, title: '三年级数学下册期末复习课件', type: '课件', subject: '数学', downloads: 3240 },
      { rank: 2, title: '《春》精读教案与学案', type: '教案', subject: '语文', downloads: 2896 },
      { rank: 3, title: '初中英语语法专题 PPT', type: 'PPT', subject: '英语', downloads: 2568 },
      { rank: 4, title: '分数加减法动画微课', type: '视频', subject: '数学', downloads: 2105 },
      { rank: 5, title: '古诗词鉴赏试卷', type: '试卷', subject: '语文', downloads: 1876 },
    ],
  };

  const els = {};

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatNumber(n) {
    return Number(n).toLocaleString('zh-CN');
  }

  function buildConicGradient(items, colorMap) {
    let acc = 0;
    const stops = items.map((item) => {
      const start = acc;
      acc += item.percent;
      const color = colorMap[item.name] || '#94a3b8';
      return `${color} ${start}% ${acc}%`;
    });
    return `conic-gradient(${stops.join(', ')})`;
  }

  function renderLegend(container, items, colorMap) {
    if (!container) return;
    container.innerHTML = items
      .map(
        (item) => `
      <div class="drb-legend-item">
        <span class="drb-legend-left">
          <span class="drb-legend-dot" style="background:${colorMap[item.name] || '#94a3b8'}"></span>
          <span class="drb-legend-name">${escapeHtml(item.name)}</span>
        </span>
        <span class="drb-legend-val">${formatNumber(item.count)} (${item.percent}%)</span>
      </div>`,
      )
      .join('');
  }

  function renderKpis(data) {
    const map = [
      { key: 'totalResources', label: '总资源数', trend: data.trends.total },
      { key: 'newResources', label: '新增资源', trend: data.trends.new },
      { key: 'usedResources', label: '被使用资源', trend: data.trends.used },
      { key: 'hitRate', label: '资源命中率', trend: data.trends.hit, suffix: '%' },
    ];
    if (!els.kpis) return;
    els.kpis.innerHTML = map
      .map((item) => {
        const val = data[item.key];
        const display = item.suffix ? `${val}${item.suffix}` : formatNumber(val);
        return `
        <article class="drb-kpi-card">
          <div class="drb-kpi-label">${escapeHtml(item.label)}</div>
          <div class="drb-kpi-value">${display}</div>
          <div class="drb-kpi-trend ${item.trend.dir}">${escapeHtml(item.trend.text)}</div>
        </article>`;
      })
      .join('');
  }

  function renderTrend() {
    const el = els.trendChart;
    if (!el) return;
    const max = Math.max(...MOCK.usageTrend.map((d) => d.value), 1);
    el.innerHTML = MOCK.usageTrend
      .map(
        (d) => `
      <div class="drb-trend-col">
        <div class="drb-trend-bar" style="height:${Math.round((d.value / max) * 180)}px" title="${formatNumber(d.value)}"></div>
        <span class="drb-trend-label">${escapeHtml(d.month)}</span>
      </div>`,
      )
      .join('');
  }

  function renderHotTable() {
    const tbody = els.hotTable;
    if (!tbody) return;
    tbody.innerHTML = MOCK.hotResources
      .map(
        (row) => `
      <tr>
        <td><span class="drb-rank ${row.rank <= 3 ? 'top' : ''}">${row.rank}</span></td>
        <td>${escapeHtml(row.title)}</td>
        <td>${escapeHtml(row.type)}</td>
        <td>${escapeHtml(row.subject)}</td>
        <td>${formatNumber(row.downloads)}</td>
      </tr>`,
      )
      .join('');
  }

  function renderBoard() {
    renderKpis(MOCK.kpis);
    if (els.donutResource) {
      els.donutResource.style.background = buildConicGradient(MOCK.resourceTypes, SUBJECT_COLORS);
    }
    if (els.donutFile) {
      els.donutFile.style.background = buildConicGradient(MOCK.fileTypes, FILE_TYPE_COLORS);
    }
    renderLegend(els.legendResource, MOCK.resourceTypes, SUBJECT_COLORS);
    renderLegend(els.legendFile, MOCK.fileTypes, FILE_TYPE_COLORS);
    renderTrend();
    renderHotTable();
  }

  function bindEvents() {
    els.queryBtn?.addEventListener('click', () => {
      renderBoard();
    });
  }

  function cacheElements() {
    els.kpis = document.getElementById('drbKpis');
    els.donutResource = document.getElementById('drbDonutResource');
    els.donutFile = document.getElementById('drbDonutFile');
    els.legendResource = document.getElementById('drbLegendResource');
    els.legendFile = document.getElementById('drbLegendFile');
    els.trendChart = document.getElementById('drbTrendChart');
    els.hotTable = document.getElementById('drbHotTable');
    els.queryBtn = document.getElementById('drbQueryBtn');
  }

  function initDataResourceBoard() {
    cacheElements();
    if (!els.kpis) return;
    renderBoard();
    bindEvents();
  }

  window.initDataResourceBoard = initDataResourceBoard;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      if (document.getElementById('data-resource')) initDataResourceBoard();
    });
  } else if (document.getElementById('data-resource')) {
    initDataResourceBoard();
  }
})();
