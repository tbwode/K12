/**
 * 企微数据驾驶舱 — 数据中心 · data.wecom
 *
 * Mock 数据按《石厦学校数据接口文档 v1.0》字段名组织，返回结构与接口一致：
 *   分页：{ code, total, rows, msg }
 *   单值：{ code, data, msg }
 * 接入真实后端时，只需把下方 MOCK_API 内每个方法替换为对应 fetch 即可，
 * 渲染层（renderXxx）与聚合层无需改动。
 *
 * 字段来源（接口 / VO）：
 *   校部     getAllCampus                 CampusVO
 *   学期     getAllTerm / getCurrentTerm  TermVO
 *   周次     getAllWeek                   WeekVO
 *   社团课   getSchoolCourseList          SchoolCourseVO
 *   校队课   getSchoolTeamList            SchoolCourseVO（同结构）
 *   学生评价 getStudentEvaluationList     StudentTermEvaluationItemValueVO
 *   班级评比 getEvaluationList            EvaluationContentVO
 *   教师请假 getTeacherLeaveList          TeacherLeaveVO
 *   学生     getTermClassStudentByCampusIdAndTermId  TermClassStudentVO
 *   教师     ⚠ 文档仅 getUserById（单查），无列表接口 → Mock 占位 SystemUserVO
 *
 * 依赖：ECharts（页面已全局引入）
 */
