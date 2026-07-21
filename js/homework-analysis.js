/**
 * 学情分析 — 对齐原平台 databaseBoard?tab=student（教师数据看板）
 */
(function () {
  const HA_DATA = {
    subjectVolume: [
      { className: '高一1班', math: 42, chinese: 28, english: 18 },
      { className: '高一2班', math: 38, chinese: 32, english: 22 },
      { className: '高一3班', math: 35, chinese: 30, english: 25 },
    ],
    submitRate: [
      { name: '高一1班', value: 100 },
      { name: '高一2班', value: 96 },
      { name: '高一3班', value: 88 },
    ],
    accuracy: [
      { name: '高一1班', value: 86 },
      { name: '高一2班', value: 82 },
      { name: '高一3班', value: 79 },
    ],
    weakPoints: [
      { name: '一元二次方程根的判别式', subject: '数学', mastery: 52 },
      { name: '文言文虚词用法辨析', subject: '语文', mastery: 58 },
      { name: '定语从句关系代词', subject: '英语', mastery: 61 },
      { name: '函数图像平移与变换', subject: '数学', mastery: 63 },
      { name: '古诗鉴赏表现手法', subject: '语文', mastery: 65 },
    ],
    wrongQuestions: [
      { title: '已知函数 f(x)=x²-4x+3，求其最小值', knowledge: '二次函数最值', count: 38, rate: 42 },
      { title: '下列句子中「之」字用法与其他三项不同的是', knowledge: '文言文虚词', count: 31, rate: 36 },
      { title: '选择正确的关系代词填空：The book ___ I bought...', knowledge: '定语从句', count: 27, rate: 32 },
      { title: '解方程：2x²-5x+2=0', knowledge: '一元二次方程', count: 24, rate: 29 },
      { title: '阅读理解：推断作者写作意图', knowledge: '阅读推断', count: 21, rate: 25 },
    ],
  };

  function getPageRoot() {
    return document.getElementById('page-homework-manage');
  }

  function isAnalysisVisible() {
    const view = document.getElementById('hmAnalysisView');
    return view && !view.classList.contains('hidden');
  }

  function showHomeworkList() {
    document.getElementById('hmListView')?.classList.remove('hidden');
    document.getElementById('hmAnalysisView')?.classList.add('hidden');
    if (window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.delete('hmView');
      window.history.replaceState({}, '', url);
    }
  }

  function showHomeworkAnalysis() {
    document.getElementById('hmListView')?.classList.add('hidden');
    const view = document.getElementById('hmAnalysisView');
    if (!view) return;
    view.classList.remove('hidden');
    renderHomeworkAnalysis();
    if (window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set('hmView', 'analysis');
      window.history.replaceState({}, '', url);
    }
  }

  function renderSubjectVolume() {
    const el = document.getElementById('haChartSubjectVolume');
    if (!el) return;
    const max = Math.max(
      ...HA_DATA.subjectVolume.flatMap((c) => [c.math, c.chinese, c.english]),
      1
    );
    const barH = (v) => `${Math.round((v / max) * 120)}px`;

    el.innerHTML = `
      <div class="ha-chart-bars-inner">
        ${HA_DATA.subjectVolume
          .map(
            (c) => `
          <div class="ha-bar-group">
            <div class="ha-bar-stack">
              <div class="ha-bar ha-bar-math" style="height:${barH(c.math)}" title="数学 ${c.math}"></div>
              <div class="ha-bar ha-bar-chinese" style="height:${barH(c.chinese)}" title="语文 ${c.chinese}"></div>
              <div class="ha-bar ha-bar-english" style="height:${barH(c.english)}" title="英语 ${c.english}"></div>
            </div>
            <div class="ha-bar-label">${c.className}</div>
          </div>
        `
          )
          .join('')}
      </div>
      <div class="ha-bar-legend">
        <span class="ha-legend-item"><span class="ha-legend-dot ha-bar-math"></span>数学</span>
        <span class="ha-legend-item"><span class="ha-legend-dot ha-bar-chinese"></span>语文</span>
        <span class="ha-legend-item"><span class="ha-legend-dot ha-bar-english"></span>英语</span>
      </div>
    `;
  }

  function renderBarRows(containerId, rows, fillClass) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = rows
      .map(
        (row) => `
      <div class="ha-chart-row">
        <span class="ha-chart-row-name">${row.name}</span>
        <div class="ha-chart-row-track">
          <div class="ha-chart-row-fill ${fillClass || ''}" style="width:${row.value}%"></div>
        </div>
        <span class="ha-chart-row-value">${row.value}%</span>
      </div>
    `
      )
      .join('');
  }

  function renderWeakPoints() {
    const el = document.getElementById('haWeakPoints');
    if (!el) return;
    el.innerHTML = HA_DATA.weakPoints
      .map(
        (item) => `
      <div class="ha-weak-item">
        <span class="ha-weak-name" title="${item.name}">${item.name}</span>
        <span class="ha-weak-tag">${item.subject}</span>
        <div class="ha-weak-track">
          <div class="ha-weak-fill" style="width:${item.mastery}%"></div>
        </div>
        <span class="ha-weak-rate">${item.mastery}%</span>
      </div>
    `
      )
      .join('');
  }

  function renderWrongQuestions() {
    const tbody = document.getElementById('haWrongQuestions');
    if (!tbody) return;
    tbody.innerHTML = HA_DATA.wrongQuestions
      .map(
        (row, i) => `
      <tr>
        <td><span class="ha-rank ${i < 3 ? 'ha-rank-top' : ''}">${i + 1}</span></td>
        <td>
          <div class="ha-wrong-title">${row.title}</div>
          <div class="ha-wrong-kp">${row.knowledge}</div>
        </td>
        <td>${row.count}</td>
        <td><strong style="color:#f53f3f">${row.rate}%</strong></td>
      </tr>
    `
      )
      .join('');
  }

  function renderHomeworkAnalysis() {
    renderSubjectVolume();
    renderBarRows('haChartSubmit', HA_DATA.submitRate);
    renderBarRows('haChartAccuracy', HA_DATA.accuracy, 'ha-chart-row-fill--cyan');
    renderWeakPoints();
    renderWrongQuestions();
  }

  function bindHomeworkAnalysis() {
    const root = getPageRoot();
    if (!root || root.dataset.haBound === '1') return;
    root.dataset.haBound = '1';

    document.getElementById('hmOpenAnalysisBtn')?.addEventListener('click', (e) => {
      e.preventDefault();
      showHomeworkAnalysis();
    });

    document.getElementById('hmBackFromAnalysis')?.addEventListener('click', (e) => {
      e.preventDefault();
      showHomeworkList();
    });

    document.getElementById('haQueryBtn')?.addEventListener('click', () => {
      renderHomeworkAnalysis();
    });
  }

  function tryOpenFromQuery() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('hmView') === 'analysis' && getPageRoot() && !getPageRoot().classList.contains('hidden')) {
      showHomeworkAnalysis();
    }
  }

  function initHomeworkAnalysis() {
    bindHomeworkAnalysis();
    tryOpenFromQuery();
  }

  window.showHomeworkAnalysis = showHomeworkAnalysis;
  window.showHomeworkList = showHomeworkList;
  window.initHomeworkAnalysis = initHomeworkAnalysis;
  window.isHomeworkAnalysisVisible = isAnalysisVisible;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHomeworkAnalysis);
  } else {
    initHomeworkAnalysis();
  }
})();
