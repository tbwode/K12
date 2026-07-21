/**
 * 资源广场 resSquareV2 — 图示还原 + 拖拽布局 + 自选类型
 */
(function () {
  const LAYOUT_KEY = 'aiSchoolResourceSquareLayout';
  const TYPES_KEY = 'aiSchoolResourceSquareTypes';

  const RSQ_RESOURCE_TYPES = [
    { id: 'xuean', label: '学案', icon: '📋', layout: 'list', theme: 'purple' },
    { id: 'kejian', label: '课件', icon: '📊', layout: 'sidebar', theme: 'blue' },
    { id: 'zuoye', label: '作业', icon: '📝', layout: 'sidebar', theme: 'cyan' },
    { id: 'shijuan', label: '试卷', icon: '📄', layout: 'simple', theme: 'blue' },
    { id: 'jiaoan', label: '教案', icon: '📖', layout: 'list', theme: 'purple' },
    { id: 'jiaocan', label: '教参', icon: '📚', layout: 'simple', theme: 'violet' },
    { id: 'shifanke', label: '示范课', icon: '🎬', layout: 'gallery', theme: 'violet' },
    { id: 'shipin', label: '视频', icon: '▶️', layout: 'list', theme: 'blue' },
    { id: 'lunwen', label: '论文', icon: '📰', layout: 'list', theme: 'purple' },
    { id: 'fangan', label: '方案', icon: '📁', layout: 'list', theme: 'cyan' },
    { id: 'jianghuagao', label: '讲话稿', icon: '🎤', layout: 'simple', theme: 'purple' },
    { id: 'wengao', label: '文稿', icon: '✍️', layout: 'list', theme: 'blue' },
    { id: 'keti', label: '课题', icon: '🔬', layout: 'list', theme: 'violet' },
    { id: 'huodong', label: '活动', icon: '🎉', layout: 'list', theme: 'cyan' },
  ];

  const DEFAULT_TYPE_ORDER = RSQ_RESOURCE_TYPES.map((t) => t.id);
  const DEFAULT_TYPE_VISIBLE = ['kejian', 'jiaoan', 'xuean', 'zuoye', 'shijuan', 'jiaocan', 'shifanke'];

  const FIXED_MODULES = ['featured-lessons', 'featured-teachers', 'featured-masters', 'featured-schools'];
  const ALL_RANK_MODULES = [
    'rank-brave',
    'rank-hot-top',
    'rank-leader',
    'rank-subject',
    'rank-upload',
    'rank-usage',
    'rank-latest',
  ];

  const DEFAULT_MODULE_ORDER = [
    'hero',
    ...ALL_RANK_MODULES,
    ...DEFAULT_TYPE_VISIBLE.map((id) => `type-${id}`),
    ...FIXED_MODULES,
  ];

  let rankCarouselIndex = 0;

  const LATEST_UPLOADS = [
    {
      title: '沁园春·雪 毛泽东-【木牍中考·课时A计划】',
      official: true,
      time: '刚刚',
      tags: ['课件', '语文', '九年级', '统编版'],
      date: '2024-08-14',
    },
    {
      title: '沁园春·雪 毛泽东-【木牍中考·课时A计划】',
      time: '刚刚',
      tags: ['课件', '语文', '九年级', '统编版'],
      date: '2024-08-14',
    },
    {
      title: '《春》赏析教学课件',
      time: '5分钟前',
      tags: ['课件', '语文', '八年级'],
      date: '2024-08-14',
    },
    {
      title: '九年级语文单元复习学案',
      time: '1小时前',
      tags: ['学案', '语文', '九年级'],
      date: '2024-08-13',
    },
    {
      title: '《醉翁亭记》备课综合包',
      time: '2小时前',
      tags: ['备课综合', '语文'],
      date: '2024-08-13',
    },
  ];

  const BROWSE_TREE = [
    {
      unit: '第一单元',
      open: true,
      lessons: [
        { name: '秋天的怀念', badge: 'new' },
        { name: '散文诗二首', badge: 'new', active: true },
        { name: '世说新语二则', badge: 'new' },
        { name: '写作 学会记事', badge: 'new' },
      ],
    },
    {
      unit: '第二单元',
      open: true,
      lessons: [
        { name: '藤野先生', badge: 'review' },
        { name: '回忆鲁迅先生', badge: 'new' },
        { name: '写作 学写传记', badge: 'new' },
      ],
    },
    { unit: '第三单元', open: false, lessons: [] },
    { unit: '第四单元', open: false, lessons: [] },
    { unit: '第五单元', open: false, lessons: [] },
    { unit: '第六单元', open: false, lessons: [] },
  ];

  const BROWSE_ITEMS = [
    {
      title: '沁园春·雪 毛泽东-【木牍中考·课时A计划】九年级语文',
      type: '课件',
      tags: ['初中', '八年级', '语文', '统编版 (2024)', '章…', '节…', '知识点…'],
      size: '263.70kb',
      date: '2024-08-14',
      author: '张老师',
      views: 100,
      downloads: 100,
      likes: 100,
      shares: 100,
      badges: ['深圳实验学校…', '名师资源', '名校资源'],
    },
  ];

  const RANK_DETAIL = {
    upload: {
      cols: ['排名', '上传者', '所属学校', '类型', '上传数量'],
      rows: [
        { rank: 1, name: '赵老师', school: '集团总部', type: '个人', count: 248 },
        { rank: 2, name: '李老师', school: '第一分校', type: '个人', count: 235 },
        { rank: 3, name: '王老师', school: '第二分校', type: '个人', count: 198 },
        { rank: 4, name: '张老师', school: '第三分校', type: '个人', count: 156 },
        { rank: 5, name: '陈老师', school: '集团总部', type: '个人', count: 128 },
      ],
    },
    hot: {
      cols: ['排名', '资源', '所属学校', '下载量', '使用量'],
      rows: [
        { rank: 1, name: '初中数学七年级上册全套教案', school: '集团总部', downloads: 2341, count: 8019 },
        { rank: 2, name: '物理实验操作视频教程', school: '第一分校', downloads: 1987, count: 6543 },
        { rank: 3, name: '化学元素周期表记忆法', school: '第二分校', downloads: 1654, count: 5234 },
        { rank: 4, name: '英语语法精讲PPT课件', school: '第三分校', downloads: 1432, count: 4567 },
        { rank: 5, name: '历史时间轴梳理图', school: '集团总部', downloads: 1289, count: 3987 },
      ],
    },
    usage: {
      cols: ['排名', '上传者', '所属学校', '类型', '使用数量'],
      rows: [
        { rank: 1, name: '赵老师', school: '集团总部', type: '个人', count: 312 },
        { rank: 2, name: '李老师', school: '第一分校', type: '个人', count: 278 },
        { rank: 3, name: '王老师', school: '第二分校', type: '个人', count: 245 },
      ],
    },
    subject: {
      cols: ['排名', '学科', '贡献之星', '所属学校', '资源数量'],
      rows: [
        { rank: 1, name: '语文', star: '李四', school: '深外光明学校', count: 248 },
        { rank: 2, name: '数学', star: '王五', school: '深圳中学', count: 235 },
        { rank: 3, name: '英语', star: '赵六', school: '红岭中学', count: 198 },
      ],
    },
  };

  const LEGACY_MODULE_MAP = {
    search: 'hero',
    banner: null,
    shortcuts: 'hero',
    'type-nav': 'hero',
    hot: null,
    latest: 'rank-hot',
    'rank-latest': 'rank-hot',
    ranking: 'rank-usage',
    'rank-subject': 'rank-upload',
    school: null,
    subject: null,
    official: null,
    tags: null,
  };

  const TYPE_DATA = {
    kejian: {
      units: ['第一单元/春...', '第一单元/春...', '第二单元/夏...'],
      items: [
        {
          title: '《春》赏析教学课件',
          badge: 'star',
          file: 'pdf',
          tags: ['课件', '语文', '名师资源', '统编版 (2024)'],
          size: '263.70kb',
          date: '2024-08-14',
          author: '张老师',
          views: 100,
          downloads: 100,
          likes: 100,
        },
        {
          title: '《济南的冬天》写景手法课件',
          badge: 'school',
          file: 'pdf',
          tags: ['课件', '语文', '校本资源'],
          size: '198.20kb',
          date: '2024-08-12',
          author: '李老师',
          views: 86,
          downloads: 72,
          likes: 45,
        },
        {
          title: '春天写景佳作赏析 wma',
          file: 'wma',
          tags: ['课件', '语文', '音频'],
          size: '12.5MB',
          date: '2024-08-10',
          author: '王老师',
          views: 64,
          downloads: 38,
          likes: 22,
        },
      ],
    },
    jiaoan: {
      items: [
        {
          title: '第03讲 《湖心亭看雪》新课预习讲义 教师版',
          badge: 'hot',
          tags: ['教案', '语文', '九年级', '统编版 (2024)'],
          size: '180.46KB',
          date: '2026-03-28',
          views: 128,
          downloads: 56,
          likes: 12,
        },
        {
          title: '中考模拟作文写作指导 教师版',
          badge: 'school',
          tags: ['教案', '语文', '中考复习'],
          size: '176.32KB',
          date: '2026-03-27',
          views: 96,
          downloads: 41,
          likes: 8,
        },
        {
          title: '第9讲 《艾青诗选》导读教案',
          badge: 'official',
          tags: ['教案', '语文', '九年级'],
          size: '165.10KB',
          date: '2026-03-26',
          views: 88,
          downloads: 35,
          likes: 6,
        },
      ],
    },
    xuean: {
      items: [
        {
          title: '2025·广东广州·中考真题 导学案',
          badge: 'hot',
          tags: ['学案', '语文', '中考'],
          size: '320KB',
          date: '2025-05-20',
          views: 156,
          downloads: 68,
          likes: 24,
        },
        {
          title: '第三单元 游目骋怀 整合学案',
          tags: ['学案', '语文', '大单元'],
          size: '280KB',
          date: '2025-05-18',
          views: 98,
          downloads: 42,
          likes: 15,
        },
        {
          title: '第6课 《我看》导学案',
          tags: ['学案', '语文', '九年级'],
          size: '245KB',
          date: '2025-05-15',
          views: 76,
          downloads: 31,
          likes: 9,
        },
      ],
    },
    zuoye: {
      units: ['第一单元', '第二单元', '第三单元'],
      items: [
        {
          title: '《春》课后阅读理解作业',
          badge: 'official',
          file: 'doc',
          tags: ['作业', '语文', '统编版 (2024)'],
          size: '180.46KB',
          date: '2026-03-28',
          author: 'Tim Wong',
          views: 88,
          downloads: 32,
        },
        {
          title: '《春》景物仿写小练笔',
          file: 'doc',
          tags: ['作业', '语文', '写作训练'],
          size: '120KB',
          date: '2026-03-27',
          author: '李老师',
          views: 72,
          downloads: 28,
          likes: 5,
        },
        {
          title: '《春》字词积累与赏析作业',
          file: 'doc',
          tags: ['作业', '语文'],
          size: '98KB',
          date: '2026-03-26',
          author: '王老师',
          views: 65,
          downloads: 22,
        },
      ],
    },
    shijuan: {
      simple: [
        { title: '2025·广东广州·中考语文真题卷', tags: ['hot'] },
        { title: '三年级数学期中检测卷', tags: ['school'] },
        { title: '四年级语文单元测试卷', tags: ['official'] },
      ],
    },
    jiaocan: {
      simple: [
        { title: '统编版语文教师教学参考书摘', tags: ['star'] },
        { title: '北师大版数学教参节选', tags: ['school'] },
        { title: '英语教参 Unit 3 精读', tags: ['official'] },
      ],
    },
    shifanke: {
      gallery: [
        { title: '《我是中国人》示范课', badge: 'star', desc: '一年级语文 · 课堂实录', date: '2024-08-14', color: '#f2796b' },
        { title: '分数加减法公开课', badge: 'hot', desc: '三年级数学', date: '2024-08-12', color: '#f2796b' },
        { title: '写作训练示范', badge: 'school', desc: '九年级语文', date: '2024-08-10', color: '#f2796b' },
        { title: '古诗趣味课', badge: 'official', desc: '六年级语文', date: '2024-08-08', color: '#f2796b' },
      ],
    },
  };

  let draggedModule = null;
  let stackEl = null;
  let typeState = { order: [...DEFAULT_TYPE_ORDER], visible: [...DEFAULT_TYPE_VISIBLE] };
  let panelDraft = null;
  let dragSortBound = false;

  function getModuleId(el) {
    return el.getAttribute('data-rsq-module-id') || '';
  }

  function isTypeModuleId(id) {
    return id.startsWith('type-');
  }

  function getTypeDef(id) {
    return RSQ_RESOURCE_TYPES.find((t) => t.id === id);
  }

  function loadTypeState() {
    try {
      const saved = JSON.parse(localStorage.getItem(TYPES_KEY) || 'null');
      if (saved?.order?.length && saved?.visible) {
        const valid = new Set(RSQ_RESOURCE_TYPES.map((t) => t.id));
        typeState = {
          order: saved.order.filter((id) => valid.has(id)),
          visible: saved.visible.filter((id) => valid.has(id)),
        };
        RSQ_RESOURCE_TYPES.forEach((t) => {
          if (!typeState.order.includes(t.id)) typeState.order.push(t.id);
        });
      }
    } catch (e) {
      typeState = { order: [...DEFAULT_TYPE_ORDER], visible: [...DEFAULT_TYPE_VISIBLE] };
    }
  }

  function saveTypeState() {
    try {
      localStorage.setItem(TYPES_KEY, JSON.stringify(typeState));
    } catch (e) {
      /* ignore */
    }
  }

  function migrateLayout(saved) {
    if (!saved?.length) return [...DEFAULT_MODULE_ORDER];
    const mapped = saved.map((id) => LEGACY_MODULE_MAP[id] ?? id).filter(Boolean);
    return [...new Set(mapped)];
  }

  function getAllModules() {
    return [
      ...document.querySelectorAll('#rsqModuleStack .rsq-draggable'),
      ...document.querySelectorAll('#rsqRankTrack .rsq-draggable'),
    ];
  }

  function isRankModuleId(id) {
    return id.startsWith('rank-');
  }

  function getRankTrack() {
    return document.getElementById('rsqRankTrack');
  }

  function getRankSlides() {
    return [...(getRankTrack()?.querySelectorAll('.rsq-module-rank') || [])];
  }

  function placeModule(el, target, before) {
    const id = getModuleId(el);
    if (isRankModuleId(id)) {
      const track = getRankTrack();
      if (!track) return;
      if (target && isRankModuleId(getModuleId(target))) {
        if (before) track.insertBefore(el, target);
        else track.insertBefore(el, target.nextElementSibling);
      } else {
        track.appendChild(el);
      }
      updateRankCarousel(false);
      return;
    }
    if (id === 'hero') {
      stackEl?.prepend(el);
      return;
    }
    if (isTypeModuleId(id)) {
      const anchor = stackEl?.querySelector('[data-rsq-module-id="featured-teachers"]');
      if (target && isTypeModuleId(getModuleId(target)) && target !== el) {
        if (before) stackEl.insertBefore(el, target);
        else stackEl.insertBefore(el, target.nextElementSibling);
      } else if (anchor) {
        stackEl.insertBefore(el, anchor);
      }
      return;
    }
    if (FIXED_MODULES.includes(id)) {
      stackEl?.appendChild(el);
      return;
    }
    if (target && target !== el) {
      if (before) stackEl.insertBefore(el, target);
      else stackEl.insertBefore(el, target.nextElementSibling);
    } else {
      stackEl?.appendChild(el);
    }
  }

  function getLayoutOrder() {
    const order = [];
    if (stackEl?.querySelector('[data-rsq-module-id="hero"]')) order.push('hero');
    getRankTrack()?.querySelectorAll('.rsq-draggable').forEach((m) => order.push(getModuleId(m)));
    stackEl?.querySelectorAll('.rsq-type-module').forEach((m) => order.push(getModuleId(m)));
    FIXED_MODULES.forEach((id) => {
      if (stackEl?.querySelector(`[data-rsq-module-id="${id}"]`)) order.push(id);
    });
    return order;
  }

  function saveLayout() {
    try {
      localStorage.setItem(LAYOUT_KEY, JSON.stringify(getLayoutOrder()));
    } catch (e) {
      /* ignore */
    }
  }

  function restoreLayout(order) {
    if (!stackEl || !order?.length) return;
    const map = new Map(getAllModules().map((el) => [getModuleId(el), el]));
    order.forEach((id) => {
      const el = map.get(id);
      if (el) placeModule(el, null, false);
    });
  }

  function resetLayout() {
    typeState = { order: [...DEFAULT_TYPE_ORDER], visible: [...DEFAULT_TYPE_VISIBLE] };
    saveTypeState();
    renderTypeModules();
    restoreLayout(DEFAULT_MODULE_ORDER);
    try {
      localStorage.setItem(LAYOUT_KEY, JSON.stringify(DEFAULT_MODULE_ORDER));
    } catch (e) {
      /* ignore */
    }
    bindModuleDragSort(true);
    rankCarouselIndex = 0;
    updateRankCarousel(false);
    setRankVisible(true);
    setRankBoardBtnActive(true);
    setWaterfallVisible(true);
  }

  function setRankBoardBtnActive(active) {
    const btn = document.getElementById('rsqRankBoardBtn');
    if (!btn) return;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  }

  function setRankVisible(show) {
    document.getElementById('rsqRankCarouselWrap')?.classList.toggle('is-hidden', !show);
    if (show) updateRankCarousel(false);
  }

  function updateRankCarousel(animate) {
    const track = getRankTrack();
    const slides = getRankSlides();
    if (!track || !slides.length) return;

    const maxIndex = Math.max(0, slides.length - 3);
    rankCarouselIndex = Math.max(0, Math.min(rankCarouselIndex, maxIndex));

    const offset = 12.5 - rankCarouselIndex * 25;
    track.style.transition = animate === false ? 'none' : '';
    track.style.transform = `translateX(${offset}%)`;

    slides.forEach((slide, i) => {
      slide.classList.remove('is-center', 'is-peek', 'is-far');
      const rel = i - rankCarouselIndex;
      if (rel >= 0 && rel <= 2) slide.classList.add('is-center');
      else if (rel === -1 || rel === 3) slide.classList.add('is-peek');
      else slide.classList.add('is-far');
    });

    const prev = document.getElementById('rsqRankPrev');
    const next = document.getElementById('rsqRankNext');
    if (prev) prev.disabled = rankCarouselIndex <= 0;
    if (next) next.disabled = rankCarouselIndex >= maxIndex;
  }

  function setWaterfallVisible(show) {
    stackEl?.querySelectorAll('.rsq-type-module').forEach((el) => {
      el.classList.toggle('is-hidden', !show);
    });
    document.getElementById('rsqTypeEmptyHint')?.classList.toggle('hidden', show && typeState.visible.length > 0);
  }

  function showRsqView(view) {
    const home = document.getElementById('rsqHomeView');
    const browse = document.getElementById('rsqBrowseView');
    const rank = document.getElementById('rsqRankDetailView');
    const fab = document.querySelector('#page-resource-square .rsq-fab');
    if (home) home.classList.toggle('hidden', view !== 'home');
    if (browse) browse.classList.toggle('hidden', view !== 'browse');
    if (rank) rank.classList.toggle('hidden', view !== 'rank');
    if (fab) fab.classList.toggle('hidden', view !== 'home');
    document.getElementById('page-resource-square')?.scrollTo({ top: 0, behavior: 'auto' });
  }

  function renderLatestList() {
    const list = document.getElementById('rsqLatestList');
    if (!list) return;
    list.innerHTML = LATEST_UPLOADS.map(
      (item) => `
      <li class="rsq-latest-item">
        <div class="rsq-latest-title-row">
          <span class="rsq-latest-file">MKV</span>
          <h4>${item.title}</h4>
          ${item.official ? '<span class="rsq-latest-official">官方</span>' : ''}
          <span class="rsq-latest-time">${item.time}</span>
        </div>
        <div class="rsq-latest-tags">${item.tags.map((t) => `<span>${t}</span>`).join('')}</div>
        <div class="rsq-latest-date">🕐 ${item.date}</div>
      </li>`
    ).join('');
  }

  function renderBrowseTree() {
    const tree = document.getElementById('rsqBrowseTree');
    if (!tree) return;
    tree.innerHTML = BROWSE_TREE.map(
      (u) => `
      <li class="rsq-tree-unit">
        <button type="button" data-rsq-unit-toggle>${u.open ? '▾' : '▸'} ${u.unit}</button>
        ${
          u.lessons.length
            ? `<ul class="rsq-tree-lessons" style="display:${u.open ? 'block' : 'none'}">${u.lessons
                .map(
                  (l) => `
              <li><button type="button" class="${l.active ? 'active' : ''}">
                <span class="rsq-lesson-badge ${l.badge === 'review' ? 'review' : 'new'}">${l.badge === 'review' ? '复习' : '新授'}</span>
                ${l.name}
              </button></li>`
                )
                .join('')}</ul>`
            : ''
        }
      </li>`
    ).join('');
  }

  function renderBrowseList() {
    const list = document.getElementById('rsqBrowseList');
    if (!list) return;
    const cards = [];
    for (let i = 0; i < 5; i += 1) {
      BROWSE_ITEMS.forEach((item) => {
        cards.push(item);
      });
    }
    list.innerHTML = cards
      .map(
        (item) => `
      <article class="rsq-browse-card">
        <span class="rsq-file-block rsq-file-pdf">PDF</span>
        <div style="flex:1;min-width:0">
          <div class="rsq-resource-title-row">
            <span class="rsq-meta-tag rsq-meta-tag-type">${item.type}</span>
            <h4>${item.title}</h4>
            ${(item.badges || []).map((b) => `<span class="rsq-school-tag">${b}</span>`).join('')}
          </div>
          <div class="rsq-meta-tags">${item.tags.map((t) => `<span class="rsq-meta-tag">${t}</span>`).join('')}</div>
          <div class="rsq-resource-stats">
            <span>${item.size}</span><span>${item.date}</span><span>${item.author}</span>
            <span>👁 ${item.views}</span><span>↓ ${item.downloads}</span><span>♥ ${item.likes}</span><span>↗ ${item.shares}</span>
          </div>
        </div>
        <div class="rsq-browse-card-actions">
          <button type="button" class="rsq-browse-action">下载</button>
          <button type="button" class="rsq-browse-action">收藏</button>
          <button type="button" class="rsq-browse-action">保存至数据空间</button>
        </div>
      </article>`
      )
      .join('');
  }

  function renderRankDetail(tab) {
    const data = RANK_DETAIL[tab] || RANK_DETAIL.upload;
    const thead = document.getElementById('rsqRankDetailThead');
    const tbody = document.getElementById('rsqRankDetailBody');
    if (!thead || !tbody) return;
    thead.innerHTML = `<tr>${data.cols.map((c) => `<th>${c}</th>`).join('')}</tr>`;
    tbody.innerHTML = data.rows
      .map((row) => {
        const rankCls = row.rank <= 3 ? `top${row.rank}` : '';
        const trCls = row.rank <= 3 ? `rank-${row.rank}` : '';
        if (tab === 'hot') {
          return `<tr class="${trCls}">
            <td><span class="rsq-rank-num ${rankCls}">${row.rank}</span></td>
            <td><div class="rsq-rank-uploader"><span class="rsq-latest-file">教</span><div><strong>${row.name}</strong> <small>(点击查看)</small></div></div></td>
            <td>${row.school}</td>
            <td>${row.downloads}</td>
            <td><span class="rsq-rank-count">${row.count}</span></td>
          </tr>`;
        }
        if (tab === 'subject') {
          return `<tr class="${trCls}">
            <td><span class="rsq-rank-num ${rankCls}">${row.rank}</span></td>
            <td><strong>${row.name}</strong></td>
            <td>${row.star}</td>
            <td>${row.school}</td>
            <td><span class="rsq-rank-count">${row.count}</span></td>
          </tr>`;
        }
        return `<tr class="${trCls}">
          <td><span class="rsq-rank-num ${rankCls}">${row.rank}</span></td>
          <td><div class="rsq-rank-uploader"><span class="rsq-avatar">${row.name[0]}</span><div><strong>${row.name}</strong> <small>(点击查看)</small></div></div></td>
          <td>${row.school}</td>
          <td><span class="rsq-type-pill">${row.type}</span></td>
          <td><span class="rsq-rank-count">${row.count}</span></td>
        </tr>`;
      })
      .join('');
  }

  function openBrowse(keyword) {
    const input = document.getElementById('rsqBrowseSearchInput');
    if (input && keyword) input.value = keyword;
    renderBrowseTree();
    renderBrowseList();
    showRsqView('browse');
  }

  function openRankDetail(tab) {
    document.querySelectorAll('.rsq-rank-detail-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-rsq-rank-tab') === tab);
    });
    renderRankDetail(tab);
    showRsqView('rank');
  }

  function clearDropState() {
    stackEl?.classList.remove('is-drag-over');
    document.querySelectorAll('.rsq-draggable').forEach((m) => m.classList.remove('is-drop-target', 'is-dragging'));
  }

  function getDropTarget(x, y) {
    const items = getAllModules().filter((el) => !el.classList.contains('is-dragging'));
    if (!items.length) return { target: null, before: true };
    let closest = null;
    let minDist = Infinity;
    items.forEach((el) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const d = (x - cx) ** 2 + (y - cy) ** 2;
      if (d < minDist) {
        minDist = d;
        closest = el;
      }
    });
    if (!closest) return { target: null, before: true };
    const r = closest.getBoundingClientRect();
    const before = y < r.top + r.height / 2 - 8 || (Math.abs(y - (r.top + r.height / 2)) <= 8 && x < r.left + r.width / 2);
    return { target: closest, before };
  }

  function appendDragChrome(module) {
    const surface = module.querySelector('.rsq-drag-surface') || module;
    if (surface.querySelector('.dashboard-drag-chrome')) return;
    const chrome = document.createElement('div');
    chrome.className = 'dashboard-drag-chrome';
    chrome.setAttribute('aria-hidden', 'true');
    chrome.innerHTML = `
      <span class="dashboard-drag-grip"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      <span class="dashboard-drag-bar dashboard-drag-bar-top"></span>
      <span class="dashboard-drag-bar dashboard-drag-bar-left"></span>
      <span class="dashboard-drag-bar dashboard-drag-bar-right"></span>
      <span class="dashboard-drag-bar dashboard-drag-bar-bottom"></span>
      <span class="dashboard-drag-corner"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M8 8h8v8M16 8l-8 8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
    surface.appendChild(chrome);
  }

  function setupDraggableModule(module) {
    module.setAttribute('draggable', 'true');
    appendDragChrome(module);
    module.querySelector('.rsq-drag-surface')?.setAttribute('title', '拖拽调整模块位置');
    if (module.dataset.rsqDragBound === '1') return;
    module.dataset.rsqDragBound = '1';
    module.addEventListener('dragstart', (e) => {
      const blocked = e.target.closest(
        'a, button, input, textarea, select, label, .rsq-resource-item, .rsq-simple-row, .rsq-gallery-card, .rsq-unit-tab, .rsq-type-check, .rsq-hero-search input, .rsq-hot-table'
      );
      if (blocked && !e.target.closest('.rsq-drag-surface')) {
        e.preventDefault();
        return;
      }
      draggedModule = module;
      module.classList.add('is-dragging');
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', getModuleId(module));
    });
    module.addEventListener('dragend', () => {
      draggedModule = null;
      clearDropState();
    });
  }

  function bindModuleDragSort(force) {
    stackEl = document.getElementById('rsqModuleStack');
    if (!stackEl) return;

    let saved = null;
    try {
      saved = JSON.parse(localStorage.getItem(LAYOUT_KEY) || 'null');
    } catch (e) {
      saved = null;
    }

    const layout = migrateLayout(saved);
    const known = new Set(getAllModules().map(getModuleId));
    const merged = layout.filter((id) => known.has(id));
    typeState.order
      .filter((id) => typeState.visible.includes(id))
      .forEach((id) => {
        const mid = `type-${id}`;
        if (!merged.includes(mid) && known.has(mid)) merged.push(mid);
      });
    FIXED_MODULES.forEach((id) => {
      if (!merged.includes(id) && known.has(id)) merged.push(id);
    });
    restoreLayout(merged.length ? merged : DEFAULT_MODULE_ORDER);

    getAllModules().forEach(setupDraggableModule);

    if (!dragSortBound) {
      stackEl.addEventListener('dragover', (e) => {
        if (!draggedModule) return;
        e.preventDefault();
        clearDropState();
        stackEl.classList.add('is-drag-over');
        getDropTarget(e.clientX, e.clientY).target?.classList.add('is-drop-target');
      });
      stackEl.addEventListener('drop', (e) => {
        if (!draggedModule) return;
        e.preventDefault();
        const { target, before } = getDropTarget(e.clientX, e.clientY);
        if (target && target !== draggedModule) placeModule(draggedModule, target, before);
        else placeModule(draggedModule, null, false);
        saveLayout();
        syncTypeOrderFromLayout();
        clearDropState();
      });
      stackEl.addEventListener('dragleave', (e) => {
        if (!stackEl.contains(e.relatedTarget)) stackEl.classList.remove('is-drag-over');
      });
      dragSortBound = true;
    }
  }

  function syncTypeOrderFromLayout() {
    const order = getAllModules()
      .map(getModuleId)
      .filter(isTypeModuleId)
      .map((id) => id.replace(/^type-/, ''));
    if (!order.length) return;
    typeState.order = [...order, ...typeState.order.filter((id) => !order.includes(id))];
    saveTypeState();
  }

  function badgeHtml(key) {
    const map = {
      star: ['rsq-badge-star', '名师'],
      hot: ['rsq-badge-hot', '热门'],
      school: ['rsq-badge-school', '校本'],
      official: ['rsq-badge-official', '官方'],
    };
    const [cls, text] = map[key] || [];
    return cls ? `<span class="rsq-badge ${cls}">${text}</span>` : '';
  }

  function renderStats(item) {
    const parts = [];
    if (item.size) parts.push(`<span>${item.size}</span>`);
    if (item.date) parts.push(`<span>${item.date}</span>`);
    if (item.author) parts.push(`<span>${item.author}</span>`);
    if (item.views != null) parts.push(`<span>👁 ${item.views}</span>`);
    if (item.downloads != null) parts.push(`<span>↓ ${item.downloads}</span>`);
    if (item.likes != null) parts.push(`<span>♥ ${item.likes}</span>`);
    return parts.join('');
  }

  function renderTags(tags, typeLabel) {
    return (tags || [])
      .map((t, i) => {
        const isType = i === 0 || t === typeLabel;
        return `<span class="rsq-meta-tag${isType ? ' rsq-meta-tag-type' : ''}">${t}</span>`;
      })
      .join('');
  }

  function renderResourceItem(item, typeLabel) {
    const fileBlock = item.file
      ? `<span class="rsq-file-block rsq-file-${item.file}">${item.file === 'pdf' ? 'PDF' : item.file === 'wma' ? 'wma' : 'DOC'}</span>`
      : '';
    const inner = `
      <div class="rsq-resource-title-row">
        <h4>${item.title}</h4>
        ${item.badge ? badgeHtml(item.badge) : ''}
      </div>
      <div class="rsq-meta-tags">${renderTags(item.tags, typeLabel)}</div>
      <div class="rsq-resource-stats">${renderStats(item)}</div>`;
    if (fileBlock) {
      return `<article class="rsq-resource-item rsq-resource-item-with-file">${fileBlock}<div>${inner}</div></article>`;
    }
    return `<article class="rsq-resource-item">${inner}</article>`;
  }

  function renderTypeModule(typeId) {
    const def = getTypeDef(typeId);
    const data = TYPE_DATA[typeId];
    if (!def) return '';

    const wide = def.layout === 'gallery' ? ' is-wide' : '';
    let body = '';

    if (def.layout === 'gallery' && data?.gallery) {
      body = `<div class="rsq-type-card-body rsq-gallery-body">${data.gallery
        .map(
          (g) => `
        <article class="rsq-gallery-card">
          <div class="rsq-gallery-thumb" style="background:linear-gradient(135deg,${g.color},#fde8e6)">
            ${g.badge ? badgeHtml(g.badge) : ''}
          </div>
          <h4>${g.title}</h4>
          <p>${g.desc}</p>
          <span class="rsq-gallery-date">🕐 ${g.date}</span>
        </article>`
        )
        .join('')}</div>`;
    } else if (def.layout === 'simple' && data?.simple) {
      body = `<div class="rsq-type-card-body rsq-simple-list">${data.simple
        .map(
          (row) => `
        <div class="rsq-simple-row">
          <span>${row.title}</span>
          <div class="rsq-simple-tags">${(row.tags || []).map((t) => badgeHtml(t)).join('')}</div>
        </div>`
        )
        .join('')}</div>`;
    } else if (def.layout === 'sidebar' && data) {
      const units = (data.units || [])
        .map((u, i) => `<li><button type="button" class="rsq-unit-tab${i === 0 ? ' active' : ''}">${u}</button></li>`)
        .join('');
      const items = (data.items || []).map((it) => renderResourceItem(it, def.label)).join('');
      body = `<div class="rsq-type-card-body has-sidebar"><ul class="rsq-unit-tabs">${units}</ul><div class="rsq-resource-list">${items}</div></div>`;
    } else {
      const items = (data?.items || []).map((it) => renderResourceItem(it, def.label)).join('');
      body = `<div class="rsq-type-card-body"><div class="rsq-resource-list">${items || '<p class="rsq-type-empty">暂无资源</p>'}</div></div>`;
    }

    return `
      <section class="rsq-module rsq-module-type rsq-draggable rsq-type-module${wide}" data-rsq-module-id="type-${typeId}" data-rsq-type-id="${typeId}" id="rsqTypeSection-${typeId}">
        <div class="rsq-type-card rsq-theme-${def.theme} rsq-drag-surface">
          <header class="rsq-type-card-head">
            <div class="rsq-type-card-title"><span class="rsq-type-icon">${def.icon}</span><h3>${def.label}</h3></div>
            <a href="#" class="rsq-type-more" data-rsq-prevent>查看更多 &gt;</a>
          </header>
          ${body}
        </div>
      </section>`;
  }

  function renderTypeModules() {
    stackEl = document.getElementById('rsqModuleStack');
    const anchor = stackEl?.querySelector('[data-rsq-module-id="featured-teachers"]');
    if (!stackEl || !anchor) return;

    stackEl.querySelectorAll('.rsq-type-module').forEach((el) => el.remove());

    const visible = typeState.order.filter((id) => typeState.visible.includes(id));
    const fragment = document.createDocumentFragment();
    const temp = document.createElement('div');
    visible.forEach((id) => {
      temp.innerHTML = renderTypeModule(id).trim();
      if (temp.firstElementChild) fragment.appendChild(temp.firstElementChild);
    });

    stackEl.insertBefore(fragment, anchor);
    document.getElementById('rsqTypeEmptyHint')?.classList.toggle('hidden', visible.length > 0);

    bindModuleDragSort(true);
    bindUnitTabs();
    bindPreventLinks();
  }

  function bindUnitTabs() {
    document.querySelectorAll('.rsq-type-module .rsq-unit-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        tab.closest('.rsq-type-card-body')?.querySelectorAll('.rsq-unit-tab').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
      });
    });
  }

  function bindPreventLinks() {
    document.querySelectorAll('#page-resource-square [data-rsq-prevent]').forEach((el) => {
      if (el.dataset.rsqBound) return;
      el.dataset.rsqBound = '1';
      el.addEventListener('click', (e) => e.preventDefault());
    });
  }

  function bindRankCarousel() {
    document.getElementById('rsqRankPrev')?.addEventListener('click', () => {
      rankCarouselIndex -= 1;
      updateRankCarousel(true);
    });
    document.getElementById('rsqRankNext')?.addEventListener('click', () => {
      rankCarouselIndex += 1;
      updateRankCarousel(true);
    });
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => updateRankCarousel(false), 120);
    });
    updateRankCarousel(false);
  }

  function openTypePanel() {
    panelDraft = { order: [...typeState.order], visible: [...typeState.visible] };
    renderTypePanelList();
    document.getElementById('rsqTypeCustomizePanel')?.classList.remove('hidden');
  }

  function closeTypePanel() {
    document.getElementById('rsqTypeCustomizePanel')?.classList.add('hidden');
    panelDraft = null;
  }

  function renderTypePanelList() {
    const list = document.getElementById('rsqTypeCustomizeList');
    if (!list || !panelDraft) return;
    list.innerHTML = panelDraft.order
      .map((id) => {
        const def = getTypeDef(id);
        if (!def) return '';
        return `
          <li class="rsq-type-customize-item" draggable="true" data-rsq-panel-type="${id}">
            <span class="rsq-type-drag-handle">⋮⋮</span>
            <label class="rsq-type-check">
              <input type="checkbox" value="${id}" ${panelDraft.visible.includes(id) ? 'checked' : ''}>
              <span>${def.label}</span>
            </label>
          </li>`;
      })
      .join('');

    let draggedItem = null;
    list.querySelectorAll('.rsq-type-customize-item').forEach((item) => {
      item.addEventListener('dragstart', (e) => {
        if (e.target.closest('input')) {
          e.preventDefault();
          return;
        }
        draggedItem = item;
        item.classList.add('is-dragging');
      });
      item.addEventListener('dragend', () => {
        item.classList.remove('is-dragging');
        draggedItem = null;
      });
    });
    list.addEventListener('dragover', (e) => {
      if (!draggedItem) return;
      e.preventDefault();
      const after = [...list.querySelectorAll('.rsq-type-customize-item:not(.is-dragging)')].find((el) => {
        const b = el.getBoundingClientRect();
        return e.clientY < b.top + b.height / 2;
      });
      if (after) list.insertBefore(draggedItem, after);
      else list.appendChild(draggedItem);
    });
    list.addEventListener('drop', (e) => {
      if (!draggedItem || !panelDraft) return;
      e.preventDefault();
      panelDraft.order = [...list.querySelectorAll('.rsq-type-customize-item')].map((el) => el.dataset.rsqPanelType);
    });
    list.querySelectorAll('input').forEach((input) => {
      input.addEventListener('change', () => {
        const id = input.value;
        if (input.checked) {
          if (!panelDraft.visible.includes(id)) panelDraft.visible.push(id);
        } else {
          panelDraft.visible = panelDraft.visible.filter((v) => v !== id);
        }
      });
    });
  }

  function applyTypePanel() {
    if (!panelDraft?.visible.length) {
      window.alert('请至少选择一种资源类型');
      return;
    }
    typeState = { order: [...panelDraft.order], visible: [...panelDraft.visible] };
    saveTypeState();
    renderTypeModules();
    const types = typeState.order.filter((id) => typeState.visible.includes(id)).map((id) => `type-${id}`);
    restoreLayout(['hero', ...ALL_RANK_MODULES, ...types, ...FIXED_MODULES]);
    rankCarouselIndex = 0;
    updateRankCarousel(false);
    saveLayout();
    closeTypePanel();
  }

  function bindTypeCustomize() {
    document.getElementById('rsqCustomizeTypesBtn')?.addEventListener('click', openTypePanel);
    document.getElementById('rsqTypeSaveBtn')?.addEventListener('click', applyTypePanel);
    document.querySelectorAll('[data-rsq-close-panel]').forEach((el) => el.addEventListener('click', closeTypePanel));
    document.getElementById('rsqTypeSelectAll')?.addEventListener('click', () => {
      if (panelDraft) {
        panelDraft.visible = [...panelDraft.order];
        renderTypePanelList();
      }
    });
    document.getElementById('rsqTypeSelectNone')?.addEventListener('click', () => {
      if (panelDraft) {
        panelDraft.visible = [];
        renderTypePanelList();
      }
    });
    document.getElementById('rsqTypeResetDefault')?.addEventListener('click', () => {
      if (panelDraft) {
        panelDraft.order = [...DEFAULT_TYPE_ORDER];
        panelDraft.visible = [...DEFAULT_TYPE_VISIBLE];
        renderTypePanelList();
      }
    });
  }

  function bindInteractions() {
    document.getElementById('rsqRankBoardBtn')?.addEventListener('click', () => {
      const wrap = document.getElementById('rsqRankCarouselWrap');
      const next = wrap?.classList.contains('is-hidden');
      setRankVisible(next);
      setRankBoardBtnActive(next);
    });
    document.getElementById('rsqBackTop')?.addEventListener('click', () => {
      document.getElementById('page-resource-square')?.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.getElementById('rsqHeroSearchBtn')?.addEventListener('click', () => {
      const kw = document.getElementById('rsqHeroSearchInput')?.value?.trim();
      openBrowse(kw || '');
    });
    document.getElementById('rsqHeroSearchInput')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        openBrowse(e.target.value.trim());
      }
    });
    document.getElementById('rsqBrowseSearchBtn')?.addEventListener('click', () => {
      renderBrowseList();
    });
    document.getElementById('rsqBackFromBrowse')?.addEventListener('click', () => showRsqView('home'));
    document.getElementById('rsqBackFromRank')?.addEventListener('click', () => showRsqView('home'));

    document.getElementById('rsqStatRangeBtn')?.addEventListener('click', () => {
      document.getElementById('rsqStatRangeModal')?.classList.remove('hidden');
    });
    document.querySelectorAll('[data-rsq-close-stat]').forEach((el) => {
      el.addEventListener('click', () => document.getElementById('rsqStatRangeModal')?.classList.add('hidden'));
    });

    document.querySelectorAll('[data-rsq-open-rank]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openRankDetail(el.getAttribute('data-rsq-open-rank') || 'upload');
      });
    });

    document.querySelectorAll('.rsq-rank-detail-tab').forEach((tab) => {
      tab.addEventListener('click', () => openRankDetail(tab.getAttribute('data-rsq-rank-tab') || 'upload'));
    });

    document.getElementById('rsqSourcePills')?.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-rsq-source]');
      if (!btn) return;
      document.querySelectorAll('#rsqSourcePills button').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });

    document.getElementById('rsqBrowseTypeNav')?.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-rsq-browse-type]');
      if (!btn) return;
      document.querySelectorAll('#rsqBrowseTypeNav button').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });

    document.getElementById('rsqBrowseTree')?.addEventListener('click', (e) => {
      const toggle = e.target.closest('[data-rsq-unit-toggle]');
      if (toggle) {
        const lessons = toggle.parentElement?.querySelector('.rsq-tree-lessons');
        if (lessons) {
          const open = lessons.style.display !== 'none';
          lessons.style.display = open ? 'none' : 'block';
          toggle.textContent = `${open ? '▸' : '▾'} ${toggle.textContent.replace(/^[▾▸]\s*/, '')}`;
        }
        return;
      }
      const lesson = e.target.closest('.rsq-tree-lessons button');
      if (lesson) {
        document.querySelectorAll('.rsq-tree-lessons button').forEach((b) => b.classList.remove('active'));
        lesson.classList.add('active');
      }
    });
  }

  function initResourceSquarePage() {
    loadTypeState();
    renderLatestList();
    renderTypeModules();
    bindModuleDragSort();
    bindInteractions();
    bindRankCarousel();
    bindPreventLinks();
    showRsqView('home');
    setWaterfallVisible(true);
    setRankVisible(true);
    setRankBoardBtnActive(true);
  }

  window.showResourceSquareHome = function () {
    showRsqView('home');
  };

  /** 从全局搜索等入口进入资源浏览并带入关键词 */
  window.openResourceSquareSearch = function (keyword) {
    openBrowse((keyword || '').trim());
  };

  window.initResourceSquarePage = initResourceSquarePage;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initResourceSquarePage);
  } else {
    initResourceSquarePage();
  }
})();