(function () {
  'use strict';

  const BRAND = '#e63323';
  const BRAND_CORAL = '#f2796b';
  const INK_3 = '#8b9ab2';   // 深色主题下轴标签/辅助文字
  const INK_4 = '#5f6e87';
  const LINE = '#28344c';    // 深色网格线
  const GLOW = 'rgba(230, 51, 35, 0.55)';  // 图表发光色

  // ============================================================
  // Mock 数据集（字段名对齐接口文档）
  // ============================================================

  // --- 基础数据：校部 CampusVO（枚举：小学部 / 中学部） ---
  const DATASET_CAMPUS = [
    { id: 1, campusName: '小学部', defaulted: true,  seq: 1, enabled: true },
    { id: 2, campusName: '中学部', defaulted: false, seq: 2, enabled: true },
  ];

  // --- 基础数据：学期 TermVO（termStatus: 1=进行中/当前） ---
  const DATASET_TERM = [
    { id: 101, termName: '2025-2026学年第二学期', startDate: '2026-02-16', endDate: '2026-07-05', termSeq: 2, termStatus: 1, startYear: 2025 },
    { id: 102, termName: '2025-2026学年第一学期', startDate: '2025-09-01', endDate: '2026-01-16', termSeq: 1, termStatus: 0, startYear: 2025 },
    { id: 103, termName: '2024-2025学年第二学期', startDate: '2025-02-17', endDate: '2025-07-04', termSeq: 2, termStatus: 0, startYear: 2024 },
    { id: 104, termName: '2024-2025学年第一学期', startDate: '2024-09-02', endDate: '2025-01-17', termSeq: 1, termStatus: 0, startYear: 2024 },
  ];

  // --- 基础数据：周次 WeekVO（当前学期 101，共 20 周，当前第 12 周） ---
  const DATASET_WEEK = Array.from({ length: 20 }, (_, i) => {
    const seq = i + 1;
    return {
      id: 1010 + seq,
      weekName: `第 ${seq} 周`,
      weekSeq: seq,
      termId: 101,
      startDate: '',   // 真实接口返回 ISO 日期；Mock 省略具体日期
      endDate: '',
      termName: '2025-2026学年第二学期',
    };
  });

  // --- 社团课 SchoolCourseVO（termId=101） ---
  // numLimit=总人数上限，studentCount=已选人数，teacherName=开课教师
  const DATASET_SCHOOL_COURSE = [
    { id: 5001, name: '少儿编程社团', describe: 'Scratch 图形化编程入门', campusId: 1, termId: 101, teacherId: 201, teacherName: '王明远', numLimit: 40, studentCount: 38, gradeCode: 'G4', weekDay: '周三', location: '本部机房1', category: '科技', status: 1, enable: true, multipleTeacher: false },
    { id: 5002, name: '合唱艺术团',   describe: '校级合唱团排练',     campusId: 1, termId: 101, teacherId: 202, teacherName: '李思雨', numLimit: 50, studentCount: 46, gradeCode: 'G5', weekDay: '周二', location: '本部音乐厅', category: '艺术', status: 1, enable: true, multipleTeacher: false },
    { id: 5003, name: '围棋社',       describe: '围棋启蒙与对弈',     campusId: 2, termId: 101, teacherId: 203, teacherName: '陈志强', numLimit: 30, studentCount: 24, gradeCode: 'G3', weekDay: '周四', location: '东校区活动室', category: '智力', status: 1, enable: true, multipleTeacher: false },
    { id: 5004, name: '机器人创客社', describe: 'VEX 机器人搭建',     campusId: 1, termId: 101, teacherId: 204, teacherName: '赵海涛', numLimit: 35, studentCount: 33, gradeCode: 'G6', weekDay: '周五', location: '本部创客空间', category: '科技', status: 1, enable: true, multipleTeacher: false },
    { id: 5005, name: '水墨画社',     describe: '国画基础',           campusId: 1, termId: 101, teacherId: 205, teacherName: '孙雅琴', numLimit: 28, studentCount: 21, gradeCode: 'G4', weekDay: '周一', location: '西校区美术室', category: '艺术', status: 1, enable: true, multipleTeacher: false },
    { id: 5006, name: '英语戏剧社',   describe: '英文短剧排演',       campusId: 2, termId: 101, teacherId: 206, teacherName: '周文静', numLimit: 32, studentCount: 28, gradeCode: 'G5', weekDay: '周三', location: '东校区报告厅', category: '语言', status: 1, enable: true, multipleTeacher: false },
    { id: 5007, name: '篮球社',       describe: '篮球基础与战术',     campusId: 1, termId: 101, teacherId: 207, teacherName: '吴俊杰', numLimit: 36, studentCount: 30, gradeCode: 'G6', weekDay: '周四', location: '本部体育馆', category: '体育', status: 1, enable: true, multipleTeacher: false },
    { id: 5008, name: '科学实验社',   describe: '趣味物理化学实验',   campusId: 2, termId: 101, teacherId: 208, teacherName: '郑慧敏', numLimit: 30, studentCount: 27, gradeCode: 'G5', weekDay: '周二', location: '国际部实验室', category: '科技', status: 1, enable: true, multipleTeacher: false },
    { id: 5009, name: '书法社',       describe: '硬笔/毛笔书法',      campusId: 1, termId: 101, teacherId: 209, teacherName: '黄国栋', numLimit: 26, studentCount: 19, gradeCode: 'G3', weekDay: '周五', location: '西校区书法室', category: '艺术', status: 1, enable: true, multipleTeacher: false },
    { id: 5010, name: '摄影社',       describe: '摄影构图与后期',     campusId: 2, termId: 101, teacherId: 210, teacherName: '林晓彤', numLimit: 24, studentCount: 22, gradeCode: 'G6', weekDay: '周一', location: '东校区美术室', category: '艺术', status: 1, enable: true, multipleTeacher: false },
    { id: 5011, name: '街舞社',       describe: 'Hip-hop 街舞',       campusId: 1, termId: 101, teacherId: 211, teacherName: '高翔宇', numLimit: 34, studentCount: 31, gradeCode: 'G5', weekDay: '周五', location: '本部舞蹈房', category: '艺术', status: 1, enable: true, multipleTeacher: false },
    { id: 5012, name: '古筝社',       describe: '古筝演奏基础',       campusId: 2, termId: 101, teacherId: 212, teacherName: '何静怡', numLimit: 22, studentCount: 18, gradeCode: 'G4', weekDay: '周三', location: '国际部音乐室', category: '艺术', status: 1, enable: true, multipleTeacher: false },
  ];

  // --- 校队课 SchoolCourseVO（同结构，type 区分；termId=101） ---
  const DATASET_SCHOOL_TEAM = [
    { id: 6001, name: '校田径队', describe: '田径训练', campusId: 1, termId: 101, teacherId: 213, teacherName: '刘建国', numLimit: 30, studentCount: 28, gradeCode: 'G5', weekDay: '周一', location: '本部田径场', category: '校队', status: 1, enable: true, multipleTeacher: false },
    { id: 6002, name: '校足球队', describe: '足球训练', campusId: 1, termId: 101, teacherId: 214, teacherName: '张伟峰', numLimit: 25, studentCount: 24, gradeCode: 'G6', weekDay: '周二', location: '本部足球场', category: '校队', status: 1, enable: true, multipleTeacher: false },
    { id: 6003, name: '校篮球队', describe: '篮球训练', campusId: 2, termId: 101, teacherId: 207, teacherName: '吴俊杰', numLimit: 20, studentCount: 19, gradeCode: 'G6', weekDay: '周四', location: '东校区体育馆', category: '校队', status: 1, enable: true, multipleTeacher: false },
    { id: 6004, name: '校排球队', describe: '排球训练', campusId: 2, termId: 101, teacherId: 215, teacherName: '钱红梅', numLimit: 22, studentCount: 18, gradeCode: 'G5', weekDay: '周三', location: '东校区体育馆', category: '校队', status: 1, enable: true, multipleTeacher: false },
    { id: 6005, name: '校游泳队', describe: '游泳训练', campusId: 1, termId: 101, teacherId: 216, teacherName: '孙大海', numLimit: 24, studentCount: 20, gradeCode: 'G4', weekDay: '周五', location: '西校区游泳馆', category: '校队', status: 1, enable: true, multipleTeacher: false },
    { id: 6006, name: '校乒乓球队', describe: '乒乓球训练', campusId: 1, termId: 101, teacherId: 217, teacherName: '马志远', numLimit: 18, studentCount: 16, gradeCode: 'G5', weekDay: '周二', location: '西校区乒乓球馆', category: '校队', status: 1, enable: true, multipleTeacher: false },
    { id: 6007, name: '校羽毛球队', describe: '羽毛球训练', campusId: 2, termId: 101, teacherId: 218, teacherName: '冯丽华', numLimit: 20, studentCount: 17, gradeCode: 'G6', weekDay: '周四', location: '国际部体育馆', category: '校队', status: 1, enable: true, multipleTeacher: false },
    { id: 6008, name: '校啦啦操队', describe: '啦啦操训练', campusId: 1, termId: 101, teacherId: 219, teacherName: '蒋甜甜', numLimit: 26, studentCount: 23, gradeCode: 'G5', weekDay: '周三', location: '本部舞蹈房', category: '校队', status: 1, enable: true, multipleTeacher: false },
    { id: 6009, name: '校击剑队', describe: '击剑训练', campusId: 2, termId: 101, teacherId: 220, teacherName: '韩青松', numLimit: 16, studentCount: 12, gradeCode: 'G6', weekDay: '周一', location: '国际部击剑馆', category: '校队', status: 1, enable: true, multipleTeacher: false },
    { id: 6010, name: '校网球队', describe: '网球训练', campusId: 2, termId: 101, teacherId: 221, teacherName: '杨晓晨', numLimit: 18, studentCount: 15, gradeCode: 'G5', weekDay: '周五', location: '东校区网球场', category: '校队', status: 1, enable: true, multipleTeacher: false },
  ];

  // --- 学生评价 StudentTermEvaluationItemValueVO（termId=101） ---
  // indexTypeCode=评价大类，indexCode/indexName=评价项，indexValue=分值(字符串)
  // --- 学生评价 StudentTermEvaluationItemValueVO（termId=101） ---
  // 真实接口 VO 仅 9 字段；一级评分项/学生姓名/学号/性别/年级/班级名/校部 为前端关联扩展字段。
  // 评价项两级结构：一级评分项（语文/数学/…）→ 二级评价项（期末/书写能力/总评/…）
  // 部分一级评分项无二级（如体育/音乐/班主任寄语），仅直接评分
  // 每个一级评分项的二级评价项；空数组 = 仅有一级评分项（无二级）
  const EVAL_ITEMS_MAP = {
    '语文': ['期末', '书写能力', '总评'],
    '数学': ['期末', '计算能力', '总评'],
    '英语': ['期末', '口语表达', '总评'],
    '科学': ['期末', '动手实践', '总评'],
    '道德与法治': ['期末', '总评'],
    '体育': [],
    '音乐': [],
    '美术': [],
    '信息技术': [],
    '书法': [],
    '综合': [],
    '心理': [],
    '劳动': [],
    '文明礼仪': ['言谈举止', '仪容仪表'],
    '学习态度': ['作业质量'],
    '卫生习惯': ['卫生值日', '日常保洁'],
    '社会交往': ['活动参与', '沟通合作'],
    '班主任寄语': [],
    '荣誉记录': [],
    '家长评价': [],
    '自我评价': [],
  };
  const STUDENT_EVAL_SUBJECTS = Object.keys(EVAL_ITEMS_MAP);
  // 各年级评价项不一致（每个年级仅有部分一级评分项）
  const GRADE_EVAL_SUBJECTS = {
    'G1': ['语文', '数学', '英语', '体育', '音乐', '美术', '文明礼仪', '学习态度'],
    'G2': ['语文', '数学', '英语', '科学', '体育', '音乐', '卫生习惯'],
    'G3': ['语文', '数学', '英语', '科学', '信息技术', '美术', '社会交往'],
    'G4': ['语文', '数学', '英语', '科学', '书法', '综合', '班主任寄语'],
    'G5': ['语文', '数学', '英语', '科学', '心理', '劳动', '荣誉记录'],
    'G6': ['语文', '数学', '英语', '科学', '道德与法治', '自我评价', '家长评价'],
  };
  const STUDENT_EVAL_CLASSES = [
    { termClassId: 1, campusId: 1, gradeCode: 'G1', gradeName: '一年级', termClassName: '一(1)班' },
    { termClassId: 2, campusId: 1, gradeCode: 'G2', gradeName: '二年级', termClassName: '二(1)班' },
    { termClassId: 3, campusId: 2, gradeCode: 'G3', gradeName: '三年级', termClassName: '三(1)班' },
    { termClassId: 4, campusId: 2, gradeCode: 'G4', gradeName: '四年级', termClassName: '四(1)班' },
    { termClassId: 5, campusId: 1, gradeCode: 'G5', gradeName: '五年级', termClassName: '五(1)班' },
    { termClassId: 6, campusId: 1, gradeCode: 'G6', gradeName: '六年级', termClassName: '六(1)班' },
  ];
  const STUDENT_NAMES = [
    '张明', '李华', '王芳', '刘强', '陈静', '杨阳',
    '赵磊', '孙琳', '周宇', '吴婷', '郑杰', '黄玲',
    '徐峰', '何敏', '高翔', '林彤', '罗刚', '宋雅',
  ];
  const SEX_MAP = { 1: '男', 2: '女' };

  function buildStudentEvalDataset() {
    const rows = [];
    let rid = 0;
    let sid = 1000;
    STUDENT_EVAL_CLASSES.forEach((cls, ci) => {
      for (let s = 0; s < 3; s++) {
        sid += 1;
        const studentName = STUDENT_NAMES[(ci * 3 + s) % STUDENT_NAMES.length];
        const gradeNum = cls.gradeCode.replace('G', '');
        const sno = `${gradeNum}${String(cls.termClassId).padStart(2, '0')}${String(s + 1).padStart(2, '0')}`;
        const sex = (s % 2 === 0) ? 1 : 2;
        const campus = DATASET_CAMPUS.find(c => c.id === cls.campusId);
        // 按年级获取该年级的评价项（各年级评价项不一致）
        const gradeSubjects = GRADE_EVAL_SUBJECTS[cls.gradeCode] || STUDENT_EVAL_SUBJECTS;
        gradeSubjects.forEach((subjectName, si) => {
          const items = EVAL_ITEMS_MAP[subjectName] || [];
          if (items.length === 0) {
            // 仅有一级评分项，无二级：indexName 存一级评分项名
            rid += 1;
            const score = 74 + ((ci * 3 + s + si * 5) % 25);
            const fullItemName = subjectName;
            rows.push({
              termId: 101, indexTypeCode: subjectName, indexCode: 'EVAL' + (si + 1),
              classId: cls.termClassId, studentId: sid, indexValue: String(score),
              indexName: fullItemName, displayName: fullItemName, relation: '',
              id: rid, campusId: cls.campusId, campusName: campus ? campus.campusName : '',
              termName: '2025-2026学年第二学期', gradeCode: cls.gradeCode, gradeName: cls.gradeName,
              termClassName: cls.termClassName, studentName, sno, sex,
              subjectName, indexTypeName: subjectName,
            });
          } else {
            // 有二级评价项：indexName 存 "一级评分项-二级评分项"
            items.forEach((itemName, ii) => {
              rid += 1;
              const score = 74 + ((ci * 3 + s + si * 5 + ii * 4) % 25);
              const fullItemName = subjectName + '-' + itemName;
              rows.push({
                termId: 101,
                indexTypeCode: subjectName,
                indexCode: 'EVAL' + (si + 1) + (ii + 1),
                classId: cls.termClassId,
                studentId: sid,
                indexValue: String(score),
                indexName: fullItemName,
                displayName: fullItemName,
                relation: '',
                id: rid,
                campusId: cls.campusId,
                campusName: campus ? campus.campusName : '',
                termName: '2025-2026学年第二学期',
                gradeCode: cls.gradeCode,
                gradeName: cls.gradeName,
                termClassName: cls.termClassName,
                studentName,
                sno,
                sex,
                subjectName,
                indexTypeName: subjectName,
              });
            });
          }
        });
      }
    });
    return rows;
  }
  const DATASET_STUDENT_EVAL = buildStudentEvalDataset();

  // --- 班级评比 EvaluationContentVO（termId=101） ---
  // termClassName=班级, evaluationItemName=评比项, score=得分, weekSeq=周次, evaluationDate=记录日期
  const CLASS_EVAL_CLASSES = [
    { termClassId: 1,  campusId: 1, gradeCode: 'G1', gradeName: '一年级', termClassName: '一(1)班' },
    { termClassId: 2,  campusId: 1, gradeCode: 'G1', gradeName: '一年级', termClassName: '一(2)班' },
    { termClassId: 3,  campusId: 1, gradeCode: 'G2', gradeName: '二年级', termClassName: '二(1)班' },
    { termClassId: 4,  campusId: 1, gradeCode: 'G2', gradeName: '二年级', termClassName: '二(2)班' },
    { termClassId: 5,  campusId: 2, gradeCode: 'G3', gradeName: '三年级', termClassName: '三(1)班' },
    { termClassId: 6,  campusId: 2, gradeCode: 'G3', gradeName: '三年级', termClassName: '三(2)班' },
    { termClassId: 7,  campusId: 2, gradeCode: 'G4', gradeName: '四年级', termClassName: '四(1)班' },
    { termClassId: 8,  campusId: 2, gradeCode: 'G4', gradeName: '四年级', termClassName: '四(2)班' },
    { termClassId: 9,  campusId: 1, gradeCode: 'G5', gradeName: '五年级', termClassName: '五(1)班' },
    { termClassId: 10, campusId: 1, gradeCode: 'G5', gradeName: '五年级', termClassName: '五(2)班' },
    { termClassId: 11, campusId: 1, gradeCode: 'G6', gradeName: '六年级', termClassName: '六(1)班' },
    { termClassId: 12, campusId: 1, gradeCode: 'G6', gradeName: '六年级', termClassName: '六(2)班' },
  ];
  const CLASS_EVAL_ITEMS = ['卫生常规', '课堂纪律', '两操表现', '文明礼仪'];
  const CLASS_EVAL_WEEKS = [
    { weekSeq: 8,  weekName: '第 8 周',  date: '2026-04-10' },
    { weekSeq: 10, weekName: '第 10 周', date: '2026-04-24' },
    { weekSeq: 12, weekName: '第 12 周', date: '2026-05-08' },
  ];
  const DATASET_CLASS_EVAL = [];
  CLASS_EVAL_CLASSES.forEach((cls, ci) => {
    const campus = DATASET_CAMPUS.find(c => c.id === cls.campusId);
    CLASS_EVAL_ITEMS.forEach(itemName => {
      CLASS_EVAL_WEEKS.forEach(w => {
        const score = 80 + ((ci * 3 + itemName.length + w.weekSeq) % 19);  // 80-98
        DATASET_CLASS_EVAL.push({
          id: DATASET_CLASS_EVAL.length + 1,
          campusId: cls.campusId,
          campusName: campus ? campus.campusName : '',
          termId: 101,
          termName: '2025-2026学年第二学期',
          weekId: 1010 + w.weekSeq,
          weekSeq: w.weekSeq,
          weekName: w.weekName,
          termClassId: cls.termClassId,
          termClassName: cls.termClassName,
          gradeCode: cls.gradeCode,
          gradeName: cls.gradeName,
          studentId: 0, evaluationItemId: 0,
          evaluationItemName: itemName,
          score, times: 1, content: '',
          evaluationUserId: 0, evaluationDate: w.date, checkType: 0, userType: 0,
          unusual: false, unusualUserId: 0, unusualContent: '', status: 1,
          studentName: '', evaluationParentName: '',
          evaluationUserName: '', evaluationStudentName: '',
          classCode: 1, unusualUserName: '',
        });
      });
    });
  });

  // --- 教师请假 TeacherLeaveVO（termId=101） ---
  // leaveType 枚举文档未给，Mock 假设：1事假 2病假 3婚假 4产假 5调休
  // status：0待审批 1已通过 2已驳回；leaveBeginPeriod/leaveEndPeriod：1上午 2下午
  // weekSeq：请假所在周（用于最近 7 周趋势）
  const LEAVE_TYPE_MAP = { 1: '事假', 2: '病假', 3: '婚假', 4: '产假', 5: '调休' };
  const LEAVE_STATUS_MAP = { 0: '待审批', 1: '已通过', 2: '已驳回' };
  const LEAVE_PERIOD_MAP = { 1: '上午', 2: '下午' };
  const DATASET_TEACHER_LEAVE = [
    { id: 7001, campusId: 1, campusName: '小学部', teacherId: 301, teacherName: '张老师', termId: 101, leaveType: 2, leaveBeginDate: '2026-03-23', leaveBeginPeriod: 1, leaveEndDate: '2026-03-24', leaveEndPeriod: 2, leaveDays: 2.5, leaveReason: '感冒发烧', status: 1, weekSeq: 6, termName: '2025-2026学年第二学期' },
    { id: 7002, campusId: 1, campusName: '小学部', teacherId: 302, teacherName: '李老师', termId: 101, leaveType: 1, leaveBeginDate: '2026-03-24', leaveBeginPeriod: 1, leaveEndDate: '2026-03-24', leaveEndPeriod: 2, leaveDays: 1, leaveReason: '家事', status: 1, weekSeq: 6, termName: '2025-2026学年第二学期' },
    { id: 7003, campusId: 2, campusName: '中学部', teacherId: 303, teacherName: '王老师', termId: 101, leaveType: 5, leaveBeginDate: '2026-03-25', leaveBeginPeriod: 1, leaveEndDate: '2026-03-25', leaveEndPeriod: 2, leaveDays: 0.5, leaveReason: '调休', status: 1, weekSeq: 6, termName: '2025-2026学年第二学期' },
    { id: 7004, campusId: 1, campusName: '小学部', teacherId: 304, teacherName: '陈老师', termId: 101, leaveType: 2, leaveBeginDate: '2026-03-30', leaveBeginPeriod: 1, leaveEndDate: '2026-03-31', leaveEndPeriod: 2, leaveDays: 2, leaveReason: '肠胃炎', status: 1, weekSeq: 7, termName: '2025-2026学年第二学期' },
    { id: 7005, campusId: 1, campusName: '小学部', teacherId: 305, teacherName: '刘老师', termId: 101, leaveType: 3, leaveBeginDate: '2026-03-31', leaveBeginPeriod: 1, leaveEndDate: '2026-04-04', leaveEndPeriod: 2, leaveDays: 5, leaveReason: '婚假', status: 1, weekSeq: 7, termName: '2025-2026学年第二学期' },
    { id: 7006, campusId: 1, campusName: '小学部', teacherId: 306, teacherName: '杨老师', termId: 101, leaveType: 1, leaveBeginDate: '2026-04-01', leaveBeginPeriod: 1, leaveEndDate: '2026-04-02', leaveEndPeriod: 2, leaveDays: 1.5, leaveReason: '事假', status: 0, weekSeq: 7, termName: '2025-2026学年第二学期' },
    { id: 7007, campusId: 2, campusName: '中学部', teacherId: 307, teacherName: '赵老师', termId: 101, leaveType: 2, leaveBeginDate: '2026-04-07', leaveBeginPeriod: 1, leaveEndDate: '2026-04-08', leaveEndPeriod: 2, leaveDays: 1.5, leaveReason: '发烧', status: 1, weekSeq: 8, termName: '2025-2026学年第二学期' },
    { id: 7008, campusId: 2, campusName: '中学部', teacherId: 308, teacherName: '黄老师', termId: 101, leaveType: 4, leaveBeginDate: '2026-03-16', leaveBeginPeriod: 1, leaveEndDate: '2026-05-16', leaveEndPeriod: 2, leaveDays: 60, leaveReason: '产假', status: 1, weekSeq: 6, termName: '2025-2026学年第二学期' },
    { id: 7009, campusId: 1, campusName: '小学部', teacherId: 309, teacherName: '周老师', termId: 101, leaveType: 5, leaveBeginDate: '2026-04-09', leaveBeginPeriod: 1, leaveEndDate: '2026-04-09', leaveEndPeriod: 2, leaveDays: 0.5, leaveReason: '调休', status: 1, weekSeq: 8, termName: '2025-2026学年第二学期' },
    { id: 7010, campusId: 1, campusName: '小学部', teacherId: 310, teacherName: '吴老师', termId: 101, leaveType: 1, leaveBeginDate: '2026-04-10', leaveBeginPeriod: 1, leaveEndDate: '2026-04-10', leaveEndPeriod: 2, leaveDays: 1, leaveReason: '事假', status: 2, weekSeq: 8, termName: '2025-2026学年第二学期' },
    { id: 7011, campusId: 1, campusName: '小学部', teacherId: 311, teacherName: '徐老师', termId: 101, leaveType: 2, leaveBeginDate: '2026-04-14', leaveBeginPeriod: 1, leaveEndDate: '2026-04-15', leaveEndPeriod: 2, leaveDays: 2, leaveReason: '感冒', status: 1, weekSeq: 9, termName: '2025-2026学年第二学期' },
    { id: 7012, campusId: 2, campusName: '中学部', teacherId: 312, teacherName: '孙老师', termId: 101, leaveType: 5, leaveBeginDate: '2026-04-16', leaveBeginPeriod: 1, leaveEndDate: '2026-04-16', leaveEndPeriod: 2, leaveDays: 0.5, leaveReason: '调休', status: 1, weekSeq: 9, termName: '2025-2026学年第二学期' },
    { id: 7013, campusId: 1, campusName: '小学部', teacherId: 313, teacherName: '朱老师', termId: 101, leaveType: 1, leaveBeginDate: '2026-04-22', leaveBeginPeriod: 1, leaveEndDate: '2026-04-23', leaveEndPeriod: 2, leaveDays: 1.5, leaveReason: '事假', status: 0, weekSeq: 10, termName: '2025-2026学年第二学期' },
    { id: 7014, campusId: 2, campusName: '中学部', teacherId: 314, teacherName: '马老师', termId: 101, leaveType: 2, leaveBeginDate: '2026-04-23', leaveBeginPeriod: 1, leaveEndDate: '2026-04-24', leaveEndPeriod: 2, leaveDays: 2, leaveReason: '发烧', status: 1, weekSeq: 10, termName: '2025-2026学年第二学期' },
    { id: 7015, campusId: 1, campusName: '小学部', teacherId: 315, teacherName: '郭老师', termId: 101, leaveType: 3, leaveBeginDate: '2026-04-28', leaveBeginPeriod: 1, leaveEndDate: '2026-04-30', leaveEndPeriod: 2, leaveDays: 3, leaveReason: '婚假', status: 1, weekSeq: 11, termName: '2025-2026学年第二学期' },
    { id: 7016, campusId: 1, campusName: '小学部', teacherId: 316, teacherName: '何老师', termId: 101, leaveType: 1, leaveBeginDate: '2026-05-05', leaveBeginPeriod: 1, leaveEndDate: '2026-05-05', leaveEndPeriod: 2, leaveDays: 1, leaveReason: '事假', status: 1, weekSeq: 12, termName: '2025-2026学年第二学期' },
    { id: 7017, campusId: 2, campusName: '中学部', teacherId: 317, teacherName: '罗老师', termId: 101, leaveType: 5, leaveBeginDate: '2026-05-06', leaveBeginPeriod: 1, leaveEndDate: '2026-05-06', leaveEndPeriod: 2, leaveDays: 0.5, leaveReason: '调休', status: 1, weekSeq: 12, termName: '2025-2026学年第二学期' },
    { id: 7018, campusId: 1, campusName: '小学部', teacherId: 318, teacherName: '高老师', termId: 101, leaveType: 2, leaveBeginDate: '2026-05-07', leaveBeginPeriod: 1, leaveEndDate: '2026-05-08', leaveEndPeriod: 2, leaveDays: 1.5, leaveReason: '感冒', status: 0, weekSeq: 12, termName: '2025-2026学年第二学期' },
  ];

  // --- 学生总数（按校部）---
  // 真实接口 getTermClassStudentByCampusIdAndTermId 返回分页 rows+total；此处仅 Mock total
  const MOCK_STUDENT_TOTAL_BY_CAMPUS = {
    '': 4862,   // 全部校部
    1: 3161,    // 小学部
    2: 1701,    // 中学部
  };

  // --- 学生评价覆盖率（Mock，已评价人数 / 应评价人数）---
  const MOCK_STUDENT_EVAL_COVERAGE = {
    '': 85.2,
    1: 86.0,    // 小学部
    2: 85.5,    // 中学部
  };

  // --- 教师总数 ---
  // ⚠ 文档仅 getUserById（单查），无教师列表接口；此处为 Mock 占位 total
  const MOCK_TEACHER_TOTAL_BY_CAMPUS = {
    '': 328,
    1: 214,   // 小学部
    2: 114,   // 中学部
  };

  // ============================================================
  // Mock API 层：返回结构与真实接口一致
  //   分页 → { code, total, rows, msg }
  //   单值 → { code, data, msg }
  // ============================================================
  function page(rows) { return { code: 200, total: rows.length, rows, msg: '操作成功' }; }
  function single(data) { return { code: 200, data, msg: '操作成功' }; }

  const MOCK_API = {
    // GET /api/ai/basedata/getAllCampus
    getAllCampus() { return page(DATASET_CAMPUS.slice()); },
    // GET /api/ai/basedata/getAllTerm
    getAllTerm() { return page(DATASET_TERM.slice()); },
    // GET /api/ai/basedata/getCurrentTerm
    getCurrentTerm() {
      const t = DATASET_TERM.find(x => x.termStatus === 1) || DATASET_TERM[0];
      return single(t);
    },
    // GET /api/ai/basedata/getAllWeek?termId=
    getAllWeek(termId) {
      const rows = DATASET_WEEK.filter(w => w.termId === termId);
      return page(rows);
    },
    // GET /api/ai/schoolcourse/getSchoolCourseList  （campusId/termId 过滤）
    getSchoolCourseList(campusId, termId) {
      const rows = DATASET_SCHOOL_COURSE.filter(r =>
        (campusId === '' || r.campusId === campusId) && r.termId === termId
      ).sort((a, b) => b.id - a.id);  // id 倒序 ≈ 最新
      return page(rows);
    },
    // GET /api/ai/schoolteam/getSchoolTeamList
    getSchoolTeamList(campusId, termId) {
      const rows = DATASET_SCHOOL_TEAM.filter(r =>
        (campusId === '' || r.campusId === campusId) && r.termId === termId
      ).sort((a, b) => b.id - a.id);
      return page(rows);
    },
    // GET /api/ai/studentevaluation/getStudentEvaluationList
    // 真实接口 VO 无 campusId；此处用扩展字段 campusId 支持按校部筛选。
    // campusId='' 或 termId=null/'' 表示不限。
    getStudentEvaluationList(campusId, termId) {
      const rows = DATASET_STUDENT_EVAL.filter(r =>
        (campusId === '' || campusId == null || r.campusId === campusId) &&
        (termId === null || termId === '' || r.termId === termId)
      );
      return page(rows);
    },
    // GET /api/ai/evaluation/getEvaluationList  （班级评比）
    // campusId='' 或 termId=null/'' 表示不限
    getEvaluationList(campusId, termId) {
      const rows = DATASET_CLASS_EVAL.filter(r =>
        (campusId === '' || campusId == null || r.campusId === campusId) &&
        (termId === null || termId === '' || r.termId === termId)
      );
      return page(rows);
    },
    // GET /api/ai/teacherleave/getTeacherLeaveList
    // campusId='' 或 termId=null/'' 表示不限
    getTeacherLeaveList(campusId, termId) {
      const rows = DATASET_TEACHER_LEAVE.filter(r =>
        (campusId === '' || campusId == null || r.campusId === campusId) &&
        (termId === null || termId === '' || r.termId === termId)
      );
      return page(rows);
    },
    // GET /api/ai/termclass/getTermClassStudentByCampusIdAndTermId （仅取 total）
    getStudentTotal(campusId, termId) {
      const total = MOCK_STUDENT_TOTAL_BY_CAMPUS[campusId] ?? 0;
      return { code: 200, total, rows: [], msg: '操作成功' };
    },
    // ⚠ 文档无教师列表接口；Mock 占位
    getTeacherTotal(campusId) {
      const total = MOCK_TEACHER_TOTAL_BY_CAMPUS[campusId] ?? 0;
      return { code: 200, total, rows: [], msg: '操作成功' };
    },
    // GET /api/ai/user/getUserById — 教师信息（Mock）
    getUserById(id) {
      const t = DATASET_TEACHER_LEAVE.find(r => r.teacherId === id)
        || DATASET_SCHOOL_COURSE.find(r => r.teacherId === id)
        || DATASET_SCHOOL_TEAM.find(r => r.teacherId === id);
      if (!t) return single(null);
      return single({ id: t.teacherId, loginName: (t.teacherName || '').replace('老师', '') + '_login', name: t.teacherName });
    },
    // GET /api/ai/basedata/getAllGrade — 年级列表
    getAllGrade() {
      const rows = [
        { gradeCode: 'G1', gradeName: '一年级', stage: 1, enabled: true },
        { gradeCode: 'G2', gradeName: '二年级', stage: 1, enabled: true },
        { gradeCode: 'G3', gradeName: '三年级', stage: 1, enabled: true },
        { gradeCode: 'G4', gradeName: '四年级', stage: 1, enabled: true },
        { gradeCode: 'G5', gradeName: '五年级', stage: 1, enabled: true },
        { gradeCode: 'G6', gradeName: '六年级', stage: 1, enabled: true },
      ];
      return page(rows);
    },
    // GET /api/ai/basedata/getAllPeriod — 节次列表
    getAllPeriod() {
      const rows = [
        { id: 1, periodName: '第一节', periodType: '上午', periodOrder: 1, startTime: '08:00', endTime: '08:40', enabled: true },
        { id: 2, periodName: '第二节', periodType: '上午', periodOrder: 2, startTime: '08:50', endTime: '09:30', enabled: true },
        { id: 3, periodName: '第三节', periodType: '上午', periodOrder: 3, startTime: '09:50', endTime: '10:30', enabled: true },
        { id: 4, periodName: '第四节', periodType: '上午', periodOrder: 4, startTime: '10:40', endTime: '11:20', enabled: true },
        { id: 5, periodName: '第五节', periodType: '下午', periodOrder: 5, startTime: '14:00', endTime: '14:40', enabled: true },
        { id: 6, periodName: '第六节', periodType: '下午', periodOrder: 6, startTime: '14:50', endTime: '15:30', enabled: true },
        { id: 7, periodName: '第七节', periodType: '下午', periodOrder: 7, startTime: '15:50', endTime: '16:30', enabled: true },
        { id: 8, periodName: '第八节', periodType: '下午', periodOrder: 8, startTime: '16:40', endTime: '17:20', enabled: true },
      ];
      return page(rows);
    },
    // GET /api/ai/basedata/getAllSubject — 科目列表
    getAllSubject() {
      const rows = STUDENT_EVAL_SUBJECTS.map((s, i) => ({ subjectCode: 'S' + (i + 1), subjectName: s, enabled: true }));
      return page(rows);
    },
    // GET /api/ai/termclass/getTermClass — 学期班级
    getTermClass(campusId, termId, gradeCode) {
      let rows = CLASS_EVAL_CLASSES.map(c => ({
        id: c.termClassId, campusId: c.campusId, campusName: resolveCampusName(c.campusId),
        termId: 101, termName: '2025-2026学年第二学期',
        gradeCode: c.gradeCode, gradeName: c.gradeName,
        termClassName: c.termClassName, headTeacherId: 0, headTeacherName: '—',
        classStatus: 1, registerYear: 2025,
      }));
      if (campusId !== '' && campusId != null) rows = rows.filter(r => r.campusId === campusId);
      if (gradeCode) rows = rows.filter(r => r.gradeCode === gradeCode);
      return page(rows);
    },
    // GET /api/ai/termclass/getTermClassStudentByTermClassId — 班级学生
    getTermClassStudentByTermClassId(termClassId) {
      const cls = CLASS_EVAL_CLASSES.find(c => c.termClassId === termClassId);
      if (!cls) return page([]);
      // 从学生评价数据派生学生名单
      const evalRows = MOCK_API.getStudentEvaluationList(cls.campusId, 101).rows || [];
      const seen = new Set();
      const students = [];
      evalRows.forEach(r => {
        if (r.termClassName === cls.termClassName && !seen.has(r.studentId)) {
          seen.add(r.studentId);
          students.push({
            id: r.studentId, name: r.studentName, sno: r.sno,
            termClassId, termClassName: r.termClassName,
            campusId: r.campusId, campusName: r.campusName,
            termId: 101, termName: '2025-2026学年第二学期',
            gradeCode: r.gradeCode, sex: r.sex, enrollmentDate: '2025-09-01', status: 1,
          });
        }
      });
      return page(students);
    },
  };

  // ============================================================
  // 字段说明（接口 VO 英文名 ↔ 中文名，源自 Ai接口文档1.0.pdf 属性表）
  // used: 本面板图表是否消费该字段
  // ============================================================
  const FIELD_DICT = {
    // StudentTermEvaluationItemValueVO — getStudentEvaluationList
    student: {
      vo: 'StudentTermEvaluationItemValueVO',
      api: 'GET /api/ai/studentevaluation/getStudentEvaluationList',
      fields: [
        { en: 'termId',           cn: '学期 ID',            used: true  },
        { en: 'indexTypeCode',    cn: '学生评价指标类型编码', used: true  },
        { en: 'indexCode',        cn: '学生评价指标编码',    used: false },
        { en: 'classId',          cn: '班级 ID',            used: true  },
        { en: 'studentId',        cn: '学生 ID',            used: true  },
        { en: 'indexValue',       cn: '学生评价指标值',      used: true  },
        { en: 'indexName',        cn: '评价项名称',          used: true  },
        { en: 'displayName',      cn: '展示名称',            used: false },
        { en: 'relation',         cn: '关联字符',            used: false },
      ],
      extFields: [
        { en: 'subjectName',   cn: '学科',     used: true  },
        { en: 'studentName',   cn: '学生姓名', used: true  },
        { en: 'sno',           cn: '学号',     used: true  },
        { en: 'sex',           cn: '性别',     used: true  },
        { en: 'gradeCode',     cn: '年级 code',used: true  },
        { en: 'gradeName',     cn: '年级名称', used: true  },
        { en: 'termClassName', cn: '班级名称', used: true  },
        { en: 'campusId',      cn: '校部 ID',  used: true  },
        { en: 'campusName',    cn: '校部名称', used: true  },
        { en: 'indexTypeName', cn: '评价类型名称', used: true },
      ],
    },
    // EvaluationContentVO — getEvaluationList（班级评比）
    class: {
      vo: 'EvaluationContentVO',
      api: 'GET /api/ai/evaluation/getEvaluationList',
      fields: [
        { en: 'id',                     cn: '内容 ID',       used: false },
        { en: 'campusId',               cn: '校部 ID',       used: true  },
        { en: 'termId',                 cn: '学期 ID',       used: true  },
        { en: 'weekId',                 cn: '周次',          used: false },
        { en: 'termClassId',            cn: '班级 ID',       used: false },
        { en: 'studentId',              cn: '学生 ID',       used: false },
        { en: 'evaluationItemId',       cn: '评价项 ID',     used: false },
        { en: 'score',                  cn: '分数',          used: true  },
        { en: 'times',                  cn: '次数',          used: false },
        { en: 'content',                cn: '内容',          used: false },
        { en: 'evaluationUserId',       cn: '评价人',        used: false },
        { en: 'evaluationDate',         cn: '评价时间',       used: true  },
        { en: 'checkType',              cn: '检查类型',       used: false },
        { en: 'userType',               cn: '用户类型',       used: false },
        { en: 'unusual',                cn: '异常反馈',       used: false },
        { en: 'unusualUserId',          cn: '异常反馈人',     used: false },
        { en: 'unusualContent',         cn: '异常反馈信息',   used: false },
        { en: 'status',                 cn: '状态',          used: false },
        { en: 'weekSeq',                cn: '周次',          used: true  },
        { en: 'campusName',             cn: '校部名称',       used: true  },
        { en: 'termName',               cn: '学期名称',       used: true  },
        { en: 'weekName',               cn: '周次名称',       used: true  },
        { en: 'termClassName',          cn: '班级名称',       used: true  },
        { en: 'studentName',            cn: '学生姓名',       used: false },
        { en: 'evaluationItemName',     cn: '评价项名称',     used: true  },
        { en: 'evaluationParentName',   cn: '评价父级名称',   used: false },
        { en: 'evaluationUserName',     cn: '评价用户名称',   used: false },
        { en: 'evaluationStudentName',  cn: '评价学生名称',   used: false },
        { en: 'gradeCode',              cn: '年级 code',     used: true  },
        { en: 'classCode',              cn: '班级 code',     used: false },
        { en: 'unusualUserName',        cn: '异常反馈人',     used: false },
      ],
    },
  };

  function fieldRows(fields) {
    return fields.map(f => `
      <tr>
        <td class="wdb-field-en">${escapeHtml(f.en)}</td>
        <td class="wdb-field-cn">${escapeHtml(f.cn)}</td>
        <td class="wdb-field-used">${f.used
          ? '<span class="used-yes">● 已用</span>'
          : '<span class="used-no">○ 未用</span>'}</td>
      </tr>
    `).join('');
  }

  function renderFieldRef(containerId, dictKey) {
    const el = document.getElementById(containerId);
    const dict = FIELD_DICT[dictKey];
    if (!el || !dict) return;
    const extSection = dict.extFields ? `
      <tr class="wdb-field-group-row"><td colspan="3">前端关联扩展字段（接口 VO 未提供，需后端补字段或前端 join 主数据）</td></tr>
      ${fieldRows(dict.extFields)}
    ` : '';
    el.innerHTML = `
      <div class="wdb-field-ref-title">
        <code>${escapeHtml(dict.vo)}</code>
        <span>${escapeHtml(dict.api)}</span>
      </div>
      <table class="wdb-field-table">
        <thead><tr><th>字段名（英文）</th><th>中文名</th><th>本面板使用</th></tr></thead>
        <tbody>${fieldRows(dict.fields)}${extSection}</tbody>
      </table>
    `;
  }

  function initFieldToggles() {
    document.querySelectorAll('[data-wdb-field]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.wdbField;
        const targetId = key === 'student' ? 'wdbStudentFieldRef' : 'wdbClassFieldRef';
        const target = document.getElementById(targetId);
        if (!target) return;
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
        target.classList.toggle('hidden', expanded);
        if (!expanded) renderFieldRef(targetId, key);
      });
    });
  }

  // ============================================================
  // 状态
  // ============================================================
  let state = { campusId: '', termId: null };  // campusId='' → 全部校部
  let charts = { student: null, studentStack: null, klass: null, leavePie: null, leaveTrend: null };
  let inited = false;

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ============================================================
  // 筛选器：从 Mock 接口动态填充校部/学期
  // ============================================================
  function initFilters() {
    const campusSel = document.getElementById('wdbCampus');
    if (!campusSel) return;

    // 校部：全部校部 + 各校部
    const campuses = MOCK_API.getAllCampus().rows;
    campusSel.innerHTML =
      `<option value="">全部校部</option>` +
      campuses.map(c => `<option value="${c.id}">${escapeHtml(c.campusName)}</option>`).join('');
    campusSel.value = '';

    // 学期固定为当前学期（UI 不再提供学期筛选）
    state.campusId = '';
    state.termId = MOCK_API.getCurrentTerm().data.id;

    // 校部切换即时刷新
    campusSel.addEventListener('change', () => {
      const v = campusSel.value;
      state.campusId = v === '' ? '' : Number(v);
      renderAll();
    });
  }

  // ============================================================
  // 渲染：KPI（当前学期 / 当前周次 / 教师总数 / 学生总数）
  // ============================================================
  function renderKpis() {
    const term = MOCK_API.getAllTerm().rows.find(t => t.id === state.termId) || MOCK_API.getCurrentTerm().data;
    const weeks = MOCK_API.getAllWeek(state.termId).rows;
    // 当前周次：取 weekSeq=12 作 Mock（真实可按 today 落在 [startDate,endDate] 内判定）
    const currentWeek = weeks.find(w => w.weekSeq === 12) || weeks[weeks.length - 1] || null;

    const teacherTotal = MOCK_API.getTeacherTotal(state.campusId).total;
    const studentTotal = MOCK_API.getStudentTotal(state.campusId, state.termId).total;

    const kpis = [
      { label: '当前学期', value: term?.termName || '—', sub: term ? `${term.startDate} ~ ${term.endDate}` : '' },
      { label: '当前周次', value: currentWeek?.weekName || '—', sub: `本学期共 ${weeks.length} 周` },
      { label: '教师总数', value: teacherTotal.toLocaleString(), sub: '在职在岗' },
      { label: '学生总数', value: studentTotal.toLocaleString(), sub: '在校就读' },
    ];

    document.getElementById('wdbKpis').innerHTML = kpis.map(k => `
      <div class="wdb-kpi">
        <div class="wdb-kpi-label">${escapeHtml(k.label)}</div>
        <div class="wdb-kpi-value">${escapeHtml(k.value)}</div>
        <div class="wdb-kpi-sub">${escapeHtml(k.sub)}</div>
      </div>
    `).join('');
  }

  // ============================================================
  // 渲染：课程列表（社团课 / 校队课 Top5）
  // ============================================================
  // SchoolCourseVO 无 campusName 字段，按 campusId 查校部名补全
  function resolveCampusName(campusId) {
    if (campusId === '' || campusId == null) return '';
    const c = DATASET_CAMPUS.find(x => x.id === campusId);
    return c ? c.campusName : '';
  }

  // 课程行 HTML（面板 Top5 与「查看全部」弹窗共用）
  // 字段：name / teacherName / numLimit(总人数) / studentCount(已选)
  //       weekDay(上课时间) / location(上课地点) / campusName(校部)
  function courseRowHtml(c, i) {
    const total = c.numLimit || 0;
    const enrolled = c.studentCount || 0;
    const percent = total ? Math.round((enrolled / total) * 100) : 0;
    const rankClass = i === 0 ? 'top-1' : '';
    const campusName = c.campusName || resolveCampusName(c.campusId) || '—';
    const weekDay = c.weekDay || '—';
    const location = c.location || '—';
    const field = (label, value, valueClass = '') => `
      <li class="wdb-field-item">
        <span class="wdb-field-key">${escapeHtml(label)}</span>
        <span class="wdb-field-val ${valueClass}">${value}</span>
      </li>`;
    return `
      <div class="wdb-list-row wdb-list-row-stack ${rankClass}">
        <div class="wdb-list-row-head">
          <span class="wdb-rank">${i + 1}</span>
          <div class="wdb-list-name">${escapeHtml(c.name)}</div>
        </div>
        <ul class="wdb-field-list">
          ${field('开课教师', escapeHtml(c.teacherName || '—'))}
          ${field('校部', escapeHtml(campusName))}
          ${field('已选/上限', `${enrolled} / ${total}`, 'wdb-col-score')}
          ${field('上课时间', escapeHtml(weekDay))}
          ${field('地点', escapeHtml(location))}
        </ul>
        <div class="wdb-list-bar"><span style="width:${percent}%"></span></div>
      </div>
    `;
  }

  function renderCourseList(containerId, resp, kind) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const rows = (resp.rows || []).slice(0, 10);  // 最新 10 条
    if (!rows.length) {
      el.innerHTML = `<div class="wdb-list-meta">暂无${kind === 'club' ? '社团课' : '校队课'}数据</div>`;
      return;
    }
    el.innerHTML = rows.map((c, i) => courseRowHtml(c, i)).join('');
  }

  // ---- 自动滚动（hover/触摸暂停，支持手动滑动）----
  const autoScrollState = {};
  function setupAutoScroll(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    // 清除旧定时器
    if (autoScrollState[containerId]?.timer) clearInterval(autoScrollState[containerId].timer);
    // 首次绑定事件
    if (!autoScrollState[containerId]) {
      const st = { paused: false, timer: null };
      autoScrollState[containerId] = st;
      el.addEventListener('mouseenter', () => { st.paused = true; });
      el.addEventListener('mouseleave', () => { st.paused = false; });
      el.addEventListener('touchstart', () => { st.paused = true; }, { passive: true });
      el.addEventListener('touchend', () => { st.paused = false; });
      el.addEventListener('wheel', () => { st.paused = true; clearTimeout(st.resumeT); st.resumeT = setTimeout(() => { st.paused = false; }, 2000); });
    }
    const st = autoScrollState[containerId];
    st.paused = false;
    st.timer = setInterval(() => {
      if (st.paused) return;
      if (el.scrollHeight <= el.clientHeight) return; // 内容不足不滚
      if (el.scrollHeight - el.scrollTop - el.clientHeight < 2) {
        el.scrollTop = 0; // 到底回顶
      } else {
        el.scrollTop += 1;
      }
    }, 40);
  }

  // ============================================================
  // 查看全部弹窗
  // ============================================================
  function openListModal(kind, resp) {
    closeListModal();
    const rows = resp.rows || [];
    const title = kind === 'club' ? '全部社团课' : '全部校队课';
    const body = rows.length
      ? rows.map((c, i) => courseRowHtml(c, i)).join('')
      : '<div class="wdb-list-meta">暂无数据</div>';

    const modal = document.createElement('div');
    modal.className = 'wdb-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', title);
    modal.id = 'wdbListModal';
    modal.innerHTML = `
      <div class="wdb-modal-backdrop" data-wdb-close></div>
      <div class="wdb-modal-card">
        <header class="wdb-modal-head">
          <h4 class="wdb-modal-title">${escapeHtml(title)}（共 ${resp.total} 门）</h4>
          <button type="button" class="wdb-modal-close" data-wdb-close aria-label="关闭">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </header>
        <div class="wdb-modal-body">${body || '<div class="wdb-list-meta">暂无数据</div>'}</div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => {
      if (e.target.matches('[data-wdb-close]') || e.target.closest('[data-wdb-close]')) closeListModal();
    });
    document.addEventListener('keydown', escCloseModal);
  }

  function escCloseModal(e) { if (e.key === 'Escape') closeListModal(); }
  function closeListModal() {
    document.getElementById('wdbListModal')?.remove();
    document.removeEventListener('keydown', escCloseModal);
  }

  // ============================================================
  // 学生评价「查看全部」弹窗（6 维搜索 + 完整表格）
  // 搜索维度：校部 / 学期 / 学生评价类型 / 年级 / 班级 / 学生姓名·学号
  // ============================================================
  let studentEvalFilter = { campusId: '', termId: null, indexTypeCode: '', gradeCode: '', termClassName: '', keyword: '' };

  function uniqueStudentEvalGrades() {
    const seen = new Map();
    DATASET_STUDENT_EVAL.forEach(r => {
      if (!seen.has(r.gradeCode)) seen.set(r.gradeCode, r.gradeName);
    });
    return Array.from(seen.entries()).map(([gradeCode, gradeName]) => ({ gradeCode, gradeName }));
  }
  function uniqueStudentEvalClasses() {
    return Array.from(new Set(DATASET_STUDENT_EVAL.map(r => r.termClassName)));
  }

  function filterStudentEval(rows, f) {
    const kw = (f.keyword || '').trim();
    return rows.filter(r =>
      (f.campusId === '' || r.campusId === f.campusId) &&
      (f.termId === null || f.termId === '' || r.termId === f.termId) &&
      (f.gradeCode === '' || r.gradeCode === f.gradeCode) &&
      (f.termClassName === '' || r.termClassName === f.termClassName) &&
      (kw === '' || (r.studentName || '').includes(kw) || (r.sno || '').includes(kw))
    );
  }

  function openStudentEvalModal(slots) {
    closeListModal();
    const currentTermId = MOCK_API.getCurrentTerm().data.id;
    // 从智能问数槽位带入筛选条件
    const s = slots || {};
    studentEvalFilter = {
      campusId: s.campus ?? '',
      termId: currentTermId,
      gradeCode: s.grade ?? STUDENT_EVAL_CLASSES[0].gradeCode,
      termClassName: s.className ?? '',
      keyword: s.student ? s.student : '',
    };

    const campuses = MOCK_API.getAllCampus().rows;
    const terms = MOCK_API.getAllTerm().rows;
    const grades = uniqueStudentEvalGrades();
    const classes = uniqueStudentEvalClasses();

    const option = (val, label, sel) => `<option value="${escapeHtml(String(val))}"${sel ? ' selected' : ''}>${escapeHtml(label)}</option>`;

    const modal = document.createElement('div');
    modal.className = 'wdb-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', '全部学生评价');
    modal.id = 'wdbListModal';
    modal.innerHTML = `
      <div class="wdb-modal-backdrop" data-wdb-close></div>
      <div class="wdb-modal-card wdb-modal-wide">
        <header class="wdb-modal-head">
          <h4 class="wdb-modal-title">全部学生评价</h4>
          <button type="button" class="wdb-modal-close" data-wdb-close aria-label="关闭">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </header>
        <div class="wdb-modal-body wdb-modal-body-flush">
          <div class="wdb-search-bar">
            <label class="wdb-filter">
              <span class="wdb-filter-label">校部</span>
              <select class="wdb-select" id="wdbSeCampus">
                <option value="">全部校部</option>
                ${campuses.map(c => option(c.id, c.campusName, c.id === studentEvalFilter.campusId)).join('')}
              </select>
            </label>
            <label class="wdb-filter">
              <span class="wdb-filter-label">学期</span>
              <select class="wdb-select" id="wdbSeTerm">
                <option value="">全部学期</option>
                ${terms.map(t => option(t.id, t.termName + (t.termStatus === 1 ? '（当前）' : ''), t.id === studentEvalFilter.termId)).join('')}
              </select>
            </label>
            <label class="wdb-filter">
              <span class="wdb-filter-label">年级</span>
              <select class="wdb-select" id="wdbSeGrade">
                <option value="">全部年级</option>
                ${grades.map(g => option(g.gradeCode, g.gradeName, g.gradeCode === studentEvalFilter.gradeCode)).join('')}
              </select>
            </label>
            <label class="wdb-filter">
              <span class="wdb-filter-label">班级</span>
              <select class="wdb-select" id="wdbSeClass">
                <option value="">全部班级</option>
                ${classes.map(cn => option(cn, cn, cn === studentEvalFilter.termClassName)).join('')}
              </select>
            </label>
            <label class="wdb-filter">
              <span class="wdb-filter-label">姓名/学号</span>
              <input type="search" class="wdb-search-input" id="wdbSeKeyword" placeholder="学生姓名或学号" value="${escapeHtml(studentEvalFilter.keyword || '')}">
            </label>
            <button type="button" class="wdb-query-btn" id="wdbSeQueryBtn">查询</button>
            <button type="button" class="wdb-search-reset" id="wdbSeResetBtn">重置</button>
          </div>
          <div class="wdb-search-summary" id="wdbSeSummary"></div>
          <div class="wdb-table-wrap compact">
            <table class="wdb-table wdb-table-matrix">
              <thead id="wdbSeTableHead"></thead>
              <tbody id="wdbSeTableBody"></tbody>
            </table>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const refresh = () => {
      const all = MOCK_API.getStudentEvaluationList('', null).rows;  // 全量（不限校部/学期）
      const filtered = filterStudentEval(all, studentEvalFilter);
      const { studentCount, colCount } = renderStudentEvalMatrix(
        document.getElementById('wdbSeTableHead'),
        document.getElementById('wdbSeTableBody'),
        filtered
      );
      document.getElementById('wdbSeSummary').textContent =
        `共 ${studentCount} 名学生 · ${colCount} 个评分列`;
    };

    const readAndRefresh = () => {
      const cv = document.getElementById('wdbSeCampus').value;
      const tv = document.getElementById('wdbSeTerm').value;
      const gv = document.getElementById('wdbSeGrade').value;
      const clv = document.getElementById('wdbSeClass').value;
      studentEvalFilter = {
        campusId: cv === '' ? '' : Number(cv),
        termId: tv === '' ? '' : Number(tv),
        gradeCode: gv,
        termClassName: clv,
        keyword: document.getElementById('wdbSeKeyword').value,
      };
      refresh();
    };

    document.getElementById('wdbSeQueryBtn').addEventListener('click', readAndRefresh);
    document.getElementById('wdbSeKeyword').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); readAndRefresh(); }
    });
    document.getElementById('wdbSeResetBtn').addEventListener('click', () => {
      document.getElementById('wdbSeCampus').value = '';
      document.getElementById('wdbSeTerm').value = String(currentTermId);
      document.getElementById('wdbSeGrade').value = STUDENT_EVAL_CLASSES[0].gradeCode;
      document.getElementById('wdbSeClass').value = '';
      document.getElementById('wdbSeKeyword').value = '';
      studentEvalFilter = { campusId: '', termId: currentTermId, gradeCode: STUDENT_EVAL_CLASSES[0].gradeCode, termClassName: '', keyword: '' };
      refresh();
    });

    modal.addEventListener('click', (e) => {
      if (e.target.matches('[data-wdb-close]') || e.target.closest('[data-wdb-close]')) closeListModal();
    });
    document.addEventListener('keydown', escCloseModal);

    refresh();
  }

  // ============================================================
  // ECharts：学生评价（不同学科的评价平均分 · 横向条形图）
  // 数据源：StudentTermEvaluationItemValueVO.subjectName(扩展) / indexValue
  // ============================================================
  function renderStudentEval() {
    const dom = document.getElementById('wdbStudentEvalChart');
    const resp = MOCK_API.getStudentEvaluationList(state.campusId, state.termId);
    const rows = resp.rows || [];

    // ---- KPI：已评价人数 / 评价覆盖率 / 评价项 ----
    const studentTotal = MOCK_API.getStudentTotal(state.campusId, state.termId).total;
    const coverage = MOCK_STUDENT_EVAL_COVERAGE[state.campusId] ?? MOCK_STUDENT_EVAL_COVERAGE[''];
    const evaluated = Math.round(studentTotal * coverage / 100);
    const itemSet = new Set();
    rows.forEach(r => { if (r.indexName) itemSet.add(r.indexName); });
    const kpis = [
      { label: '已评价人数', value: evaluated.toLocaleString(), sub: `应评价 ${studentTotal.toLocaleString()} 人` },
      { label: '评价覆盖率', value: coverage.toFixed(1) + '%', sub: `已评价 ${evaluated.toLocaleString()} / ${studentTotal.toLocaleString()}` },
      { label: '评价项', value: itemSet.size + ' 项', sub: '已配置评价维度' },
    ];
    const kpiEl = document.getElementById('wdbStudentEvalKpis');
    if (kpiEl) {
      kpiEl.innerHTML = kpis.map(k => `
        <div class="wdb-kpi">
          <div class="wdb-kpi-label">${escapeHtml(k.label)}</div>
          <div class="wdb-kpi-value">${escapeHtml(k.value)}</div>
        </div>
      `).join('');
    }

    // ---- 堆叠图：学生评价得分 Top 10（按学科堆叠，按总分从高到低排序） ----
    const stackDom = document.getElementById('wdbStudentEvalStackChart');
    if (!stackDom) return;
    if (!charts.studentStack) charts.studentStack = echarts.init(stackDom);
    // 先确定有数据的学科
    const stackSubjects = STUDENT_EVAL_SUBJECTS.filter(sub => rows.some(r => r.subjectName === sub));
    // 按学生 × 学科聚合均分
    const byStudentSubject = new Map();
    rows.forEach(r => {
      if (false) return;
      const v = parseFloat(r.indexValue);
      if (Number.isNaN(v) || !r.studentName) return;
      const key = r.studentName;
      if (!byStudentSubject.has(key)) byStudentSubject.set(key, { name: r.studentName, sno: r.sno, cls: r.termClassName, subjects: {} });
      const o = byStudentSubject.get(key);
      if (!o.subjects[r.subjectName]) o.subjects[r.subjectName] = { sum: 0, n: 0 };
      o.subjects[r.subjectName].sum += v;
      o.subjects[r.subjectName].n += 1;
    });
    // 计算每生各科均分 + 总分（各科均分之和 = 堆叠柱高度），按总分降序取 Top 10
    const studentRanking = Array.from(byStudentSubject.values()).map(o => {
      const subjectAvgs = {};
      let total = 0;
      stackSubjects.forEach(sub => {
        const s = o.subjects[sub];
        const avg = s ? Math.round((s.sum / s.n) * 10) / 10 : 0;
        subjectAvgs[sub] = avg;
        total += avg;
      });
      return { name: o.name, sno: o.sno, cls: o.cls, subjectAvgs, total: Math.round(total * 10) / 10 };
    }).sort((a, b) => b.total - a.total).slice(0, 10);

    const topStudents = studentRanking.map(s => s.name);
    const stackColors = [BRAND, BRAND_CORAL, '#fbbf24', '#34d399', '#60a5fa', '#a78bfa', '#f472b6', '#fb923c', '#94a3b8', '#22d3ee', '#a3e635'];
    const stackSeries = stackSubjects.map((sub, idx) => ({
      name: sub,
      type: 'bar',
      stack: 'score',
      barWidth: '50%',
      data: topStudents.map(name => {
        const s = studentRanking.find(r => r.name === name);
        return s ? s.subjectAvgs[sub] : 0;
      }).reverse(),
      itemStyle: { color: stackColors[idx % stackColors.length] },
      emphasis: { focus: 'series' },
    }));

    charts.studentStack.setOption({
      color: stackColors,
      tooltip: {
        trigger: 'axis', axisPointer: { type: 'shadow' },
        formatter: params => {
          const name = params[0].axisValue;
          let html = `<b>${name}</b>`;
          let total = 0;
          params.forEach(p => { if (p.value > 0) { html += `<br/>${p.marker}${p.seriesName}: ${p.value} 分`; total += p.value; } });
          html += `<br/><b>合计：${Math.round(total * 10) / 10} 分</b>`;
          return html;
        },
      },
      legend: {
        data: stackSubjects, bottom: 0,
        textStyle: { color: INK_3, fontSize: 10 },
        itemWidth: 10, itemHeight: 8,
        type: 'scroll',
      },
      grid: { left: 80, right: 24, top: 16, bottom: 40 },
      xAxis: {
        type: 'value',
        splitLine: { lineStyle: { color: LINE } },
        axisLabel: { color: INK_3, fontSize: 11 },
      },
      yAxis: {
        type: 'category',
        data: topStudents.slice().reverse(),
        axisLine: { lineStyle: { color: LINE } },
        axisLabel: { color: INK_3, fontSize: 11 },
        axisTick: { show: false },
      },
      series: stackSeries,
    }, true);
  }

  // 学生评价「查看全部」矩阵表渲染（一级评分项分组两级表头）
  //   indexName 存储格式：一级评分项-二级评分项 或 一级评分项
  //   表头行1：班级 | 学号 | 学生 | 性别 | 一级评分项A(colspan) | 仅一级评分项(rowspan2) | ...
  //   表头行2：(信息列 rowspan2) | 二级评分项1 | 二级评分项2 | ...
  //   表体：每生一行，各评价项单元格为评分值
  function buildScoreColumns(rows) {
    // 从 indexName 解析一级评分项和二级评分项
    const seen = new Set();
    const cols = [];
    STUDENT_EVAL_SUBJECTS.forEach(subj => {
      const items = EVAL_ITEMS_MAP[subj] || [];
      if (items.length === 0) {
        cols.push({ subject: subj, item: '' });
      } else {
        items.forEach(it => cols.push({ subject: subj, item: it }));
      }
    });
    // 仅保留数据中实际存在的
    const subjSet = new Set(rows.map(r => r.subjectName));
    return cols.filter(c => subjSet.has(c.subject));
  }

  function renderStudentEvalMatrix(headEl, bodyEl, rows) {
    if (!headEl || !bodyEl) return { studentCount: 0, colCount: 0 };
    const cols = buildScoreColumns(rows);

    // 按一级评分项分组（供表头 colspan）
    const groups = [];
    let i = 0;
    while (i < cols.length) {
      const subj = cols[i].subject;
      const items = [];
      while (i < cols.length && cols[i].subject === subj) { items.push(cols[i].item); i++; }
      groups.push({ subject: subj, items });
    }

    // 按学生聚合
    const students = [];
    const map = new Map();
    rows.forEach(r => {
      if (!map.has(r.studentId)) {
        map.set(r.studentId, { info: r, scores: {} });
        students.push(map.get(r.studentId));
      }
      // indexName 存储格式：一级评分项-二级评分项 或 一级评分项
      map.get(r.studentId).scores[r.indexName] = r.indexValue;
    });

    // 表头
    const infoTh = name => `<th rowspan="2" class="wdb-th-info">${name}</th>`;
    let h1 = infoTh('班级') + infoTh('学号') + infoTh('学生') + infoTh('性别');
    let h2 = '';
    groups.forEach(g => {
      if (g.items.length === 1 && g.items[0] === '') {
        // 仅一级评分项，无二级：rowspan=2
        h1 += `<th rowspan="2" class="wdb-th-subject">${escapeHtml(g.subject)}</th>`;
      } else {
        // 有二级评价项：colspan 分组
        h1 += `<th colspan="${g.items.length}" class="wdb-th-subject">${escapeHtml(g.subject)}</th>`;
        h2 += g.items.map(it => `<th class="wdb-th-item">${escapeHtml(it)}</th>`).join('');
      }
    });
    headEl.innerHTML = `<tr>${h1}</tr><tr>${h2}</tr>`;

    // 表体
    const totalCols = cols.length + 4;
    bodyEl.innerHTML = students.length
      ? students.map(s => {
          const info = s.info;
          // 查找评分：indexName 格式为 一级评分项-二级评分项 或 一级评分项
          const cells = cols.map(c => {
            const key = c.item ? c.subject + '-' + c.item : c.subject;
            const v = s.scores[key];
            const score = v != null ? Math.round(parseFloat(v)) : null;
            return `<td class="wdb-col-score">${score != null ? score : '<span class="wdb-col-muted">—</span>'}</td>`;
          }).join('');
          return `<tr>
            <td>${escapeHtml(info.termClassName || '—')}</td>
            <td>${escapeHtml(info.sno || '—')}</td>
            <td>${escapeHtml(info.studentName || '—')}</td>
            <td>${escapeHtml(SEX_MAP[info.sex] || '—')}</td>
            ${cells}
          </tr>`;
        }).join('')
      : `<tr><td colspan="${totalCols}" class="wdb-col-muted" style="text-align:center;">暂无数据</td></tr>`;

    return { studentCount: students.length, colCount: cols.length };
  }

  // ============================================================
  // 班级评价分析：KPI(评价条数/班级数/平均评分) + 各班级得分堆叠条形图(按评分项分布·每页10·翻页)
  // 数据源：EvaluationContentVO.termClassName / evaluationItemName / score
  // ============================================================
  const CLASS_EVAL_PAGE_SIZE = 10;
  let classEvalPage = 1;
  let classEvalRanking = [];   // [{termClassName, totalAvg, items:{评价项:avg}}] 按总均分降序

  function buildClassEvalRanking(rows) {
    const byClass = new Map();
    rows.forEach(r => {
      if (!byClass.has(r.termClassName)) byClass.set(r.termClassName, { items: new Map(), sum: 0, n: 0 });
      const o = byClass.get(r.termClassName);
      o.items.set(r.evaluationItemName, (o.items.get(r.evaluationItemName) || 0) + r.score);
      o.items.set('__cnt_' + r.evaluationItemName, (o.items.get('__cnt_' + r.evaluationItemName) || 0) + 1);
      o.sum += r.score; o.n += 1;
    });
    return Array.from(byClass.entries()).map(([termClassName, o]) => {
      const items = {};
      CLASS_EVAL_ITEMS.forEach(it => {
        const c = o.items.get('__cnt_' + it) || 0;
        const s = o.items.get(it) || 0;
        items[it] = c ? Math.round((s / c) * 10) / 10 : 0;
      });
      return {
        termClassName,
        items,
        totalAvg: Math.round((o.sum / o.n) * 10) / 10,
      };
    }).sort((a, b) => b.totalAvg - a.totalAvg);  // 按总均分降序
  }

  function renderClassEvalChartPage() {
    const dom = document.getElementById('wdbClassEvalChart');
    if (!dom) return;
    if (!charts.klass) charts.klass = echarts.init(dom);
    const total = classEvalRanking.length;
    const totalPages = Math.max(1, Math.ceil(total / CLASS_EVAL_PAGE_SIZE));
    if (classEvalPage > totalPages) classEvalPage = totalPages;
    const start = (classEvalPage - 1) * CLASS_EVAL_PAGE_SIZE;
    const slice = classEvalRanking.slice(start, start + CLASS_EVAL_PAGE_SIZE);
    // 横向条形图：y 轴班级（自上而下保持降序，需反转切片）
    const reversed = slice.slice().reverse();
    const names = reversed.map(c => c.termClassName);
    const colors = [BRAND, BRAND_CORAL, '#fbbf24', '#34d399'];
    const series = CLASS_EVAL_ITEMS.map((it, idx) => ({
      name: it,
      type: 'bar',
      stack: 'score',
      barWidth: '56%',
      data: reversed.map(c => c.items[it]),
      itemStyle: { color: colors[idx % colors.length], shadowBlur: 8, shadowColor: colors[idx % colors.length] },
      emphasis: { focus: 'series' },
    }));

    charts.klass.setOption({
      color: colors,
      tooltip: {
        trigger: 'axis', axisPointer: { type: 'shadow' },
        formatter: params => {
          const name = params[0].axisValue;
          let html = `<b>${escapeHtml(name)}</b>`;
          params.forEach(p => { html += `<br/>${p.marker}${p.seriesName}: <b>${p.value} 分</b>`; });
          return html;
        },
      },
      grid: { left: 64, right: 24, top: 16, bottom: 32 },
      xAxis: {
        type: 'value', name: '评分',
        splitLine: { lineStyle: { color: LINE } },
        axisLabel: { color: INK_3, fontSize: 11 },
        nameTextStyle: { color: INK_4, fontSize: 11 },
      },
      yAxis: {
        type: 'category', data: names,
        axisLine: { lineStyle: { color: LINE } },
        axisLabel: { color: INK_3, fontSize: 12 },
        axisTick: { show: false },
      },
      series,
    }, true);
  }

  function renderClassEvalPager() {
    const pager = document.getElementById('wdbClassEvalPager');
    if (!pager) return;
    const total = classEvalRanking.length;
    const totalPages = Math.max(1, Math.ceil(total / CLASS_EVAL_PAGE_SIZE));
    const hasPager = total > CLASS_EVAL_PAGE_SIZE;
    pager.innerHTML = hasPager ? `
      <button type="button" id="wdbClassEvalPrev" ${classEvalPage <= 1 ? 'disabled' : ''}>上一页</button>
      <span class="wdb-pager-info">${classEvalPage} / ${totalPages} 页 · 共 ${total} 个班级</span>
      <button type="button" id="wdbClassEvalNext" ${classEvalPage >= totalPages ? 'disabled' : ''}>下一页</button>
    ` : `<span class="wdb-pager-info">共 ${total} 个班级</span>`;
    document.getElementById('wdbClassEvalPrev')?.addEventListener('click', () => { classEvalPage--; renderClassEvalChartPage(); renderClassEvalPager(); });
    document.getElementById('wdbClassEvalNext')?.addEventListener('click', () => { classEvalPage++; renderClassEvalChartPage(); renderClassEvalPager(); });
  }

  function renderClassEval() {
    const resp = MOCK_API.getEvaluationList(state.campusId, state.termId);
    const rows = resp.rows || [];

    // ---- KPI：评价条数 / 班级数 / 平均评分（仅指标名+数值）----
    const avgAll = rows.length ? Math.round((rows.reduce((s, r) => s + r.score, 0) / rows.length) * 10) / 10 : 0;
    const kpis = [
      { label: '评价条数', value: rows.length.toLocaleString() },
      { label: '班级数', value: new Set(rows.map(r => r.termClassName)).size },
      { label: '平均评分', value: avgAll + ' 分' },
    ];
    const kpiEl = document.getElementById('wdbClassEvalKpis');
    if (kpiEl) {
      kpiEl.innerHTML = kpis.map(k => `
        <div class="wdb-kpi">
          <div class="wdb-kpi-label">${escapeHtml(k.label)}</div>
          <div class="wdb-kpi-value">${escapeHtml(k.value)}</div>
        </div>
      `).join('');
    }

    // ---- 堆叠条形图：各班级按评分项分布（每页 10，翻页）----
    classEvalRanking = buildClassEvalRanking(rows);
    classEvalPage = 1;
    renderClassEvalChartPage();
    renderClassEvalPager();
  }

  // ============================================================
  // ECharts：教师请假（类型分布环图 + 周次趋势条形）
  // 数据源：TeacherLeaveVO.leaveType / leaveBeginDate(→weekSeq)
  // ============================================================
  // ECharts：教师请假
  //   环形图：各请假类型累计时长(leaveDays)与占比，中心显示总累计时长
  //   折线图：最近 7 周请假时长趋势
  // 数据源：TeacherLeaveVO.leaveType / leaveDays / weekSeq
  const LEAVE_TREND_WEEKS = [6, 7, 8, 9, 10, 11, 12];  // 最近 7 周

  function renderTeacherLeave() {
    const pieDom = document.getElementById('wdbTeacherLeavePieChart');
    const trendDom = document.getElementById('wdbTeacherLeaveTrendChart');
    const resp = MOCK_API.getTeacherLeaveList(state.campusId, state.termId);
    const rows = resp.rows || [];

    // —— 按类型累计时长 ——
    const byType = new Map();
    rows.forEach(r => {
      byType.set(r.leaveType, (byType.get(r.leaveType) || 0) + (r.leaveDays || 0));
    });
    const pieData = Array.from(byType.entries()).map(([type, value]) => ({
      name: LEAVE_TYPE_MAP[type] || `类型${type}`,
      value: Math.round(value * 10) / 10,
    }));
    const totalDays = Math.round(pieData.reduce((s, d) => s + d.value, 0) * 10) / 10;

    // —— 环形图 ——
    if (pieDom) {
      if (!charts.leavePie) charts.leavePie = echarts.init(pieDom);
      charts.leavePie.setOption({
        color: [BRAND, BRAND_CORAL, '#fbbf24', '#34d399', '#60a5fa'],
        tooltip: { trigger: 'item', formatter: '{b}: <b>{c} 天</b> ({d}%)' },
        title: {
          text: '累计时长', subtext: totalDays + ' 天',
          left: '50%', top: '42%',
          textAlign: 'center', textVerticalAlign: 'middle',
          textStyle: { color: INK_3, fontSize: 12, fontWeight: 500 },
          subtextStyle: { color: BRAND, fontSize: 20, fontWeight: 700 },
          itemGap: 4,
        },
        legend: {
          orient: 'horizontal', bottom: 0, left: 'center',
          textStyle: { color: INK_3, fontSize: 11 },
          itemWidth: 10, itemHeight: 8,
          formatter: name => {
            const item = pieData.find(d => d.name === name);
            const pct = totalDays ? Math.round((item ? item.value : 0) / totalDays * 100) : 0;
            return `${name} ${item ? item.value : 0}天 (${pct}%)`;
          },
        },
        series: [{
          name: '请假类型', type: 'pie',
          radius: ['48%', '70%'], center: ['50%', '42%'],
          avoidLabelOverlap: true,
          itemStyle: { borderColor: '#161f30', borderWidth: 2, shadowBlur: 12, shadowColor: GLOW },
          label: { show: false }, labelLine: { show: false },
          data: pieData,
        }],
      }, true);
    }

    // —— 折线趋势：最近 7 周累计时长 ——
    const byWeek = new Map(LEAVE_TREND_WEEKS.map(w => [w, 0]));
    rows.forEach(r => {
      if (byWeek.has(r.weekSeq)) byWeek.set(r.weekSeq, byWeek.get(r.weekSeq) + (r.leaveDays || 0));
    });
    const trendLabels = LEAVE_TREND_WEEKS.map(w => `第${w}周`);
    const trendData = LEAVE_TREND_WEEKS.map(w => Math.round((byWeek.get(w) || 0) * 10) / 10);
    if (trendDom) {
      if (!charts.leaveTrend) charts.leaveTrend = echarts.init(trendDom);
      charts.leaveTrend.setOption({
        color: [BRAND],
        tooltip: { trigger: 'axis', valueFormatter: v => v + ' 天' },
        grid: { left: 40, right: 20, top: 24, bottom: 32 },
        xAxis: {
          type: 'category', data: trendLabels, boundaryGap: false,
          axisLine: { lineStyle: { color: LINE } },
          axisLabel: { color: INK_3, fontSize: 11 },
          axisTick: { show: false },
        },
        yAxis: {
          type: 'value',
          splitLine: { lineStyle: { color: LINE } },
          axisLabel: { color: INK_3, fontSize: 11 },
        },
        series: [{
          name: '请假时长', type: 'line', smooth: true,
          symbol: 'circle', symbolSize: 7,
          lineStyle: { width: 2, color: BRAND, shadowBlur: 10, shadowColor: GLOW },
          itemStyle: { color: BRAND },
          areaStyle: { opacity: 0.1 },
          label: { show: true, position: 'top', color: INK_3, fontSize: 11, formatter: '{c}' },
          data: trendData,
        }],
      }, true);
    }
  }

  // ============================================================
  // 班级评价「查看明细」弹窗（5 维搜索 + 明细表格）
  // 搜索维度：校部 / 学期 / 周次 / 年级 / 班级
  // 列：校部 / 学期 / 周次 / 评比项 / 班级 / 评分 / 记录日期
  // ============================================================
  let classEvalFilter = { campusId: '', termId: null, weekSeq: '', gradeCode: '', termClassName: '' };

  function uniqueClassEvalWeeks() {
    const seen = new Map();
    DATASET_CLASS_EVAL.forEach(r => {
      if (!seen.has(r.weekSeq)) seen.set(r.weekSeq, r.weekName);
    });
    return Array.from(seen.entries()).map(([weekSeq, weekName]) => ({ weekSeq, weekName }));
  }
  function uniqueClassEvalGrades() {
    const seen = new Map();
    DATASET_CLASS_EVAL.forEach(r => {
      if (!seen.has(r.gradeCode)) seen.set(r.gradeCode, r.gradeName);
    });
    return Array.from(seen.entries()).map(([gradeCode, gradeName]) => ({ gradeCode, gradeName }));
  }
  function uniqueClassEvalClasses() {
    return Array.from(new Set(DATASET_CLASS_EVAL.map(r => r.termClassName)));
  }

  function filterClassEval(rows, f) {
    return rows.filter(r =>
      (f.campusId === '' || r.campusId === f.campusId) &&
      (f.termId === null || f.termId === '' || r.termId === f.termId) &&
      (f.weekSeq === '' || r.weekSeq === f.weekSeq) &&
      (f.gradeCode === '' || r.gradeCode === f.gradeCode) &&
      (f.termClassName === '' || r.termClassName === f.termClassName)
    );
  }

  function renderClassEvalDetailTable(bodyEl, rows) {
    if (!bodyEl) return;
    if (!rows.length) {
      bodyEl.innerHTML = `<tr><td colspan="7" class="wdb-col-muted" style="text-align:center;">暂无数据</td></tr>`;
      return;
    }
    bodyEl.innerHTML = rows.map(r => `
      <tr>
        <td>${escapeHtml(r.campusName || '—')}</td>
        <td>${escapeHtml(r.termName || '—')}</td>
        <td>${escapeHtml(r.weekName || '—')}</td>
        <td>${escapeHtml(r.evaluationItemName || '—')}</td>
        <td>${escapeHtml(r.termClassName || '—')}</td>
        <td class="wdb-col-score">${r.score}</td>
        <td>${escapeHtml(r.evaluationDate || '—')}</td>
      </tr>
    `).join('');
  }

  function openClassEvalModal(slots) {
    closeListModal();
    const currentTermId = MOCK_API.getCurrentTerm().data.id;
    const s = slots || {};
    classEvalFilter = {
      campusId: s.campus ?? '',
      termId: currentTermId,
      weekSeq: s.week ?? '',
      gradeCode: s.grade ?? '',
      termClassName: s.className ?? '',
    };

    const campuses = MOCK_API.getAllCampus().rows;
    const terms = MOCK_API.getAllTerm().rows;
    const weeks = uniqueClassEvalWeeks();
    const grades = uniqueClassEvalGrades();
    const classes = uniqueClassEvalClasses();
    const option = (val, label, sel) => `<option value="${escapeHtml(String(val))}"${sel ? ' selected' : ''}>${escapeHtml(label)}</option>`;

    const modal = document.createElement('div');
    modal.className = 'wdb-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', '班级评价明细');
    modal.id = 'wdbListModal';
    modal.innerHTML = `
      <div class="wdb-modal-backdrop" data-wdb-close></div>
      <div class="wdb-modal-card wdb-modal-wide">
        <header class="wdb-modal-head">
          <h4 class="wdb-modal-title">班级评价明细</h4>
          <button type="button" class="wdb-modal-close" data-wdb-close aria-label="关闭">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </header>
        <div class="wdb-modal-body wdb-modal-body-flush">
          <div class="wdb-search-bar">
            <label class="wdb-filter">
              <span class="wdb-filter-label">校部</span>
              <select class="wdb-select" id="wdbCeCampus">
                <option value="">全部校部</option>
                ${campuses.map(c => option(c.id, c.campusName, c.id === classEvalFilter.campusId)).join('')}
              </select>
            </label>
            <label class="wdb-filter">
              <span class="wdb-filter-label">学期</span>
              <select class="wdb-select" id="wdbCeTerm">
                <option value="">全部学期</option>
                ${terms.map(t => option(t.id, t.termName + (t.termStatus === 1 ? '（当前）' : ''), t.id === classEvalFilter.termId)).join('')}
              </select>
            </label>
            <label class="wdb-filter">
              <span class="wdb-filter-label">周次</span>
              <select class="wdb-select" id="wdbCeWeek">
                <option value="">全部周次</option>
                ${weeks.map(w => option(w.weekSeq, w.weekName, w.weekSeq === classEvalFilter.weekSeq)).join('')}
              </select>
            </label>
            <label class="wdb-filter">
              <span class="wdb-filter-label">年级</span>
              <select class="wdb-select" id="wdbCeGrade">
                <option value="">全部年级</option>
                ${grades.map(g => option(g.gradeCode, g.gradeName, g.gradeCode === classEvalFilter.gradeCode)).join('')}
              </select>
            </label>
            <label class="wdb-filter">
              <span class="wdb-filter-label">班级</span>
              <select class="wdb-select" id="wdbCeClass">
                <option value="">全部班级</option>
                ${classes.map(cn => option(cn, cn, cn === classEvalFilter.termClassName)).join('')}
              </select>
            </label>
            <button type="button" class="wdb-query-btn" id="wdbCeQueryBtn">查询</button>
            <button type="button" class="wdb-search-reset" id="wdbCeResetBtn">重置</button>
          </div>
          <div class="wdb-search-summary" id="wdbCeSummary"></div>
          <div class="wdb-table-wrap compact">
            <table class="wdb-table">
              <thead>
                <tr>
                  <th>校部</th><th>学期</th><th>周次</th><th>评比项</th>
                  <th>班级</th><th>评分</th><th>记录日期</th>
                </tr>
              </thead>
              <tbody id="wdbCeTableBody"></tbody>
            </table>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const refresh = () => {
      const all = MOCK_API.getEvaluationList('', null).rows;
      const filtered = filterClassEval(all, classEvalFilter);
      renderClassEvalDetailTable(document.getElementById('wdbCeTableBody'), filtered);
      document.getElementById('wdbCeSummary').textContent = `共 ${filtered.length} 条记录`;
    };
    const readAndRefresh = () => {
      const cv = document.getElementById('wdbCeCampus').value;
      const tv = document.getElementById('wdbCeTerm').value;
      const wv = document.getElementById('wdbCeWeek').value;
      const gv = document.getElementById('wdbCeGrade').value;
      const clv = document.getElementById('wdbCeClass').value;
      classEvalFilter = {
        campusId: cv === '' ? '' : Number(cv),
        termId: tv === '' ? '' : Number(tv),
        weekSeq: wv === '' ? '' : Number(wv),
        gradeCode: gv,
        termClassName: clv,
      };
      refresh();
    };
    document.getElementById('wdbCeQueryBtn').addEventListener('click', readAndRefresh);
    document.getElementById('wdbCeResetBtn').addEventListener('click', () => {
      document.getElementById('wdbCeCampus').value = '';
      document.getElementById('wdbCeTerm').value = String(currentTermId);
      document.getElementById('wdbCeWeek').value = '';
      document.getElementById('wdbCeGrade').value = '';
      document.getElementById('wdbCeClass').value = '';
      classEvalFilter = { campusId: '', termId: currentTermId, weekSeq: '', gradeCode: '', termClassName: '' };
      refresh();
    });
    modal.addEventListener('click', (e) => {
      if (e.target.matches('[data-wdb-close]') || e.target.closest('[data-wdb-close]')) closeListModal();
    });
    document.addEventListener('keydown', escCloseModal);
    refresh();
  }

  // ============================================================
  // 教师请假「查看明细」弹窗（筛选 + 明细表格）
  // 搜索维度：校部 / 请假类型 / 审批状态
  // 列：教师 / 请假类型 / 开始时间 / 结束时间 / 时长 / 审批状态
  // ============================================================
  let teacherLeaveFilter = { campusId: '', leaveType: '', status: '', keyword: '' };

  function filterTeacherLeave(rows, f) {
    const kw = (f.keyword || '').trim();
    return rows.filter(r =>
      (f.campusId === '' || r.campusId === f.campusId) &&
      (f.leaveType === '' || r.leaveType === f.leaveType) &&
      (f.status === '' || r.status === f.status) &&
      (kw === '' || (r.teacherName || '').includes(kw))
    );
  }

  // period: 1 上午 → 08:30，2 下午 → 17:30（显示到具体时分）
  const LEAVE_PERIOD_TIME = { 1: '08:30', 2: '17:30' };
  // 1 天 = 8 工时；时长按小时展示
  const leaveToHours = (days) => Math.round((Number(days) || 0) * 8);

  function openTeacherLeaveModal(slots) {
    closeListModal();
    const s = slots || {};
    teacherLeaveFilter = {
      campusId: s.campus ?? '',
      leaveType: s.leaveType ?? '',
      status: s.status ?? '',
      keyword: s.teacher ? s.teacher : '',
    };

    const campuses = MOCK_API.getAllCampus().rows;
    const option = (val, label) => `<option value="${escapeHtml(String(val))}">${escapeHtml(label)}</option>`;
    const fmtTime = (date, period) => date ? `${date} ${LEAVE_PERIOD_TIME[period] || ''}`.trim() : '—';

    const modal = document.createElement('div');
    modal.className = 'wdb-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', '教师请假明细');
    modal.id = 'wdbListModal';
    modal.innerHTML = `
      <div class="wdb-modal-backdrop" data-wdb-close></div>
      <div class="wdb-modal-card wdb-modal-wide">
        <header class="wdb-modal-head">
          <h4 class="wdb-modal-title">教师请假明细</h4>
          <button type="button" class="wdb-modal-close" data-wdb-close aria-label="关闭">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </header>
        <div class="wdb-modal-body wdb-modal-body-flush">
          <div class="wdb-search-bar">
            <label class="wdb-filter">
              <span class="wdb-filter-label">校部</span>
              <select class="wdb-select" id="wdbTlCampus">
                <option value="">全部校部</option>
                ${campuses.map(c => `<option value="${c.id}"${c.id === teacherLeaveFilter.campusId ? ' selected' : ''}>${escapeHtml(c.campusName)}</option>`).join('')}
              </select>
            </label>
            <label class="wdb-filter">
              <span class="wdb-filter-label">请假类型</span>
              <select class="wdb-select" id="wdbTlType">
                <option value="">全部类型</option>
                ${Object.entries(LEAVE_TYPE_MAP).map(([k, v]) => `<option value="${k}"${Number(k) === teacherLeaveFilter.leaveType ? ' selected' : ''}>${escapeHtml(v)}</option>`).join('')}
              </select>
            </label>
            <label class="wdb-filter">
              <span class="wdb-filter-label">审批状态</span>
              <select class="wdb-select" id="wdbTlStatus">
                <option value="">全部状态</option>
                ${Object.entries(LEAVE_STATUS_MAP).map(([k, v]) => `<option value="${k}"${Number(k) === teacherLeaveFilter.status ? ' selected' : ''}>${escapeHtml(v)}</option>`).join('')}
              </select>
            </label>
            <label class="wdb-filter">
              <span class="wdb-filter-label">教师姓名</span>
              <input type="search" class="wdb-search-input" id="wdbTlKeyword" placeholder="按教师姓名搜索" value="${escapeHtml(teacherLeaveFilter.keyword || '')}">
            </label>
            <button type="button" class="wdb-query-btn" id="wdbTlQueryBtn">查询</button>
            <button type="button" class="wdb-search-reset" id="wdbTlResetBtn">重置</button>
          </div>
          <div class="wdb-search-summary" id="wdbTlSummary"></div>
          <div class="wdb-table-wrap compact">
            <table class="wdb-table">
              <thead>
                <tr>
                  <th>教师</th><th>请假类型</th><th>开始时间</th>
                  <th>结束时间</th><th>时长</th><th>审批状态</th>
                </tr>
              </thead>
              <tbody id="wdbTlTableBody"></tbody>
            </table>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const refresh = () => {
      const all = MOCK_API.getTeacherLeaveList('', null).rows;
      const filtered = filterTeacherLeave(all, teacherLeaveFilter);
      const body = document.getElementById('wdbTlTableBody');
      body.innerHTML = filtered.length ? filtered.map(r => `
        <tr>
          <td>${escapeHtml(r.teacherName || '—')}</td>
          <td>${escapeHtml(LEAVE_TYPE_MAP[r.leaveType] || '—')}</td>
          <td>${escapeHtml(fmtTime(r.leaveBeginDate, r.leaveBeginPeriod))}</td>
          <td>${escapeHtml(fmtTime(r.leaveEndDate, r.leaveEndPeriod))}</td>
          <td class="wdb-col-score">${leaveToHours(r.leaveDays)} 小时</td>
          <td>${statusTag(r.status)}</td>
        </tr>
      `).join('') : `<tr><td colspan="6" class="wdb-col-muted" style="text-align:center;">暂无数据</td></tr>`;
      document.getElementById('wdbTlSummary').textContent = `共 ${filtered.length} 条记录`;
    };
    const readAndRefresh = () => {
      const cv = document.getElementById('wdbTlCampus').value;
      const tv = document.getElementById('wdbTlType').value;
      const sv = document.getElementById('wdbTlStatus').value;
      teacherLeaveFilter = {
        campusId: cv === '' ? '' : Number(cv),
        leaveType: tv === '' ? '' : Number(tv),
        status: sv === '' ? '' : Number(sv),
        keyword: document.getElementById('wdbTlKeyword').value,
      };
      refresh();
    };
    document.getElementById('wdbTlQueryBtn').addEventListener('click', readAndRefresh);
    document.getElementById('wdbTlKeyword').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); readAndRefresh(); }
    });
    document.getElementById('wdbTlResetBtn').addEventListener('click', () => {
      document.getElementById('wdbTlCampus').value = '';
      document.getElementById('wdbTlType').value = '';
      document.getElementById('wdbTlStatus').value = '';
      document.getElementById('wdbTlKeyword').value = '';
      teacherLeaveFilter = { campusId: '', leaveType: '', status: '', keyword: '' };
      refresh();
    });
    modal.addEventListener('click', (e) => {
      if (e.target.matches('[data-wdb-close]') || e.target.closest('[data-wdb-close]')) closeListModal();
    });
    document.addEventListener('keydown', escCloseModal);
    refresh();
  }

  function statusTag(status) {
    const text = LEAVE_STATUS_MAP[status] || '—';
    const cls = status === 1 ? 'st-pass' : status === 0 ? 'st-pending' : status === 2 ? 'st-reject' : '';
    return `<span class="wdb-status ${cls}">${escapeHtml(text)}</span>`;
  }

  // ============================================================
  // 智能问数智能体（关键词路由 + 实体抽取 + MOCK_API 查询）
  // ============================================================
  const AGENT_SUGGESTIONS = [
    '哪些社团课还没报满？',
    '张老师请了几天假？',
    '数学学科的平均分是多少？',
    '哪个班级评比得分最高？',
    '现在第几周？',
    '小学部有多少学生？',
  ];

  const GRADE_LIST = (() => {
    const m = new Map();
    [...STUDENT_EVAL_CLASSES, ...CLASS_EVAL_CLASSES].forEach(c => { if (!m.has(c.gradeCode)) m.set(c.gradeCode, c.gradeName); });
    return Array.from(m.entries()).map(([gradeCode, gradeName]) => ({ gradeCode, gradeName }));
  })();
  const CLASS_LIST = Array.from(new Map(
    [...STUDENT_EVAL_CLASSES, ...CLASS_EVAL_CLASSES].map(c => [c.termClassName, c])
  ).values());
  const STUDENT_NAME_SET = Array.from(new Set(DATASET_STUDENT_EVAL.map(r => r.studentName)));

  // 课程名称集合（用于实体抽取）
  const COURSE_NAME_SET = Array.from(new Set([
    ...DATASET_SCHOOL_COURSE.map(r => r.name),
    ...DATASET_SCHOOL_TEAM.map(r => r.name),
  ]));

  function extractEntities(q) {
    const e = {};
    // 教师
    const teacherSet = new Set();
    DATASET_TEACHER_LEAVE.forEach(r => teacherSet.add(r.teacherName));
    DATASET_SCHOOL_COURSE.forEach(r => teacherSet.add(r.teacherName));
    DATASET_SCHOOL_TEAM.forEach(r => teacherSet.add(r.teacherName));
    for (const n of teacherSet) { if (n && q.includes(n)) { e.teacher = n; break; } }
    // 学生
    for (const n of STUDENT_NAME_SET) { if (n && q.includes(n)) { e.student = n; break; } }
    // 一级评分项
    for (const s of STUDENT_EVAL_SUBJECTS) { if (q.includes(s)) { e.subject = s; break; } }
    // 评价项（一级评分项-二级评分项 或 一级评分项）
    const evalItemSet = new Set();
    STUDENT_EVAL_SUBJECTS.forEach(subj => {
      const items = EVAL_ITEMS_MAP[subj] || [];
      if (items.length === 0) {
        evalItemSet.add(subj);
      } else {
        items.forEach(it => evalItemSet.add(subj + '-' + it));
      }
    });
    for (const item of evalItemSet) { if (q.includes(item)) { e.stuEvalItem = item; break; } }
    // 课程名称（社团课/校队课）
    for (const n of COURSE_NAME_SET) { if (n && q.includes(n)) { e.courseName = n; break; } }
    // 年级
    for (const g of GRADE_LIST) { if (q.includes(g.gradeName)) { e.grade = g.gradeCode; e.gradeName = g.gradeName; break; } }
    // 班级
    for (const c of CLASS_LIST) { if (q.includes(c.termClassName)) { e.className = c.termClassName; break; } }
    // 请假类型
    for (const [code, name] of Object.entries(LEAVE_TYPE_MAP)) { if (q.includes(name)) { e.leaveType = Number(code); e.leaveTypeName = name; break; } }
    // 审批状态
    if (/待审批|未审批/.test(q)) e.status = 0;
    else if (/已通过|通过/.test(q)) e.status = 1;
    else if (/已驳回|驳回/.test(q)) e.status = 2;
    // 评比项
    for (const it of CLASS_EVAL_ITEMS) { if (q.includes(it)) { e.evalItem = it; break; } }
    // 校部
    for (const c of DATASET_CAMPUS) { if (q.includes(c.campusName)) { e.campus = c.id; e.campusName = c.campusName; break; } }
    // 周次
    const wm = q.match(/第\s*(\d+)\s*周/);
    if (wm) e.week = Number(wm[1]);
    else if (/本周|这周|当前周/.test(q)) e.week = 12; // 当前周
    return e;
  }

  function matchIntent(q, e) {
    // 课程名称命中 → 社团课/校队课（根据数据集判断）
    if (e.courseName) {
      const inClub = DATASET_SCHOOL_COURSE.some(r => r.name === e.courseName);
      const inTeam = DATASET_SCHOOL_TEAM.some(r => r.name === e.courseName);
      if (inClub) return 'course-club';
      if (inTeam) return 'course-team';
    }
    if (/社团/.test(q)) return 'course-club';
    if (/校队/.test(q)) return 'course-team';
    // 上课时间/地点/课程详情 → 归社团课
    if (/上课时间|上课地点|课程时间|课程地点/.test(q) && e.courseName) return 'course-club';
    if (/假|调休|审批/.test(q)) return 'leave';
    if (e.evalItem || /班级评比|班级评价|班级.*得分|班级.*排名|评比/.test(q)) return 'classEval';
    if (e.subject || e.student || /学生评价|评价覆盖率|覆盖率|学科.*平均|平均.*学科|哪个学科|评分项|评价平均分/.test(q)) return 'studentEval';
    // 新增意图
    if (/教师信息|老师是谁|工号|登录名|教师资料/.test(q)) return 'teacherInfo';
    if (/有哪些年级|年级列表|学段|几个年级/.test(q)) return 'gradeInfo';
    if (/节次|课表时间段|第几节|第.节|上午.*几节|下午.*几节|几节课|几点开始|几点结束/.test(q)) return 'periodInfo';
    if (/有哪些科目|科目列表|学科列表|开了什么课/.test(q)) return 'subjectInfo';
    if (/开了哪些课|开了什么课/.test(q)) return 'course-club'; // 追问"该教师开了哪些课"默认归社团课
    if (/有哪些班级|班级列表|某年级的班/.test(q) || (e.grade && /班级|班/.test(q) && !/评比|评价|得分|排名/.test(q))) return 'classInfo';
    if (/学生名单|班级学生|有哪些学生|某班.*学生|学生.*哪个班/.test(q)) return 'classStudent';
    if (/第几周|当前周|本周|周次|学期|学生数|教师数|多少学生|多少教师|学生总数|教师总数|校部|几个班|班级数|年级/.test(q)) return 'baseData';
    return 'fallback';
  }

  const scopeLabel = () => {
    const c = DATASET_CAMPUS.find(x => x.id === state.campusId);
    const t = DATASET_TERM.find(x => x.id === state.termId);
    return `${c ? c.campusName : '全部校部'} · ${t ? t.termName : '全部学期'}`;
  };

  // ---- handler: 课程 ----
  // 表头字段（与驾驶舱课程卡字段一致）：课程名称/开课教师/校部/已选·上限/上课时间/地点
  const COURSE_RECORD_COLS = ['课程名称', '开课教师', '校部', '已选/上限', '上课时间', '地点'];
  const courseRecordRow = c => {
    const total = c.numLimit || 0;
    const enrolled = c.studentCount || 0;
    const campusName = c.campusName || resolveCampusName(c.campusId) || '—';
    return [c.name, c.teacherName || '—', campusName, `${enrolled} / ${total}`, c.weekDay || '—', c.location || '—'];
  };
  function handleCourse(kind, q, e) {
    const isClub = kind === 'course-club';
    const resp = isClub ? MOCK_API.getSchoolCourseList(state.campusId, state.termId) : MOCK_API.getSchoolTeamList(state.campusId, state.termId);
    let rows = resp.rows || [];
    const kindName = isClub ? '社团课' : '校队课';
    let rows2 = rows.slice();
    if (e.teacher) rows2 = rows2.filter(r => r.teacherName === e.teacher);
    if (e.grade) rows2 = rows2.filter(r => r.gradeCode === e.grade);
    const wantNotFull = /没报满|未报满|没满|未满|缺人/.test(q);
    const wantTop = /最多|最热|热门|排行|排名/.test(q);
    const wantBottom = /最少|冷门/.test(q);
    if (wantNotFull) rows2 = rows2.filter(r => r.studentCount < r.numLimit);
    const rate = r => r.numLimit ? r.studentCount / r.numLimit : 0;
    if (wantTop) rows2.sort((a, b) => rate(b) - rate(a));
    if (wantBottom) rows2.sort((a, b) => rate(a) - rate(b));
    const courseCard = (slice) => ({ type: 'records', columns: COURSE_RECORD_COLS, rows: slice.map(courseRecordRow) });

    // 子意图：查某门课程的具体信息（上课时间/地点/教师等）
    if (e.courseName) {
      const course = rows.find(r => r.name === e.courseName);
      if (!course) return { text: `未找到「${escapeHtml(e.courseName)}」这门${kindName}。` };
      const campusName = resolveCampusName(course.campusId) || '—';
      const total = course.numLimit || 0;
      const enrolled = course.studentCount || 0;
      // 根据问题中提到的具体字段回答
      if (/上课时间|几点|时间/.test(q)) {
        return { text: `「${escapeHtml(course.name)}」的上课时间是${escapeHtml(course.weekDay || '—')}。` };
      }
      if (/地点|在哪|教室|场地/.test(q)) {
        return { text: `「${escapeHtml(course.name)}」的上课地点是${escapeHtml(course.location || '—')}。` };
      }
      if (/教师|老师|谁开的|谁教/.test(q)) {
        return { text: `「${escapeHtml(course.name)}」的开课教师是${escapeHtml(course.teacherName || '—')}。` };
      }
      // 默认：展示课程完整信息
      return { text: `「${escapeHtml(course.name)}」：开课教师 ${escapeHtml(course.teacherName || '—')}，校部 ${escapeHtml(campusName)}，已选 ${enrolled}/${total}，上课时间 ${escapeHtml(course.weekDay || '—')}，地点 ${escapeHtml(course.location || '—')}。` };
    }

    if (e.teacher) {
      if (!rows2.length) return { text: `未找到${escapeHtml(e.teacher)}的${kindName}。` };
      return { text: `${escapeHtml(e.teacher)}共开设 ${rows2.length} 门${kindName}：`, card: courseCard(rows2.slice(0, 8)) };
    }
    if (wantNotFull) {
      if (!rows2.length) return { text: `当前范围（${scopeLabel()}）所有${kindName}均已报满。` };
      return { text: `当前范围有 ${rows2.length} 门${kindName}未报满：`, card: courseCard(rows2.slice(0, 8)) };
    }
    if (wantTop || wantBottom) {
      if (!rows2.length) return { text: `未找到${kindName}数据。` };
      const dir = wantTop ? '报名率最高' : '报名率最低';
      return { text: `${kindName}报名率${dir}前 ${Math.min(5, rows2.length)} 名：`, card: courseCard(rows2.slice(0, 5)) };
    }
    // 默认：列出前 5
    if (!rows2.length) return { text: `未找到${kindName}数据。` };
    return { text: `当前范围共 ${rows2.length} 门${kindName}，最新 ${Math.min(5, rows2.length)} 门：`, card: courseCard(rows2.slice(0, 5)) };
  }

  // ---- handler: 教师请假 ----
  // 明细列（与查看明细抽屉一致）：教师/请假类型/开始时间/结束时间/时长/审批状态
  const LEAVE_RECORD_COLS = ['教师', '请假类型', '开始时间', '结束时间', '时长', '审批状态'];
  const leaveRecordRow = r => [
    r.teacherName, LEAVE_TYPE_MAP[r.leaveType] || '—',
    fmtLeaveTime(r.leaveBeginDate, r.leaveBeginPeriod), fmtLeaveTime(r.leaveEndDate, r.leaveEndPeriod),
    `${leaveToHours(r.leaveDays)} 小时`, LEAVE_STATUS_MAP[r.status] || '—',
  ];
  function handleLeave(q, e) {
    const resp = MOCK_API.getTeacherLeaveList(state.campusId, state.termId);
    let rows = resp.rows || [];
    if (e.teacher) {
      const tr = rows.filter(r => r.teacherName === e.teacher);
      if (!tr.length) return { text: `未找到${escapeHtml(e.teacher)}的请假记录。` };
      const hours = tr.reduce((s, r) => s + r.leaveDays, 0);
      return { text: `${escapeHtml(e.teacher)}共请假 ${tr.length} 次，累计 ${leaveToHours(hours)} 小时（${hours} 天）：`, card: { type: 'records', columns: LEAVE_RECORD_COLS, rows: tr.slice(0, 8).map(leaveRecordRow) } };
    }
    if (e.leaveType != null) {
      const tr = rows.filter(r => r.leaveType === e.leaveType);
      const hours = tr.reduce((s, r) => s + r.leaveDays, 0);
      if (!tr.length) return { text: `未找到${e.leaveTypeName}记录。` };
      return { text: `${e.leaveTypeName}共 ${tr.length} 人次，累计 ${leaveToHours(hours)} 小时：`, card: { type: 'records', columns: LEAVE_RECORD_COLS, rows: tr.slice(0, 8).map(leaveRecordRow) } };
    }
    if (e.status != null) {
      const tr = rows.filter(r => r.status === e.status);
      const name = LEAVE_STATUS_MAP[e.status];
      if (!tr.length) return { text: `当前没有${name}的请假。` };
      return { text: `${name}的请假共 ${tr.length} 条：`, card: { type: 'records', columns: LEAVE_RECORD_COLS, rows: tr.slice(0, 8).map(leaveRecordRow) } };
    }
    if (e.week) {
      const tr = rows.filter(r => r.weekSeq === e.week);
      if (!tr.length) return { text: `第 ${e.week} 周没有请假记录。` };
      const hours = tr.reduce((s, r) => s + r.leaveDays, 0);
      return { text: `第 ${e.week} 周共 ${tr.length} 条请假，累计 ${leaveToHours(hours)} 小时：`, card: { type: 'records', columns: LEAVE_RECORD_COLS, rows: tr.slice(0, 8).map(leaveRecordRow) } };
    }
    if (/最多|最长|谁.*请假/.test(q)) {
      const byT = new Map();
      rows.forEach(r => byT.set(r.teacherName, (byT.get(r.teacherName) || 0) + r.leaveDays));
      const sorted = Array.from(byT.entries()).map(([n, d]) => ({ name: n, days: d })).sort((a, b) => b.days - a.days);
      if (!sorted.length) return { text: '未找到请假数据。' };
      return { text: `请假累计时长最长前 ${Math.min(5, sorted.length)} 名教师：`, card: { columns: ['教师', '累计时长'], rows: sorted.slice(0, 5).map(x => ({ label: x.name, value: `${leaveToHours(x.days)} 小时` })) } };
    }
    // 默认：概览
    const totalHours = rows.reduce((s, r) => s + r.leaveDays, 0);
    const byType = {};
    rows.forEach(r => { byType[LEAVE_TYPE_MAP[r.leaveType]] = (byType[LEAVE_TYPE_MAP[r.leaveType]] || 0) + 1; });
    return { text: `当前范围共 ${rows.length} 条请假，累计 ${leaveToHours(totalHours)} 小时。`, card: { columns: ['请假类型', '人次'], rows: Object.entries(byType).map(([k, v]) => ({ label: k, value: `${v} 人次` })) } };
  }

  // ---- handler: 学生评价 ----
  // 明细列：班级/学号/姓名/性别/评价项（一级评分项-二级评分项 或 一级评分项）/评分
  const STUEVAL_RECORD_COLS = ['班级', '学号', '姓名', '性别', '评价项', '评分'];
  const stuevalRecordRow = r => [
    r.termClassName || '—', r.sno || '—', r.studentName || '—', SEX_MAP[r.sex] || '—',
    r.indexName || '—', Math.round(parseFloat(r.indexValue)),
  ];
  function handleStudentEval(q, e) {
    const resp = MOCK_API.getStudentEvaluationList(state.campusId, state.termId);
    let rows = resp.rows || [];
    // 子意图：评价覆盖率（全局指标，不需要年级）
    if (/覆盖率/.test(q)) {
      const total = MOCK_API.getStudentTotal(state.campusId, state.termId).total;
      const cov = MOCK_STUDENT_EVAL_COVERAGE[state.campusId] ?? MOCK_STUDENT_EVAL_COVERAGE[''];
      const evaluated = Math.round(total * cov / 100);
      return { text: `评价覆盖率 ${cov.toFixed(1)}%（已评价 ${evaluated.toLocaleString()} / 应评价 ${total.toLocaleString()} 人）。` };
    }
    // 年级为可选槽位：未指定年级时跨所有年级统计（各年级评价项不一致，仅聚合存在该评价项的年级）
    if (e.grade) {
      rows = rows.filter(r => r.gradeCode === e.grade);
    }
    const evalScope = e.grade ? (e.gradeName || e.grade) : '全部年级';
    // 子意图：某评价项（一级评分项-二级评分项 或 一级评分项）平均分
    if (e.stuEvalItem) {
      const sr = rows.filter(r => r.indexName === e.stuEvalItem);
      if (!sr.length) return { text: `未找到评价项「${e.stuEvalItem}」的评价数据。` };
      const avg = sr.reduce((s, r) => s + parseFloat(r.indexValue), 0) / sr.length;
      return { text: `评价项「${e.stuEvalItem}」平均分 ${avg.toFixed(1)} 分（${evalScope}，基于 ${sr.length} 条评价）：`, card: { type: 'records', columns: STUEVAL_RECORD_COLS, rows: sr.slice(0, 8).map(stuevalRecordRow) } };
    }
    // 子意图：哪个评分项评价平均分最高/最低
    const wantHighest = /最高|最好|最高分/.test(q);
    const wantLowest = /最低|最差|最低分/.test(q);
    if ((wantHighest || wantLowest) && !e.student && !e.className && !e.subject && !e.evalItem && !e.stuEvalItem) {
      const bySub = new Map();
      rows.forEach(r => {
        const v = parseFloat(r.indexValue);
        if (Number.isNaN(v) || !r.subjectName) return;
        if (!bySub.has(r.subjectName)) bySub.set(r.subjectName, { sum: 0, n: 0 });
        const o = bySub.get(r.subjectName);
        o.sum += v; o.n += 1;
      });
      if (!bySub.size) return { text: '未找到学生评价数据。' };
      const arr = Array.from(bySub.entries()).map(([name, o]) => ({ name, avg: Math.round((o.sum / o.n) * 10) / 10 })).sort((a, b) => b.avg - a.avg);
      if (wantHighest) {
        return { text: `评价平均分最高的评分项（${evalScope}）：${arr[0].name}（${arr[0].avg} 分）`, card: { type: 'records', columns: ['评分项', '评价平均分'], rows: arr.slice(0, 5).map(x => [x.name, x.avg + ' 分']) } };
      }
      const last = arr[arr.length - 1];
      return { text: `评价平均分最低的评分项（${evalScope}）：${last.name}（${last.avg} 分）`, card: { type: 'records', columns: ['评分项', '评价平均分'], rows: arr.slice(-5).reverse().map(x => [x.name, x.avg + ' 分']) } };
    }
    // 子意图：某学生评价
    if (e.student) {
      const sr = rows.filter(r => r.studentName === e.student);
      if (!sr.length) return { text: `未找到${escapeHtml(e.student)}的评价记录。` };
      const avg = sr.length ? sr.reduce((s, r) => s + parseFloat(r.indexValue), 0) / sr.length : 0;
      return { text: `${escapeHtml(e.student)}共 ${sr.length} 条评价，平均分 ${avg.toFixed(1)} 分（${evalScope}）：`, card: { type: 'records', columns: STUEVAL_RECORD_COLS, rows: sr.slice(0, 8).map(stuevalRecordRow) } };
    }
    // 子意图：某评分项评价平均分
    if (e.subject) {
      const sr = rows.filter(r => r.subjectName === e.subject);
      if (!sr.length) return { text: `未找到${e.subject}的评价数据。` };
      const avg = sr.reduce((s, r) => s + parseFloat(r.indexValue), 0) / sr.length;
      return { text: `${e.subject}评价平均分 ${avg.toFixed(1)} 分（${evalScope}，基于 ${sr.length} 条评价）：`, card: { type: 'records', columns: STUEVAL_RECORD_COLS, rows: sr.slice(0, 8).map(stuevalRecordRow) } };
    }
    // 子意图：某年级/班级评价
    if (e.className || e.grade) {
      const sr = rows.filter(r => e.className ? r.termClassName === e.className : r.gradeCode === e.grade);
      if (!sr.length) return { text: '未找到相关学生评价数据。' };
      const scope = e.className || e.gradeName;
      const avg = sr.length ? sr.reduce((s, r) => s + parseFloat(r.indexValue), 0) / sr.length : 0;
      return { text: `${scope}学生评价共 ${sr.length} 条，平均分 ${avg.toFixed(1)} 分：`, card: { type: 'records', columns: STUEVAL_RECORD_COLS, rows: sr.slice(0, 8).map(stuevalRecordRow) } };
    }
    // 子意图：概览（兜底，跨全部年级）
    return { text: `${evalScope}学生评价共 ${rows.length} 条。可问「语文评价平均分」「语文-期末的评价平均分」「张明的评价」「评价覆盖率」「哪个评分项评价平均分最高」等。` };
  }

  // ---- handler: 班级评价 ----
  // 明细列（与查看明细抽屉一致）：校部/学期/周次/评比项/班级/评分/记录日期
  const CLASSEVAL_RECORD_COLS = ['校部', '学期', '周次', '评比项', '班级', '评分', '记录日期'];
  const classevalRecordRow = r => [
    r.campusName || '—', r.termName || '—', r.weekName || '—', r.evaluationItemName || '—',
    r.termClassName || '—', r.score, r.evaluationDate || '—',
  ];
  function handleClassEval(q, e) {
    const resp = MOCK_API.getEvaluationList(state.campusId, state.termId);
    const rows = resp.rows || [];
    const byClass = new Map();
    rows.forEach(r => {
      if (!byClass.has(r.termClassName)) byClass.set(r.termClassName, { sum: 0, n: 0 });
      const o = byClass.get(r.termClassName);
      o.sum += r.score; o.n += 1;
    });
    const ranking = Array.from(byClass.entries()).map(([cn, o]) => ({ name: cn, avg: Math.round((o.sum / o.n) * 10) / 10 })).sort((a, b) => b.avg - a.avg);

    if (e.className) {
      const c = ranking.find(x => x.name === e.className);
      if (!c) return { text: `未找到${e.className}的评比数据。` };
      const cr = rows.filter(r => r.termClassName === e.className);
      return { text: `${e.className}平均评比得分 ${c.avg} 分（排名第 ${ranking.indexOf(c) + 1} / ${ranking.length}），共 ${cr.length} 条记录：`, card: { type: 'records', columns: CLASSEVAL_RECORD_COLS, rows: cr.slice(0, 8).map(classevalRecordRow) } };
    }
    if (e.evalItem) {
      const ir = rows.filter(r => r.evaluationItemName === e.evalItem);
      if (!ir.length) return { text: `未找到${e.evalItem}的评比数据。` };
      const byC = new Map();
      ir.forEach(r => {
        if (!byC.has(r.termClassName)) byC.set(r.termClassName, { sum: 0, n: 0 });
        const o = byC.get(r.termClassName);
        o.sum += r.score; o.n += 1;
      });
      const r2 = Array.from(byC.entries()).map(([cn, o]) => ({ name: cn, avg: Math.round((o.sum / o.n) * 10) / 10 })).sort((a, b) => a.avg - b.avg);
      return { text: `「${e.evalItem}」得分最低的班级：${r2[0].name}（${r2[0].avg} 分），共 ${ir.length} 条记录：`, card: { type: 'records', columns: CLASSEVAL_RECORD_COLS, rows: ir.slice(0, 8).map(classevalRecordRow) } };
    }
    if (e.grade && !e.className) {
      // 按年级过滤（可选周次）
      let gr = rows.filter(r => r.gradeCode === e.grade);
      if (e.week) gr = gr.filter(r => r.weekSeq === e.week);
      if (!gr.length) return { text: `未找到${e.gradeName}${e.week ? '第' + e.week + '周' : ''}的班级评比数据。` };
      const byG = new Map();
      gr.forEach(r => {
        if (!byG.has(r.termClassName)) byG.set(r.termClassName, { sum: 0, n: 0 });
        const o = byG.get(r.termClassName);
        o.sum += r.score; o.n += 1;
      });
      const gradeRanking = Array.from(byG.entries()).map(([cn, o]) => ({ name: cn, avg: Math.round((o.sum / o.n) * 10) / 10 })).sort((a, b) => b.avg - a.avg);
      const scope = `${e.gradeName}各班${e.week ? '（第' + e.week + '周）' : ''}`;
      return { text: `${scope}评比得分排名（共 ${gradeRanking.length} 个班），明细记录：`, card: { type: 'records', columns: CLASSEVAL_RECORD_COLS, rows: gr.slice(0, 8).map(classevalRecordRow) } };
    }
    if (/最高|最高分/.test(q)) {
      if (!ranking.length) return { text: '未找到班级评比数据。' };
      const top = ranking[0];
      const tr = rows.filter(r => r.termClassName === top.name);
      return { text: `评比得分最高的班级：${top.name}（${top.avg} 分），明细记录：`, card: { type: 'records', columns: CLASSEVAL_RECORD_COLS, rows: tr.slice(0, 8).map(classevalRecordRow) } };
    }
    if (/最低|最低分/.test(q)) {
      if (!ranking.length) return { text: '未找到班级评比数据。' };
      const last = ranking[ranking.length - 1];
      const tr = rows.filter(r => r.termClassName === last.name);
      return { text: `评比得分最低的班级：${last.name}（${last.avg} 分），明细记录：`, card: { type: 'records', columns: CLASSEVAL_RECORD_COLS, rows: tr.slice(0, 8).map(classevalRecordRow) } };
    }
    // 默认：排名
    if (!ranking.length) return { text: '未找到班级评比数据。' };
    return { text: `班级评比得分排名（共 ${ranking.length} 个班）：`, card: { columns: ['排名·班级', '得分'], rows: ranking.slice(0, 8).map((x, i) => ({ label: `${i + 1}. ${x.name}`, value: x.avg + ' 分' })) } };
  }

  // ---- handler: 基础数据 ----
  function handleBaseData(q, e) {
    if (/第几周|当前周|本周/.test(q)) {
      const weeks = MOCK_API.getAllWeek(state.termId).rows;
      const cur = weeks.find(w => w.weekSeq === 12) || weeks[weeks.length - 1];
      return { text: `当前为${MOCK_API.getCurrentTerm().data.termName}，第 ${cur ? cur.weekSeq : '—'} 周（本学期共 ${weeks.length} 周）。` };
    }
    if (/学期.*结束|结束.*学期|学期.*时间|起止|什么时候|开始|截止/.test(q)) {
      const t = MOCK_API.getCurrentTerm().data;
      return { text: `${t.termName}：${t.startDate} ~ ${t.endDate}。` };
    }
    if (/学生数|多少学生|学生总数/.test(q)) {
      const total = MOCK_API.getStudentTotal(state.campusId, state.termId).total;
      return { text: `${state.campusId ? (DATASET_CAMPUS.find(c => c.id === state.campusId)?.campusName || '当前校部') : '全部校部'}学生总数 ${total.toLocaleString()} 人。` };
    }
    if (/教师数|多少教师|教师总数/.test(q)) {
      const total = MOCK_API.getTeacherTotal(state.campusId).total;
      return { text: `${state.campusId ? (DATASET_CAMPUS.find(c => c.id === state.campusId)?.campusName || '当前校部') : '全部校部'}教师总数 ${total} 人。` };
    }
    if (/校部/.test(q) && !/多少/.test(q)) {
      return { text: `共有 ${DATASET_CAMPUS.length} 个校部：${DATASET_CAMPUS.map(c => c.campusName).join('、')}。` };
    }
    if (/年级/.test(q) && !/班级数|几个班/.test(q)) {
      return { text: `共有 ${GRADE_LIST.length} 个年级：${GRADE_LIST.map(g => g.gradeName).join('、')}。` };
    }
    if (/班级数|几个班/.test(q)) {
      if (e.grade) {
        const cnt = CLASS_LIST.filter(c => c.gradeCode === e.grade).length;
        return { text: `${e.gradeName}共有 ${cnt} 个班级：${CLASS_LIST.filter(c => c.gradeCode === e.grade).map(c => c.termClassName).join('、')}。` };
      }
      return { text: `当前共有 ${CLASS_LIST.length} 个班级。` };
    }
    // 概览
    const t = MOCK_API.getCurrentTerm().data;
    const stu = MOCK_API.getStudentTotal(state.campusId, state.termId).total;
    const tea = MOCK_API.getTeacherTotal(state.campusId).total;
    return { text: `${t.termName} · 第 12 周；教师 ${tea} 人，学生 ${stu.toLocaleString()} 人（${scopeLabel()}）。` };
  }

  // ---- handler: 教师信息查询 (INTENT-07) ----
  const TEACHER_INFO_COLS = ['教师 ID', '姓名', '登录名'];
  function handleTeacherInfo(q, e) {
    if (!e.teacher) return { text: '请指定要查询的教师姓名，如「张老师的教师信息」。' };
    // 从请假/课程数据匹配 teacherId
    const sources = [DATASET_TEACHER_LEAVE, DATASET_SCHOOL_COURSE, DATASET_SCHOOL_TEAM];
    let teacherId = null;
    for (const src of sources) {
      const found = src.find(r => r.teacherName === e.teacher);
      if (found) { teacherId = found.teacherId; break; }
    }
    if (!teacherId) return { text: `未找到${escapeHtml(e.teacher)}的教师信息。` };
    const resp = MOCK_API.getUserById(teacherId);
    const d = resp.data;
    if (!d) return { text: `未找到${escapeHtml(e.teacher)}的教师信息。` };
    return { text: `${escapeHtml(e.teacher)}：教师 ID ${d.id}，登录名 ${escapeHtml(d.loginName)}。`, card: { type: 'records', columns: TEACHER_INFO_COLS, rows: [[d.id, d.name, d.loginName]] } };
  }

  // ---- handler: 年级信息查询 (INTENT-08) ----
  const GRADE_INFO_COLS = ['年级编码', '年级名称', '学段', '启用'];
  function handleGradeInfo(q, e) {
    const rows = MOCK_API.getAllGrade().rows || [];
    if (!rows.length) return { text: '未找到年级数据。' };
    const stageMap = { 1: '小学', 2: '初中', 3: '高中' };
    return { text: `共有 ${rows.length} 个年级：${rows.map(r => r.gradeName).join('、')}。`, card: { type: 'records', columns: GRADE_INFO_COLS, rows: rows.map(r => [r.gradeCode, r.gradeName, stageMap[r.stage] || '—', r.enabled ? '是' : '否']) } };
  }

  // ---- handler: 节次信息查询 (INTENT-11) ----
  const PERIOD_INFO_COLS = ['节次', '类型', '顺序', '起止时间', '启用'];
  function handlePeriodInfo(q, e) {
    const rows = MOCK_API.getAllPeriod().rows || [];
    if (!rows.length) return { text: '未找到节次数据。' };
    const am = rows.filter(r => r.periodType === '上午');
    const pm = rows.filter(r => r.periodType === '下午');

    // 子意图：第N节课几点开始/结束 → 直接回答具体时间
    const m = q.match(/第(.+?)节/);
    if (m && /几点|开始|结束|时间/.test(q)) {
      const period = rows.find(r => r.periodName === `第${m[1]}节`);
      if (period) {
        return { text: `${period.periodName}（${period.periodType}）：${period.startTime} - ${period.endTime}。` };
      }
    }

    // 子意图：上午/下午有几节课
    if (/上午/.test(q) && /几节/.test(q)) {
      return { text: `上午共有 ${am.length} 节课：${am.map(r => `${r.periodName}（${r.startTime}-${r.endTime}）`).join('、')}。` };
    }
    if (/下午/.test(q) && /几节/.test(q)) {
      return { text: `下午共有 ${pm.length} 节课：${pm.map(r => `${r.periodName}（${r.startTime}-${r.endTime}）`).join('、')}。` };
    }

    // 默认：展示全部节次
    return { text: `共有 ${rows.length} 个节次（上午 ${am.length} 节、下午 ${pm.length} 节）。`, card: { type: 'records', columns: PERIOD_INFO_COLS, rows: rows.map(r => [r.periodName, r.periodType, r.periodOrder, `${r.startTime}-${r.endTime}`, r.enabled ? '是' : '否']) } };
  }

  // ---- handler: 科目信息查询 (INTENT-12) ----
  const SUBJECT_INFO_COLS = ['科目编码', '科目名称', '启用'];
  function handleSubjectInfo(q, e) {
    const rows = MOCK_API.getAllSubject().rows || [];
    if (!rows.length) return { text: '未找到科目数据。' };
    return { text: `共有 ${rows.length} 个科目：${rows.map(r => r.subjectName).join('、')}。`, card: { type: 'records', columns: SUBJECT_INFO_COLS, rows: rows.map(r => [r.subjectCode, r.subjectName, r.enabled ? '是' : '否']) } };
  }

  // ---- handler: 班级信息查询 (INTENT-13) ----
  const CLASS_INFO_COLS = ['班级名称', '校部', '年级', '状态'];
  function handleClassInfo(q, e) {
    const resp = MOCK_API.getTermClass(state.campusId, state.termId, e.grade);
    const rows = resp.rows || [];
    if (!rows.length) return { text: '未找到班级数据。' };
    const scope = e.grade ? e.gradeName : '全部';
    return { text: `${scope}共有 ${rows.length} 个班级：${rows.map(r => r.termClassName).join('、')}。`, card: { type: 'records', columns: CLASS_INFO_COLS, rows: rows.map(r => [r.termClassName, r.campusName, r.gradeName, r.classStatus === 1 ? '正常' : '—']) } };
  }

  // ---- handler: 班级学生查询 (INTENT-14) ----
  const CLASS_STUDENT_COLS = ['学号', '姓名', '班级', '校部', '性别', '入学时间'];
  function handleClassStudent(q, e) {
    if (!e.className) return { text: '请指定要查询的班级，如「一(1)班有哪些学生？」' };
    const cls = CLASS_EVAL_CLASSES.find(c => c.termClassName === e.className);
    if (!cls) return { text: `未找到${e.className}。` };
    const resp = MOCK_API.getTermClassStudentByTermClassId(cls.termClassId);
    const rows = resp.rows || [];
    if (!rows.length) return { text: `${e.className}暂无学生数据。` };
    return { text: `${e.className}共有 ${rows.length} 名学生：`, card: { type: 'records', columns: CLASS_STUDENT_COLS, rows: rows.map(r => [r.sno, r.name, r.termClassName, r.campusName, SEX_MAP[r.sex] || '—', r.enrollmentDate]) } };
  }

  // 欢迎页 4 推荐问题
  const WELCOME_QUESTIONS = [
    '当前是第几周？',
    '各班级评比得分排名如何？',
    '当前报名人数最多的社团课有哪些？',
    '本周一年级各班评比情况如何？',
  ];
  const DATA_UPDATE = '2026-06-26 02:35';
  // 追问问题：根据意图 + 回答内容动态生成（模拟 LLM 生成，真实接入后由模型输出）
  // 规则：不与用户当前问题重复、不与已展示过的追问重复
  const usedFollowups = new Set();  // 全局已展示追问集合
  function generateFollowups(intent, ans, userQuestion) {
    const pools = {
      'course-club': ['哪些社团课还没报满？', '校队课报名情况如何？', ans.card?.rows?.[0]?.[0] ? `${ans.card.rows[0][0]}的上课时间是什么？` : '社团课报名率排行？', '哪些社团课人数最少？'],
      'course-team': ['哪些校队课还没报满？', '社团课报名情况如何？', '校队课报名率排行？', '校队课有哪些年级的课？'],
      'leave': [ans.conclusion?.includes('张老师') ? '张老师开了哪些课？' : '请假最多的老师是谁？', '有哪些待审批的请假？', '病假有多少人次？', '调休有多少人次？', '第8周有多少请假？'],
      'studentEval': [(() => { const c = ans.conclusion || ''; const pick = STUDENT_EVAL_SUBJECTS.find(s => !c.includes(s)) || STUDENT_EVAL_SUBJECTS[0]; return `${pick}的评价平均分是多少？`; })(), '评价覆盖率是多少？', '哪个评分项评价平均分最高？', '哪个评分项评价平均分最低？', '张明的评价情况？'],
      'classEval': [ans.conclusion?.includes('最高') ? '哪个班级评比得分最低？' : '哪个班级评比得分最高？', '卫生常规得分排名如何？', '一年级各班评比情况如何？', '课堂纪律得分排名如何？'],
      'baseData': ['本学期什么时候结束？', '小学部有多少学生？', '当前是第几周？', '中学部有多少学生？', '共有几个校部？'],
      'teacherInfo': [(() => { const m = ans.conclusion?.match(/^(.+?)：/); return m ? `${m[1]}请了几天假？` : '请假最多的老师是谁？'; })(), (() => { const m = ans.conclusion?.match(/^(.+?)：/); return m ? `${m[1]}开了哪些课？` : '哪些社团课还没报满？'; })(), '有哪些待审批的请假？'],
      'gradeInfo': ['一年级有几个班？', '三年级的学生评价如何？', '六年级的评比情况？', '有哪些科目？'],
      'periodInfo': ['第一节课几点开始？', '下午有几节课？', '上午有几节课？', '第三节课几点结束？'],
      'subjectInfo': ['数学的评价平均分是多少？', '语文的评价情况？', '英语的评价平均分是多少？', '有哪些年级？'],
      'classInfo': ['一(1)班有哪些学生？', '一年级的评比情况如何？', '三年级有哪些班级？', '一(1)班的学生评价？'],
      'classStudent': ['这些学生的评价情况？', '该班的评比得分？', '该班有哪些社团课？', '该班的学生评价平均分？'],
    };
    const pool = pools[intent] || ['当前是第几周？', '张老师请了几天假？', '有哪些科目？', '学校有哪些年级？'];

    // 过滤：排除与用户当前问题重复 + 排除已展示过的追问
    const filtered = pool.filter(q => {
      if (!q) return false;
      // 与当前问题相似（去标点后包含关系）
      const norm = q.replace(/[？?！!。，,.]/g, '').trim();
      const userNorm = (userQuestion || '').replace(/[？?！!。，,.]/g, '').trim();
      if (norm && userNorm && (userNorm.includes(norm) || norm.includes(userNorm))) return false;
      // 已展示过
      if (usedFollowups.has(q)) return false;
      return true;
    });

    // 取前 2 个，记录到已展示集合
    const result = filtered.slice(0, 2);
    result.forEach(q => usedFollowups.add(q));
    return result;
  }
  const INTENT_META = {
    'course-club': { domain: '课程', caliber: '统计当前学期、当前校部范围内已发布的社团课程报名数据。' },
    'course-team': { domain: '课程', caliber: '统计当前学期、当前校部范围内已发布的校队课程报名数据。' },
    'leave': { domain: '教师请假', caliber: '仅统计状态为审批完成的教师请假记录。' },
    'studentEval': { domain: '学生评价', caliber: '按当前学期、当前校部学生评价记录统计（排除总评行）。' },
    'classEval': { domain: '班级评价', caliber: '按班级评比记录的分数算术平均。' },
    'baseData': { domain: '基础数据', caliber: '当前学期基础数据。' },
    'teacherInfo': { domain: '基础数据', caliber: '按教师 ID 精确查询。' },
    'gradeInfo': { domain: '基础数据', caliber: '全量年级列表。' },
    'periodInfo': { domain: '基础数据', caliber: '全量节次列表。' },
    'subjectInfo': { domain: '基础数据', caliber: '全量科目列表。' },
    'classInfo': { domain: '班级学生', caliber: '按当前学期、当前校部过滤。' },
    'classStudent': { domain: '班级学生', caliber: '按班级 ID 查询学生名单。' },
  };
  const DISAMBIG_CANDIDATES = [
    { name: '李老师', campus: '小学部', subject: '语文', sno: 'T***21' },
    { name: '李老师', campus: '中学部', subject: '数学', sno: 'T***07' },
  ];
  const termRange = () => { const t = MOCK_API.getCurrentTerm().data; return `${t.startDate} 至 ${t.endDate}`; };
  const leaveDateRange = () => {
    const rows = MOCK_API.getTeacherLeaveList(state.campusId, state.termId).rows || [];
    if (!rows.length) return termRange();
    const dates = rows.map(r => r.leaveBeginDate).filter(Boolean).sort();
    return `${dates[0]} 至 ${rows.map(r => r.leaveEndDate).filter(Boolean).sort().pop()}`;
  };
  function buildChartForIntent(intent, q, e) {
    if (intent === 'course-club' || intent === 'course-team') {
      if (!/最多|报名人数|热门|排行|排名/.test(q)) return null;
      const resp = intent === 'course-club' ? MOCK_API.getSchoolCourseList(state.campusId, state.termId) : MOCK_API.getSchoolTeamList(state.campusId, state.termId);
      const rows = (resp.rows || []).slice().sort((a, b) => (b.studentCount || 0) - (a.studentCount || 0)).slice(0, 5);
      return { type: 'barV', name: `${intent === 'course-club' ? '社团' : '校队'}课报名人数前 5`, items: rows.map(r => ({ name: r.name, value: r.studentCount })) };
    }
    if (intent === 'classEval') {
      let rows = MOCK_API.getEvaluationList(state.campusId, state.termId).rows || [];
      if (e.grade) rows = rows.filter(r => r.gradeCode === e.grade);
      if (e.week) rows = rows.filter(r => r.weekSeq === e.week);
      const byClass = new Map();
      rows.forEach(r => { if (!byClass.has(r.termClassName)) byClass.set(r.termClassName, { sum: 0, n: 0 }); const o = byClass.get(r.termClassName); o.sum += r.score; o.n += 1; });
      const ranking = Array.from(byClass.entries()).map(([cn, o]) => ({ name: cn, value: Math.round((o.sum / o.n) * 10) / 10 })).sort((a, b) => b.value - a.value).slice(0, 8);
      return { type: 'barH', name: '班级评比得分', items: ranking };
    }
    return null;
  }

  function answerQuestion(q) {
    // 同名消歧（李老师）
    if (/李老师/.test(q)) {
      return { state: 'disambiguate', conclusion: '检测到「李老师」存在同名教师，请选择要查询的对象：', candidates: DISAMBIG_CANDIDATES };
    }
    // 未接入数据域
    if (/教师完整考勤|考勤明细|课程报名明细|报名明细/.test(q)) {
      return { state: 'not-connected', conclusion: '该数据域尚未接入智能问数。', scope: '当前可查询：基础数据、班级学生、教师请假、班级评价、学生评价、课程数据。' };
    }
    // 无权限
    if (/高中部|无权限|没有权限|未授权/.test(q)) {
      return { state: 'no-perm', conclusion: '无权限查看该数据。', scope: '你当前仅可查看授权校部范围内的数据，请联系管理员申请权限。' };
    }
    const e = extractEntities(q);
    const intent = matchIntent(q, e);
    let ans;
    if (intent === 'course-club' || intent === 'course-team') ans = handleCourse(intent, q, e);
    else if (intent === 'leave') ans = handleLeave(q, e);
    else if (intent === 'studentEval') ans = handleStudentEval(q, e);
    else if (intent === 'classEval') ans = handleClassEval(q, e);
    else if (intent === 'teacherInfo') ans = handleTeacherInfo(q, e);
    else if (intent === 'gradeInfo') ans = handleGradeInfo(q, e);
    else if (intent === 'periodInfo') ans = handlePeriodInfo(q, e);
    else if (intent === 'subjectInfo') ans = handleSubjectInfo(q, e);
    else if (intent === 'classInfo') ans = handleClassInfo(q, e);
    else if (intent === 'classStudent') ans = handleClassStudent(q, e);
    else if (intent === 'baseData') ans = handleBaseData(q, e);
    else {
      ans = {
        text: '未识别到您的问题。\n\n当前支持问数的数据范围：基础数据（学期/周次/师生数）、教师请假、班级评比、学生评价、社团课、校队课、教师信息、年级信息、节次信息、科目信息、班级信息、班级学生。',
        card: { rows: WELCOME_QUESTIONS.map(s => ({ label: s, value: '' })) },
        state: 'unrecognized',
      };
    }
    // 意图 → 对应查看明细抽屉
    const detailMap = { 'course-club': 'club', 'course-team': 'team', 'leave': 'leave', 'studentEval': 'studentEval', 'classEval': 'classEval' };
    ans.detail = detailMap[intent] || null;
    // 将当前槽位存入 ans，供「查看明细」时作为默认筛选条件带入
    ans.slots = e;
    if (ans.card) {
      const titleMap = { 'course-club': '社团课 · 数据明细', 'course-team': '校队课 · 数据明细', 'leave': '教师请假 · 数据明细', 'studentEval': '学生评价 · 数据明细', 'classEval': '班级评价 · 数据明细', 'teacherInfo': '教师信息 · 数据明细', 'gradeInfo': '年级信息 · 数据明细', 'periodInfo': '节次信息 · 数据明细', 'subjectInfo': '科目信息 · 数据明细', 'classInfo': '班级信息 · 数据明细', 'classStudent': '班级学生 · 数据明细' };
      ans.card.title = ans.card.title || titleMap[intent] || '可问的问题';
    }
    const meta = INTENT_META[intent] || { domain: '企微 OA', caliber: '' };
    ans.conclusion = ans.text;
    ans.chart = buildChartForIntent(intent, q, e);
    ans.timeRange = intent === 'leave' ? leaveDateRange() : termRange();
    ans.caliber = meta.caliber;
    ans.source = `企微 OA · ${meta.domain}数据，更新于 ${DATA_UPDATE}`;
    // 未识别不生成追问
    ans.followups = ans.state === 'unrecognized' ? [] : generateFollowups(intent, ans, q);
    return ans;
  }

  // ---- 聊天 UI + 多轮会话管理 ----
  let chatConvId = 0;
  let chatCurrent = { id: ++chatConvId, title: '', messages: [], createdAt: Date.now() };
  let chatConversations = [];   // 历史会话

  const fmtConvTime = (ts) => {
    if (!ts) return '';
    const d = new Date(ts);
    const p = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
  };
  const resetInputArea = () => {
    const input = document.getElementById('wdbChatInput');
    if (input) input.value = '';
    autoResize();
    chatThinking = false;
    if (chatTimer) { clearTimeout(chatTimer); chatTimer = null; }
    updateSendButton();
  };

  function renderCoursesCard(card) {
    const courses = card.courses || [];
    if (!courses.length) return '';
    const items = courses.map(c => {
      const total = c.numLimit || 0;
      const enrolled = c.studentCount || 0;
      const campusName = c.campusName || resolveCampusName(c.campusId) || '—';
      const f = (label, value) => `<div class="wdb-chat-field"><span>${escapeHtml(label)}</span><b>${escapeHtml(String(value))}</b></div>`;
      return `
        <div class="wdb-chat-course">
          <div class="wdb-chat-course-name">${escapeHtml(c.name)}</div>
          <div class="wdb-chat-course-fields">
            ${f('开课教师', c.teacherName || '—')}
            ${f('校部', campusName)}
            ${f('已选/上限', `${enrolled} / ${total}`)}
            ${f('上课时间', c.weekDay || '—')}
            ${f('地点', c.location || '—')}
          </div>
        </div>`;
    }).join('');
    return `<div class="wdb-chat-courses">${items}</div>`;
  }

  // 请假时间格式化（与查看明细一致：日期 + 时分）
  const fmtLeaveTime = (date, period) => date ? `${date} ${LEAVE_PERIOD_TIME[period] || ''}`.trim() : '—';

  function renderRecordsCard(card) {
    const cols = card.columns || [];
    const rows = card.rows || [];
    if (!rows.length) return '';
    const thead = `<thead><tr>${cols.map(c => `<th>${escapeHtml(c)}</th>`).join('')}</tr></thead>`;
    const tbody = rows.map(r =>
      `<tr>${r.map(cell => `<td>${escapeHtml(String(cell))}</td>`).join('')}</tr>`
    ).join('');
    return `<div class="wdb-chat-card-scroll"><table class="wdb-chat-card-table records">${thead}<tbody>${tbody}</tbody></table></div>`;
  }

  function renderChatCard(card) {
    if (!card) return '';
    const head = card.title ? `<div class="wdb-chat-card-head">${escapeHtml(card.title)}</div>` : '';
    if (card.type === 'courses') {
      const inner = renderCoursesCard(card);
      return inner ? `<div class="wdb-chat-card">${head}${inner}</div>` : '';
    }
    if (card.type === 'records') {
      const inner = renderRecordsCard(card);
      return inner ? `<div class="wdb-chat-card">${head}${inner}</div>` : '';
    }
    if (!card.rows || !card.rows.length) return '';
    const hasVal = card.rows.some(r => r.value);
    const cols = card.columns || ['项目', '数值'];
    const thead = hasVal
      ? `<thead><tr><th>${escapeHtml(cols[0] || '项目')}</th><th>${escapeHtml(cols[1] || '数值')}</th></tr></thead>`
      : '';
    const rows = card.rows.map(r => `
      <tr>
        <td class="wdb-chat-card-label">${escapeHtml(r.label)}</td>
        ${hasVal ? `<td class="wdb-chat-card-val">${r.value ? escapeHtml(String(r.value)) : '—'}</td>` : ''}
      </tr>`).join('');
    return `<div class="wdb-chat-card">${head}<table class="wdb-chat-card-table">${thead}<tbody>${rows}</tbody></table></div>`;
  }
  function renderDetailBtn(detail, msgIndex) {
    if (!detail) return '';
    return `<button type="button" class="wdb-chat-detail-btn" data-detail="${escapeHtml(detail)}" data-msg-idx="${msgIndex}">打开查看明细 →</button>`;
  }
  // ---- 结构化 bot 消息渲染 ----
  function metaBlock(m) {
    if (!m.timeRange && !m.caliber && !m.source) return '';
    return `<div class="wdb-ans-meta">
      ${m.timeRange ? `<div class="wdb-ans-meta-row"><b>时间范围</b>${escapeHtml(m.timeRange)}</div>` : ''}
      ${m.caliber ? `<div class="wdb-ans-meta-row"><b>统计口径</b>${escapeHtml(m.caliber)}</div>` : ''}
      ${m.source ? `<div class="wdb-ans-meta-row"><b>数据来源</b>${escapeHtml(m.source)}</div>` : ''}
    </div>`;
  }
  function followupsBlock(m) {
    if (!m.followups || !m.followups.length) return '';
    return `<div class="wdb-ans-followups">${m.followups.map(f => `<button type="button" class="wdb-ans-followup">${escapeHtml(f)}</button>`).join('')}</div>`;
  }
  function actionsBlock(i) {
    const icCopy = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
    const icHelp = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3 3 0 0 1 3 3v2.88Z"/></svg>`;
    const icImprove = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 14V2"/><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3 3 0 0 1-3-3v-.88Z"/></svg>`;
    return `<div class="wdb-ans-actions">
      <button type="button" class="wdb-ans-act" data-act="copy" data-idx="${i}">${icCopy}复制</button>
      <span class="wdb-ans-act sep">·</span>
      <button type="button" class="wdb-ans-act" data-act="helpful" data-idx="${i}">${icHelp}有帮助</button>
      <button type="button" class="wdb-ans-act" data-act="improve" data-idx="${i}">${icImprove}需改进</button>
    </div>`;
  }
  function stateBlock(m) {
    if (m.state === 'no-perm') {
      return `<div class="wdb-ans-state no-perm"><span class="ic">🔒</span><div><div>${escapeHtml(m.conclusion)}</div>${m.scope ? `<div style="margin-top:4px;color:#94a3b8;font-size:12px">${escapeHtml(m.scope)}</div>` : ''}</div></div>`;
    }
    if (m.state === 'not-connected') {
      return `<div class="wdb-ans-state not-connected"><span class="ic">⚠️</span><div><div>${escapeHtml(m.conclusion)}</div>${m.scope ? `<div style="margin-top:4px;color:#b45309;font-size:12px">${escapeHtml(m.scope)}</div>` : ''}</div></div>`;
    }
    return '';
  }
  function candidatesBlock(m) {
    if (!m.candidates) return '';
    return `<div class="wdb-ans-candidates">${m.candidates.map((c, idx) => `
      <div class="wdb-candidate" data-cand="${idx}">
        <div class="wdb-candidate-name">${escapeHtml(c.name)}</div>
        <div><b>校区</b><span>${escapeHtml(c.campus)}</span></div>
        <div><b>任教学科</b><span>${escapeHtml(c.subject)}</span></div>
        <div><b>工号</b><span>${escapeHtml(c.sno)}</span></div>
      </div>`).join('')}</div>`;
  }
  function renderBubble(m, i) {
    if (m.role === 'user') return `<div class="wdb-chat-bubble is-user">${escapeHtml(m.text)}</div>`;
    if (m.thinking) return `<div class="wdb-chat-thinking"><span class="wdb-dot-anim"><span></span><span></span><span></span></span>正在查询授权范围内的数据…</div>`;
    if (m.stopped) return `<div class="wdb-chat-bubble is-bot"><div class="wdb-ans-state stopped">已停止生成</div></div>`;
    // 状态型（无权限/未接入）
    if (m.state === 'no-perm' || m.state === 'not-connected') {
      return `<div class="wdb-chat-bubble is-bot">${stateBlock(m)}</div>`;
    }
    // 未识别：展示结论 + 推荐问题卡片（可点击），不展示追问
    if (m.state === 'unrecognized') {
      const recRows = (m.card?.rows || []).map((r, idx) => `
        <tr class="wdb-rec-row" data-rec-idx="${idx}" style="cursor:pointer;">
          <td class="wdb-chat-card-label" style="color:#e63323;">${escapeHtml(r.label)}</td>
        </tr>`).join('');
      return `<div class="wdb-chat-bubble is-bot">
        ${m.conclusion ? `<div class="wdb-ans-conclusion">${escapeHtml(m.conclusion)}</div>` : ''}
        <div class="wdb-chat-card"><div class="wdb-chat-card-head">推荐问题（点击直接提问）</div>
          <table class="wdb-chat-card-table"><tbody>${recRows}</tbody></table>
        </div>
        ${actionsBlock(i)}
      </div>`;
    }
    // 消歧
    if (m.state === 'disambiguate') {
      return `<div class="wdb-chat-bubble is-bot"><div class="wdb-ans-conclusion">${escapeHtml(m.conclusion)}</div>${candidatesBlock(m)}</div>`;
    }
    // 正常结构化
    const chartId = m.chart ? `wdb-chart-${chatCurrent.id}-${i}` : '';
    return `<div class="wdb-chat-bubble is-bot">
      ${m.conclusion ? `<div class="wdb-ans-conclusion">${escapeHtml(m.conclusion)}</div>` : ''}
      ${m.chart ? `<div id="${chartId}" class="wdb-ans-chart"></div>` : ''}
      ${renderChatCard(m.card)}
      ${renderDetailBtn(m.detail, i)}
      ${metaBlock(m)}
      ${followupsBlock(m)}
      ${actionsBlock(i)}
    </div>`;
  }
  function renderChartInBubble(id, chart) {
    const dom = document.getElementById(id);
    if (!dom || !chart || !chart.items || !chart.items.length) return;
    const inst = echarts.getInstanceByDom(dom) || echarts.init(dom);
    const isH = chart.type === 'barH';
    const names = chart.items.map(it => it.name);
    const vals = chart.items.map(it => it.value);
    inst.setOption({
      grid: { left: isH ? 64 : 36, right: 24, top: 16, bottom: isH ? 24 : 36 },
      xAxis: isH
        ? { type: 'value', splitLine: { lineStyle: { color: LINE } }, axisLabel: { color: INK_3, fontSize: 11 } }
        : { type: 'category', data: names, axisLine: { lineStyle: { color: LINE } }, axisLabel: { color: INK_3, fontSize: 11, interval: 0, rotate: 20 }, axisTick: { show: false } },
      yAxis: isH
        ? { type: 'category', data: names.slice().reverse(), axisLine: { lineStyle: { color: LINE } }, axisLabel: { color: INK_3, fontSize: 11 }, axisTick: { show: false } }
        : { type: 'value', splitLine: { lineStyle: { color: LINE } }, axisLabel: { color: INK_3, fontSize: 11 } },
      series: [{
        type: 'bar',
        barWidth: isH ? '56%' : '46%',
        data: isH ? vals.slice().reverse() : vals,
        itemStyle: { color: BRAND, shadowBlur: 8, shadowColor: GLOW, borderRadius: isH ? [0, 4, 4, 0] : [4, 4, 0, 0] },
        label: { show: true, position: isH ? 'right' : 'top', color: INK_3, fontSize: 11, formatter: '{c}' },
      }],
    }, true);
  }

  // ---- 欢迎页 ----
  function renderWelcome() {
    const term = MOCK_API.getCurrentTerm().data;
    return `<div class="wdb-chat-welcome">
      <h3>你好，我可以帮你查询企微 OA 数据</h3>
      <p>当前数据范围：${escapeHtml(term.termName)}，更新于 ${DATA_UPDATE}</p>
      <div class="wdb-chat-welcome-cards">
        ${WELCOME_QUESTIONS.map(q => `<div class="wdb-chat-welcome-card"><span class="ic">💬</span>${escapeHtml(q)}</div>`).join('')}
      </div>
    </div>`;
  }

  // ---- 消息渲染 ----
  function pushMessage(m) {
    chatCurrent.messages.push(m);
    if (m.role === 'user' && !chatCurrent.title) chatCurrent.title = m.text.slice(0, 16);
    renderMessages();
  }
  function renderMessages() {
    const box = document.getElementById('wdbChatMessages');
    if (!box) return;
    if (!chatCurrent.messages.length) { box.innerHTML = renderWelcome(); bindWelcome(); return; }
    const savedTop = box.scrollTop;
    box.innerHTML = chatCurrent.messages.map((m, i) => renderBubble(m, i)).join('');
    box.scrollTop = box.scrollHeight;
    bindBubbleEvents();
    chatCurrent.messages.forEach((m, i) => { if (m.chart) renderChartInBubble(`wdb-chart-${chatCurrent.id}-${i}`, m.chart); });
  }
  function bindWelcome() {
    document.querySelectorAll('.wdb-chat-welcome-card').forEach(card => {
      card.addEventListener('click', () => sendQuestion(card.textContent.replace(/^💬/, '').trim()));
    });
  }
  function bindBubbleEvents() {
    const box = document.getElementById('wdbChatMessages');
    if (!box) return;
    box.querySelectorAll('.wdb-ans-followup').forEach(b => b.addEventListener('click', () => sendQuestion(b.textContent)));
    box.querySelectorAll('.wdb-rec-row').forEach(b => b.addEventListener('click', () => sendQuestion(b.textContent.trim())));
    box.querySelectorAll('.wdb-chat-detail-btn').forEach(b => b.addEventListener('click', () => {
      const detail = b.dataset.detail;
      const msgIdx = Number(b.dataset.msgIdx);
      const slots = chatCurrent.messages[msgIdx]?.slots || {};
      openDetailFromChat(detail, slots);
    }));
    box.querySelectorAll('.wdb-candidate').forEach(b => b.addEventListener('click', () => resolveDisambiguate(Number(b.dataset.cand))));
    box.querySelectorAll('.wdb-ans-act[data-act]').forEach(b => {
      b.addEventListener('click', () => {
        const idx = Number(b.dataset.idx);
        const act = b.dataset.act;
        if (act === 'copy') copyAnswer(idx);
        else toggleFeedback(idx, act);
      });
    });
    // 同步已有反馈态
    chatCurrent.messages.forEach((m, i) => {
      if (m.feedback) {
        const btn = box.querySelector(`.wdb-ans-act[data-act="${m.feedback}"][data-idx="${i}"]`);
        btn?.classList.add('active');
      }
    });
  }
  function copyAnswer(idx) {
    const m = chatCurrent.messages[idx];
    if (!m) return;
    const lines = [m.conclusion || m.text || ''];
    if (m.timeRange) lines.push(`时间范围：${m.timeRange}`);
    if (m.caliber) lines.push(`统计口径：${m.caliber}`);
    if (m.source) lines.push(`数据来源：${m.source}`);
    const text = lines.filter(Boolean).join('\n');
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast('已复制')).catch(() => fallbackCopy(text));
    } else fallbackCopy(text);
  }
  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); showToast('已复制'); } catch { showToast('复制失败，请手动选择'); }
    document.body.removeChild(ta);
  }
  function toggleFeedback(idx, type) {
    const m = chatCurrent.messages[idx];
    if (!m) return;
    m.feedback = m.feedback === type ? null : type;
    const box = document.getElementById('wdbChatMessages');
    box?.querySelectorAll(`.wdb-ans-act[data-idx="${idx}"]`).forEach(b => b.classList.remove('active'));
    if (m.feedback) box?.querySelector(`.wdb-ans-act[data-act="${m.feedback}"][data-idx="${idx}"]`)?.classList.add('active');
  }
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('wdbChatToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 1800);
  }
  function resolveDisambiguate(candIdx) {
    const c = DISAMBIG_CANDIDATES[candIdx];
    if (!c) return;
    // 用候选生成 INTENT-02 风格请假摘要（Mock）
    const ans = {
      conclusion: `${c.name}（${c.campus}，${c.subject}）本学期共有 3 条已审批请假记录，合计 2.5 天。`,
      card: { type: 'records', columns: LEAVE_RECORD_COLS, rows: [
        [c.name, '病假', '2026-03-23 08:30', '2026-03-24 17:30', '20 小时', '已通过'],
        [c.name, '事假', '2026-04-15 08:30', '2026-04-15 17:30', '8 小时', '已通过'],
        [c.name, '调休', '2026-05-08 08:30', '2026-05-08 12:00', '4 小时', '已通过'],
      ], title: '教师请假 · 数据明细' },
      detail: 'leave',
      timeRange: leaveDateRange(),
      caliber: '仅统计状态为审批完成的教师请假记录。',
      source: `企微 OA · 教师请假数据，更新于 ${DATA_UPDATE}`,

    };
    // 替换最后一条消歧消息（无论位置）
    for (let i = chatCurrent.messages.length - 1; i >= 0; i--) {
      if (chatCurrent.messages[i].state === 'disambiguate') {
        chatCurrent.messages.splice(i, 1, ans);
        break;
      }
    }
    renderMessages();
  }

  // ---- 发送 / 思考 / 停止 ----
  let chatThinking = false;
  let chatTimer = null;
  let chatAborted = false;
  function updateSendButton() {
    const btn = document.getElementById('wdbChatSend');
    const input = document.getElementById('wdbChatInput');
    if (!btn || !input) return;
    if (chatThinking) {
      btn.classList.add('is-stop');
      btn.disabled = false;
      btn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>`;
    } else {
      btn.classList.remove('is-stop');
      btn.disabled = !input.value.trim();
      btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`;
    }
  }
  function sendQuestion(q) {
    if (chatThinking) return; // 生成中不接新问题（点停止按钮才能中止）
    if (!q || !q.trim()) return;
    pushMessage({ role: 'user', text: q.trim() });
    const input = document.getElementById('wdbChatInput');
    if (input) input.value = '';
    autoResize();
    updateSendButton();
    // thinking
    chatThinking = true;
    chatAborted = false;
    updateSendButton();
    pushMessage({ role: 'bot', thinking: true });
    chatTimer = setTimeout(() => {
      chatThinking = false;
      if (chatAborted) {
        chatCurrent.messages.pop();
        chatCurrent.messages.push({ role: 'bot', stopped: true });
        renderMessages();
      } else {
        chatCurrent.messages.pop();
        const ans = answerQuestion(q);
        pushMessage(ans);
      }
      updateSendButton();
      document.getElementById('wdbChatInput')?.focus();
    }, 320);
  }
  function stopGenerate() {
    if (!chatThinking) return;
    chatAborted = true;
    if (chatTimer) { clearTimeout(chatTimer); chatTimer = null; }
    chatThinking = false;
    chatCurrent.messages.pop();
    chatCurrent.messages.push({ role: 'bot', stopped: true });
    renderMessages();
    updateSendButton();
  }
  function autoResize() {
    const ta = document.getElementById('wdbChatInput');
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = Math.max(38, Math.min(ta.scrollHeight, 120)) + 'px';
  }

  function openDetailFromChat(detail, slots) {
    slots = slots || {};
    if (detail === 'club') openListModal('club', lastClubResp);
    else if (detail === 'team') openListModal('team', lastTeamResp);
    else if (detail === 'studentEval') openStudentEvalModal(slots);
    else if (detail === 'classEval') openClassEvalModal(slots);
    else if (detail === 'leave') openTeacherLeaveModal(slots);
  }
  function newConversation() {
    if (chatCurrent.messages.length) { chatCurrent.createdAt = chatCurrent.createdAt || Date.now(); chatConversations.push(chatCurrent); }
    chatCurrent = { id: ++chatConvId, title: '', messages: [], createdAt: Date.now() };
    closeHistory();
    renderMessages();
    resetInputArea();
    document.getElementById('wdbChatInput')?.focus();
  }
  function renderHistoryList() {
    const el = document.getElementById('wdbChatHistoryList');
    if (!el) return;
    if (!chatConversations.length) { el.innerHTML = `<div class="wdb-chat-history-empty">暂无历史对话</div>`; return; }
    // 按时间倒序
    const sorted = chatConversations.slice().sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    el.innerHTML = sorted.map(c => {
      const title = c.title || '新对话';
      const last = c.messages.filter(m => m.role === 'bot' && m.conclusion).pop();
      const preview = last ? last.conclusion.slice(0, 40) : '';
      const time = fmtConvTime(c.createdAt);
      return `<div class="wdb-chat-history-item" data-conv="${c.id}">
        <div class="wdb-chat-history-title">${escapeHtml(title)}</div>
        ${preview ? `<div class="wdb-chat-history-preview">${escapeHtml(preview)}</div>` : ''}
        <div class="wdb-chat-history-time">${escapeHtml(time)}</div>
      </div>`;
    }).join('');
    el.querySelectorAll('.wdb-chat-history-item').forEach(it => it.addEventListener('click', () => loadConversation(Number(it.dataset.conv))));
  }
  function openHistory() { renderHistoryList(); document.getElementById('wdbChatHistoryView')?.classList.remove('hidden'); }
  function closeHistory() { document.getElementById('wdbChatHistoryView')?.classList.add('hidden'); }
  function toggleHistory() { const v = document.getElementById('wdbChatHistoryView'); if (v?.classList.contains('hidden')) openHistory(); else closeHistory(); }
  function loadConversation(id) {
    const idx = chatConversations.findIndex(c => c.id === id);
    if (idx < 0) return;
    const target = chatConversations.splice(idx, 1)[0];
    if (chatCurrent.messages.length) { chatCurrent.createdAt = chatCurrent.createdAt || Date.now(); chatConversations.push(chatCurrent); }
    chatCurrent = target;
    closeHistory();
    renderMessages();
    resetInputArea();
    document.getElementById('wdbChatInput')?.focus();
  }
  function openChat() {
    const panel = document.getElementById('wdbChatPanel');
    if (!panel) return;
    panel.classList.remove('hidden');
    renderMessages();
    document.getElementById('wdbChatInput')?.focus();
    updateSendButton();
  }
  function closeChat() { document.getElementById('wdbChatPanel')?.classList.add('hidden'); }
  function initChat() {
    document.getElementById('wdbChatFab')?.addEventListener('click', () => {
      const p = document.getElementById('wdbChatPanel');
      if (p?.classList.contains('hidden')) openChat(); else closeChat();
    });
    document.getElementById('wdbChatClose')?.addEventListener('click', closeChat);
    const input = document.getElementById('wdbChatInput');
    input?.addEventListener('input', () => { autoResize(); updateSendButton(); });
    input?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendQuestion(input.value); }
    });
    document.getElementById('wdbChatSend')?.addEventListener('click', () => {
      if (chatThinking) stopGenerate();
      else sendQuestion(input.value);
    });
    document.getElementById('wdbChatNew')?.addEventListener('click', newConversation);
    document.getElementById('wdbChatHistory')?.addEventListener('click', toggleHistory);
    document.getElementById('wdbChatHistoryBack')?.addEventListener('click', closeHistory);
  }

  // ============================================================
  // 查询 / 重绘
  // ============================================================

  // 缓存最近一次课程接口返回，供「查看全部」弹窗复用
  let lastClubResp = { rows: [], total: 0 };
  let lastTeamResp = { rows: [], total: 0 };

  function renderAll() {
    renderKpis();

    lastClubResp = MOCK_API.getSchoolCourseList(state.campusId, state.termId);
    lastTeamResp = MOCK_API.getSchoolTeamList(state.campusId, state.termId);
    renderCourseList('wdbClubList', lastClubResp, 'club');
    renderCourseList('wdbTeamList', lastTeamResp, 'team');
    setupAutoScroll('wdbClubList');
    setupAutoScroll('wdbTeamList');

    renderStudentEval();
    renderClassEval();
    renderTeacherLeave();
  }

  function resizeAll() {
    Object.values(charts).forEach(c => c && c.resize());
  }

  // ============================================================
  // 入口
  // ============================================================
  function initWecomDataBoard() {
    if (inited) {
      requestAnimationFrame(resizeAll);
      return;
    }
    inited = true;

    initFilters();

    document.querySelectorAll('[data-wdb-list]').forEach(btn => {
      btn.addEventListener('click', () => {
        const which = btn.dataset.wdbList;
        if (which === 'studentEval') {
          openStudentEvalModal();
          return;
        }
        if (which === 'classEval') {
          openClassEvalModal();
          return;
        }
        if (which === 'teacherLeave') {
          openTeacherLeaveModal();
          return;
        }
        openListModal(which, which === 'club' ? lastClubResp : lastTeamResp);
      });
    });
    initFieldToggles();
    window.addEventListener('resize', resizeAll);
    initClock();
    initFullscreen();
    initChat();

    renderAll();
  }

  // ---------- 实时时钟 ----------
  let clockTimer = null;
  function pad(n) { return String(n).padStart(2, '0'); }
  function tickClock() {
    const el = document.getElementById('wdbClock');
    if (!el) return;
    const d = new Date();
    const week = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][d.getDay()];
    el.textContent = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${week} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  }
  function initClock() {
    tickClock();
    if (clockTimer) clearInterval(clockTimer);
    clockTimer = setInterval(tickClock, 1000);
  }

  // ---------- 全屏 ----------
  function initFullscreen() {
    const btn = document.getElementById('wdbFullscreenBtn');
    const label = btn?.querySelector('.wdb-fs-label');
    if (!btn) return;
    const updateLabel = () => {
      const isFs = document.fullscreenElement === document.getElementById('data-wecom');
      if (label) label.textContent = isFs ? '退出全屏' : '全屏';
      btn.setAttribute('aria-pressed', String(isFs));
    };
    btn.addEventListener('click', () => {
      const target = document.getElementById('data-wecom');
      if (!document.fullscreenElement) {
        target?.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.();
      }
    });
    document.addEventListener('fullscreenchange', () => {
      updateLabel();
      // 全屏切换后图表自适应（学生评价/班级评价等条形图重排）
      requestAnimationFrame(() => { resizeAll(); setTimeout(resizeAll, 200); });
    });
    updateLabel();
  }

  window.initWecomDataBoard = initWecomDataBoard;
})();
