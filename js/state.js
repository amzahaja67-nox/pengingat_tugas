const SUBJECT_COLOR_PALETTE = [
  { value: '#2563eb', label: 'Biru' },
  { value: '#7c3aed', label: 'Ungu' },
  { value: '#0891b2', label: 'Sian' },
  { value: '#16a34a', label: 'Hijau' },
  { value: '#d97706', label: 'Amber' },
  { value: '#e11d48', label: 'Merah Muda' },
  { value: '#ea580c', label: 'Oranye' },
  { value: '#4f46e5', label: 'Indigo' }
];

const defaultSubjectRecords = [
  { id: 'sub-1', name: 'Sosiologi Perdesaan', code: 'KU108', lecturer: 'Dra. Siti Rahmawati, M.Si.', color: '#16a34a' },
  { id: 'sub-2', name: 'Penulisan Karya Ilmiah dan Publikasi', code: 'KU204', lecturer: 'Prof. Dr. Lestari Wibowo', color: '#7c3aed' },
  { id: 'sub-3', name: 'Analisis dan Perancangan Sistem Informasi', code: 'SI201', lecturer: 'Ir. Hendra Wijaya, M.Sc.', color: '#0891b2' },
  { id: 'sub-4', name: 'Struktur Data dan Algoritma', code: 'IF204', lecturer: 'Dr. Budi Santoso, M.Kom.', color: '#2563eb' },
  { id: 'sub-5', name: 'Sistem Operasi dan Infrastruktur TI', code: 'IF209', lecturer: 'Agus Pratama, S.Kom., M.Cs.', color: '#d97706' },
  { id: 'sub-6', name: 'Pemrograman Berorientasi Objek', code: 'IF206', lecturer: 'Rina Kusuma, M.T.', color: '#e11d48' },
  { id: 'sub-7', name: 'Sistem Pendukung Keputusan', code: 'SI302', lecturer: 'Dr. Fajar Nugroho, M.Kom.', color: '#4f46e5' }
];

const defaultSubjects = defaultSubjectRecords.map((item) => item.name);

const defaultSchedules = [
  {
    id: 'sch-mon-1',
    subjectId: 'sub-4',
    subject: 'Struktur Data dan Algoritma',
    code: 'IF204',
    sks: 3,
    lecturer: 'Dr. Budi Santoso, M.Kom.',
    dayOfWeek: 1,
    startTime: '08:00',
    endTime: '09:40',
    room: 'Ruang B-203 · Gd. FTI',
    type: 'Teori',
    status: 'active',
    recurring: true,
    specificDate: '',
    temporaryChange: null,
    note: ''
  },
  {
    id: 'sch-mon-2',
    subjectId: 'sub-6',
    subject: 'Pemrograman Berorientasi Objek',
    code: 'IF206',
    sks: 3,
    lecturer: 'Rina Kusuma, M.T.',
    dayOfWeek: 1,
    startTime: '13:00',
    endTime: '15:30',
    room: 'Lab Pemrograman 1 · Lt. 3',
    type: 'Praktikum',
    status: 'active',
    recurring: true,
    specificDate: '',
    temporaryChange: null,
    note: ''
  },
  {
    id: 'sch-tue-1',
    subjectId: 'sub-3',
    subject: 'Analisis dan Perancangan Sistem Informasi',
    code: 'SI201',
    sks: 3,
    lecturer: 'Ir. Hendra Wijaya, M.Sc.',
    dayOfWeek: 2,
    startTime: '09:00',
    endTime: '10:40',
    room: 'Ruang A-301 · Gd. Utama',
    type: 'Teori',
    status: 'active',
    recurring: true,
    specificDate: '',
    temporaryChange: null,
    note: ''
  },
  {
    id: 'sch-tue-2',
    subjectId: 'sub-1',
    subject: 'Sosiologi Perdesaan',
    code: 'KU108',
    sks: 2,
    lecturer: 'Dra. Siti Rahmawati, M.Si.',
    dayOfWeek: 2,
    startTime: '13:30',
    endTime: '15:10',
    room: 'Ruang C-104 · Gd. Sosial',
    type: 'Teori',
    status: 'active',
    recurring: true,
    specificDate: '',
    temporaryChange: null,
    note: ''
  },
  {
    id: 'sch-wed-1',
    subjectId: 'sub-5',
    subject: 'Sistem Operasi dan Infrastruktur TI',
    code: 'IF209',
    sks: 3,
    lecturer: 'Agus Pratama, S.Kom., M.Cs.',
    dayOfWeek: 3,
    startTime: '08:00',
    endTime: '10:30',
    room: 'Lab Jaringan & Cloud · Lt. 2',
    type: 'Praktikum',
    status: 'active',
    recurring: true,
    specificDate: '',
    temporaryChange: null,
    note: ''
  },
  {
    id: 'sch-wed-2',
    subjectId: 'sub-2',
    subject: 'Penulisan Karya Ilmiah dan Publikasi',
    code: 'KU204',
    sks: 2,
    lecturer: 'Prof. Dr. Lestari Wibowo',
    dayOfWeek: 3,
    startTime: '14:00',
    endTime: '15:40',
    room: 'Zoom Meeting · LMS Kampus',
    type: 'Online',
    status: 'online',
    recurring: true,
    specificDate: '',
    temporaryChange: null,
    note: 'Tautan pertemuan tersedia di portal LMS 10 menit sebelum mulai.'
  },
  {
    id: 'sch-thu-1',
    subjectId: 'sub-7',
    subject: 'Sistem Pendukung Keputusan',
    code: 'SI302',
    sks: 3,
    lecturer: 'Dr. Fajar Nugroho, M.Kom.',
    dayOfWeek: 4,
    startTime: '10:00',
    endTime: '12:30',
    room: 'Ruang B-305 · Gd. FTI',
    type: 'Teori',
    status: 'active',
    recurring: true,
    specificDate: '',
    temporaryChange: null,
    note: ''
  },
  {
    id: 'sch-thu-2',
    subjectId: 'sub-4',
    subject: 'Struktur Data dan Algoritma',
    code: 'IF204',
    sks: 3,
    lecturer: 'Dr. Budi Santoso, M.Kom.',
    dayOfWeek: 4,
    startTime: '15:00',
    endTime: '16:40',
    room: 'Lab Komputasi 2 · Lt. 3',
    type: 'Praktikum',
    status: 'rescheduled',
    recurring: true,
    specificDate: '',
    temporaryChange: null,
    note: 'Sesi praktikum pengganti dari jadwal sebelumnya.'
  },
  {
    id: 'sch-fri-1',
    subjectId: 'sub-6',
    subject: 'Pemrograman Berorientasi Objek',
    code: 'IF206',
    sks: 3,
    lecturer: 'Rina Kusuma, M.T.',
    dayOfWeek: 5,
    startTime: '08:30',
    endTime: '10:10',
    room: 'Ruang A-204 · Gd. Utama',
    type: 'Teori',
    status: 'active',
    recurring: true,
    specificDate: '',
    temporaryChange: null,
    note: ''
  },
  {
    id: 'sch-fri-2',
    subjectId: 'sub-3',
    subject: 'Analisis dan Perancangan Sistem Informasi',
    code: 'SI201',
    sks: 3,
    lecturer: 'Ir. Hendra Wijaya, M.Sc.',
    dayOfWeek: 5,
    startTime: '13:30',
    endTime: '15:10',
    room: 'Lab Rekayasa Perangkat Lunak',
    type: 'Praktikum',
    status: 'active',
    recurring: true,
    specificDate: '',
    temporaryChange: null,
    note: ''
  },
  {
    id: 'sch-sat-1',
    subjectId: 'sub-2',
    subject: 'Penulisan Karya Ilmiah dan Publikasi',
    code: 'KU204',
    sks: 2,
    lecturer: 'Prof. Dr. Lestari Wibowo',
    dayOfWeek: 6,
    startTime: '09:00',
    endTime: '10:40',
    room: 'Ruang Seminar · Lt. 2',
    type: 'Teori',
    status: 'active',
    recurring: true,
    specificDate: '',
    temporaryChange: null,
    note: ''
  }
];

const scheduleDayShortNames = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
const scheduleDayFullNames = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu'];

const defaultSemesterRecord = {
  id: 'sem-1',
  name: 'Semester 3',
  term: 'Ganjil',
  academicYear: '2026/2027',
  status: 'active',
  createdAt: '2026-09-01T00:00:00.000Z'
};

let semesters = [];
let activeSemesterId = defaultSemesterRecord.id;
let viewingSemesterId = defaultSemesterRecord.id;
let editingSemesterId = null;

let subjects = [];
let subjectByName = new Map();
let subjectById = new Map();
let schedules = [];

const priorityLabels = {
  low: 'Rendah',
  medium: 'Sedang',
  high: 'Tinggi',
  urgent: 'Mendesak'
};

const routeTitles = {
  home: 'Beranda',
  tasks: 'Tugas',
  archive: 'Arsip Tugas',
  priority: 'Prioritas Tugas',
  subjects: 'Mata Kuliah',
  schedule: 'Jadwal Perkuliahan',
  calendar: 'Kalender',
  progress: 'Progress',
  settings: 'Pengaturan'
};

const WHEEL_ITEM_HEIGHT = 44;
const SEARCH_DEBOUNCE_MS = 140;
const PTR_ACTIVATION_SLOP = 10;
const PTR_TRIGGER_DISTANCE = 64;
const PTR_MAX_PULL = 108;
const PTR_HOLD_DISTANCE = 56;
const PTR_MIN_DURATION_MS = 380;
const PTR_DONE_DISPLAY_MS = 460;

const appShell = document.getElementById('appShell');
const ptrIndicator = document.getElementById('ptrIndicator');
const ptrLabel = document.getElementById('ptrLabel');
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskInputError = document.getElementById('taskInputError');
const descriptionInput = document.getElementById('descriptionInput');
const subjectIdInput = document.getElementById('subjectIdInput');
const subjectInput = document.getElementById('subjectInput');
const subjectPickerDialog = document.getElementById('subjectPickerDialog');
const subjectPickerTrigger = document.getElementById('subjectPickerTrigger');
const subjectPickerValue = document.getElementById('subjectPickerValue');
const subjectPickerError = document.getElementById('subjectPickerError');
const subjectPickerOptions = document.getElementById('subjectPickerOptions');
const subjectPickerEmpty = document.getElementById('subjectPickerEmpty');
const subjectPickerSearch = document.getElementById('subjectSearch');
const clearSubjectSearchBtn = document.getElementById('clearSubjectSearch');

const taskSearchInput = document.getElementById('taskSearch');
const clearTaskSearchBtn = document.getElementById('clearTaskSearch');
const subjectFilterTrigger = document.getElementById('subjectFilterTrigger');
const subjectFilterLabel = document.getElementById('subjectFilterLabel');
const subjectFilterPopover = document.getElementById('subjectFilterPopover');
const subjectFilterDialog = document.getElementById('subjectFilterDialog');
const subjectFilterSheetOptions = document.getElementById('subjectFilterSheetOptions');

const deadlineInput = document.getElementById('deadlineInput');
const deadlinePickerField = deadlineInput.closest('.picker-field') || document.getElementById('deadlinePickerTrigger').parentElement;
const deadlinePickerTrigger = document.getElementById('deadlinePickerTrigger');
const deadlinePickerValue = document.getElementById('deadlinePickerValue');
const clearDeadlineBtn = document.getElementById('clearDeadlineBtn');
const datePickerDialog = document.getElementById('datePickerDialog');
const dpMonthLabel = document.getElementById('dpMonthLabel');
const dpCalendarGrid = document.getElementById('dpCalendarGrid');
const datePresetClear = document.getElementById('datePresetClear');

const deadlineTimeInput = document.getElementById('deadlineTimeInput');
const deadlineTimeField = document.getElementById('deadlineTimeTrigger').parentElement;
const deadlineTimeTrigger = document.getElementById('deadlineTimeTrigger');
const deadlineTimeValue = document.getElementById('deadlineTimeValue');
const clearDeadlineTimeBtn = document.getElementById('clearDeadlineTimeBtn');
const timePickerDialog = document.getElementById('timePickerDialog');
const hourWheel = document.getElementById('hourWheel');
const minuteWheel = document.getElementById('minuteWheel');
const timePreviewHour = document.getElementById('timePreviewHour');
const timePreviewMinute = document.getElementById('timePreviewMinute');

const taskStatusRow = document.getElementById('taskStatusRow');
const taskCompletedToggle = document.getElementById('taskCompletedToggle');
const taskStatusHint = document.getElementById('taskStatusHint');

const taskDialog = document.getElementById('taskDialog');
const deleteDialog = document.getElementById('deleteDialog');
const moreMenuDialog = document.getElementById('moreMenuDialog');
const moreMenuTrigger = document.getElementById('moreMenuTrigger');
const subjectFormDialog = document.getElementById('subjectFormDialog');
const subjectForm = document.getElementById('subjectForm');
const subjectNameInput = document.getElementById('subjectNameInput');
const subjectNameError = document.getElementById('subjectNameError');
const subjectCodeInput = document.getElementById('subjectCodeInput');
const subjectLecturerInput = document.getElementById('subjectLecturerInput');
const subjectColorInput = document.getElementById('subjectColorInput');
const subjectColorSwatches = document.getElementById('subjectColorSwatches');
const subjectPreviewBar = document.getElementById('subjectPreviewBar');
const subjectPreviewCode = document.getElementById('subjectPreviewCode');
const subjectPreviewName = document.getElementById('subjectPreviewName');
const deleteSubjectDialog = document.getElementById('deleteSubjectDialog');
const deleteSubjectHandling = document.getElementById('deleteSubjectHandling');
const reassignModeOption = document.getElementById('reassignModeOption');
const reassignSubjectList = document.getElementById('reassignSubjectList');
const settingsSubjectList = document.getElementById('settingsSubjectList');
const settingsSubjectCount = document.getElementById('settingsSubjectCount');
const settingsSubjectSearch = document.getElementById('settingsSubjectSearch');
const clearSettingsSubjectSearch = document.getElementById('clearSettingsSubjectSearch');
const settingsScheduleList = document.getElementById('settingsScheduleList');
const settingsScheduleCount = document.getElementById('settingsScheduleCount');
const settingsScheduleDayFilters = document.getElementById('settingsScheduleDayFilters');
const scheduleFormDialog = document.getElementById('scheduleFormDialog');
const scheduleForm = document.getElementById('scheduleForm');
const scheduleDuplicateHint = document.getElementById('scheduleDuplicateHint');
const scheduleSubjectIdInput = document.getElementById('scheduleSubjectIdInput');
const scheduleSubjectTrigger = document.getElementById('scheduleSubjectTrigger');
const scheduleSubjectValue = document.getElementById('scheduleSubjectValue');
const scheduleSubjectError = document.getElementById('scheduleSubjectError');
const scheduleRecurringToggle = document.getElementById('scheduleRecurringToggle');
const scheduleRecurringHint = document.getElementById('scheduleRecurringHint');
const scheduleDayFieldset = document.getElementById('scheduleDayFieldset');
const scheduleSpecificDateField = document.getElementById('scheduleSpecificDateField');
const scheduleSpecificDateInput = document.getElementById('scheduleSpecificDateInput');
const scheduleSpecificDateTrigger = document.getElementById('scheduleSpecificDateTrigger');
const scheduleSpecificDateValue = document.getElementById('scheduleSpecificDateValue');
const scheduleStartTimeInput = document.getElementById('scheduleStartTimeInput');
const scheduleStartTimeTrigger = document.getElementById('scheduleStartTimeTrigger');
const scheduleStartTimeValue = document.getElementById('scheduleStartTimeValue');
const scheduleEndTimeInput = document.getElementById('scheduleEndTimeInput');
const scheduleEndTimeTrigger = document.getElementById('scheduleEndTimeTrigger');
const scheduleEndTimeValue = document.getElementById('scheduleEndTimeValue');
const scheduleTimeError = document.getElementById('scheduleTimeError');
const scheduleConflictAlert = document.getElementById('scheduleConflictAlert');
const scheduleConflictMessage = document.getElementById('scheduleConflictMessage');
const scheduleRoomInput = document.getElementById('scheduleRoomInput');
const scheduleNoteInput = document.getElementById('scheduleNoteInput');
const scheduleTempSection = document.getElementById('scheduleTempSection');
const scheduleTempToggle = document.getElementById('scheduleTempToggle');
const scheduleTempFields = document.getElementById('scheduleTempFields');
const scheduleTempOrigDateInput = document.getElementById('scheduleTempOrigDateInput');
const scheduleTempOrigDateTrigger = document.getElementById('scheduleTempOrigDateTrigger');
const scheduleTempOrigDateValue = document.getElementById('scheduleTempOrigDateValue');
const scheduleTempTargetDateInput = document.getElementById('scheduleTempTargetDateInput');
const scheduleTempTargetDateTrigger = document.getElementById('scheduleTempTargetDateTrigger');
const scheduleTempTargetDateValue = document.getElementById('scheduleTempTargetDateValue');
const scheduleTempStartInput = document.getElementById('scheduleTempStartInput');
const scheduleTempStartTrigger = document.getElementById('scheduleTempStartTrigger');
const scheduleTempStartValue = document.getElementById('scheduleTempStartValue');
const scheduleTempEndInput = document.getElementById('scheduleTempEndInput');
const scheduleTempEndTrigger = document.getElementById('scheduleTempEndTrigger');
const scheduleTempEndValue = document.getElementById('scheduleTempEndValue');
const scheduleTempTimeError = document.getElementById('scheduleTempTimeError');
const scheduleTempRoomInput = document.getElementById('scheduleTempRoomInput');
const scheduleTempNoteInput = document.getElementById('scheduleTempNoteInput');
const deleteScheduleDialog = document.getElementById('deleteScheduleDialog');
const semesterFormDialog = document.getElementById('semesterFormDialog');
const semesterForm = document.getElementById('semesterForm');
const semesterNameInput = document.getElementById('semesterNameInput');
const semesterNameError = document.getElementById('semesterNameError');
const semesterYearInput = document.getElementById('semesterYearInput');
const semesterYearError = document.getElementById('semesterYearError');
const semesterSetActiveToggle = document.getElementById('semesterSetActiveToggle');
const semesterArchivePrevRow = document.getElementById('semesterArchivePrevRow');
const semesterArchivePrevToggle = document.getElementById('semesterArchivePrevToggle');
const settingsSemesterCount = document.getElementById('settingsSemesterCount');
const activeSemesterSummary = document.getElementById('activeSemesterSummary');
const settingsSemesterList = document.getElementById('settingsSemesterList');
const settingsSemesterScopeBar = document.getElementById('settingsSemesterScopeBar');
const semesterScopeCaption = document.getElementById('semesterScopeCaption');
const semesterScopeChips = document.getElementById('semesterScopeChips');
const resetSemesterScopeBtn = document.getElementById('resetSemesterScopeBtn');
const taskContextMenu = document.getElementById('taskContextMenu');
const toastRegion = document.getElementById('toastRegion');
const scheduleReminderRegion = document.getElementById('scheduleReminderRegion');
const scheduleReminderToggle = document.getElementById('scheduleReminderToggle');
const reminderSettingsBody = document.getElementById('reminderSettingsBody');
const reminderLeadOptions = document.getElementById('reminderLeadOptions');
const reminderNextText = document.getElementById('reminderNextText');
const reminderPermissionTitle = document.getElementById('reminderPermissionTitle');
const reminderPermissionDesc = document.getElementById('reminderPermissionDesc');
const requestBrowserNotifBtn = document.getElementById('requestBrowserNotifBtn');
const calendarGrid = document.getElementById('calendarGrid');
const scheduleNextCard = document.getElementById('scheduleNextCard');
const scheduleRangeLabel = document.getElementById('scheduleRangeLabel');
const scheduleWeekBadge = document.getElementById('scheduleWeekBadge');
const scheduleRangeSubtitle = document.getElementById('scheduleRangeSubtitle');
const scheduleTodayBtn = document.getElementById('scheduleTodayBtn');
const scheduleDayStrip = document.getElementById('scheduleDayStrip');
const scheduleDailySection = document.getElementById('scheduleDailySection');
const scheduleWeeklySection = document.getElementById('scheduleWeeklySection');
const scheduleDayHeading = document.getElementById('scheduleDayHeading');
const scheduleDayCount = document.getElementById('scheduleDayCount');
const scheduleDailyList = document.getElementById('scheduleDailyList');
const scheduleWeeklyHeading = document.getElementById('scheduleWeeklyHeading');
const scheduleWeeklyCount = document.getElementById('scheduleWeeklyCount');
const scheduleWeeklyGrid = document.getElementById('scheduleWeeklyGrid');
const scheduleViewTabs = Array.from(document.querySelectorAll('[data-schedule-view]'));
const allDialogs = [
  taskDialog,
  subjectPickerDialog,
  subjectFilterDialog,
  datePickerDialog,
  timePickerDialog,
  deleteDialog,
  moreMenuDialog,
  subjectFormDialog,
  deleteSubjectDialog,
  scheduleFormDialog,
  deleteScheduleDialog,
  semesterFormDialog
];
const datePresetChips = Array.from(datePickerDialog.querySelectorAll('[data-date-preset]'));
const timePresetChips = Array.from(timePickerDialog.querySelectorAll('[data-time-preset]'));
const taskContainers = [
  document.getElementById('homeTodayTasks'),
  document.getElementById('taskListContainer'),
  document.getElementById('archiveTaskList'),
  document.getElementById('priorityTaskList'),
  document.getElementById('calendarTasks')
].filter(Boolean);

let tasks = [];
let tasksVersion = 0;
let subjectsVersion = 0;
let cachedTaskIndex = null;
let cachedTaskIndexVersion = -1;
let cachedTaskIndexDate = '';
let cachedTaskIndexSemester = '';

const dirtyPages = new Set(['home', 'tasks', 'archive', 'priority', 'subjects', 'schedule', 'calendar', 'progress', 'settings']);
let currentRoute = 'home';
let currentSubpage = null;
let activeFilter = 'all';
let archiveFilter = 'all';
let archiveSearchQuery = '';
let archiveSearchDebounceTimeout = null;
let priorityPageFilter = 'all';
let subjectsPageQuery = '';
let subjectsSearchDebounceTimeout = null;
let searchQuery = '';
let settingsSubjectQuery = '';
let selectedSubject = '';
let scheduleViewMode = 'daily';
let selectedScheduleDate = localDateString();
let editingTaskId = null;
let pendingDeleteId = null;
let editingSubjectIndex = null;
let pendingDeleteSubjectIndex = null;
let pendingDeleteSubjectRow = null;
let selectedReassignSubject = '';
let editingScheduleId = null;
let pendingDeleteScheduleId = null;
let pendingDeleteScheduleRow = null;
let settingsScheduleDayFilter = 'all';
let subjectPickerTarget = null;
let datePickerTarget = null;
let timePickerTarget = null;

const VALID_REMINDER_LEADS = [15, 30, 60];
let reminderPrefs = { enabled: true, leadMinutes: 15 };
let sentScheduleReminders = {};
let scheduleReminderTimer = 0;
let scheduleReminderInterval = 0;
let scheduleReminderInitialized = false;
let completionAnimationTaskId = null;
let hasStaggeredTaskList = false;
let selectedCalendarDate = localDateString();
let calendarMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
let dpMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
let pendingHour = '23';
let pendingMinute = '59';
let toastTimeout;
let searchDebounceTimeout;
let themeTransitionTimeout;
let touchStart = null;
let activePopover = null;
let activePopoverTrigger = null;

let hourWheelItems = [];
let minuteWheelItems = [];
let lastSelectedHourBtn = null;
let lastSelectedMinuteBtn = null;
let isSyncingTimeWheels = false;
let dpRenderedMonthKey = '';
let dpRenderedTasksVersion = -1;
let dpRenderedSemesterId = '';
let dpDayButtonsByDate = new Map();
let dpSelectedDateBtn = null;
let dpTodayDateBtn = null;
let calRenderedMonthKey = '';
let calRenderedTasksVersion = -1;
let calRenderedSemesterId = '';
let calDayButtonsByDate = new Map();
let calSelectedDateBtn = null;
let calTodayDateBtn = null;
let subjectPickerRenderedKey = '';
let subjectPickerSelectedBtn = null;
let reminderRescheduleQueued = false;

const ptrState = {
  tracking: false,
  isPulling: false,
  isRefreshing: false,
  isReady: false,
  source: null,
  startX: 0,
  startY: 0,
  pullDistance: 0,
  rafId: 0,
  settleTimer: 0,
  lastTouchTime: 0
};

const iconSvgCache = new Map();
const dateAriaLabelCache = new Map();
const countAnimations = new WeakMap();
const countValues = new WeakMap();
const dialogCloseTimers = new WeakMap();
const dialogOpenFrames = new WeakMap();
const dialogAfterCloseCallbacks = new WeakMap();
const popoverCloseTimers = new WeakMap();
const wheelScrollTimers = new WeakMap();
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const mobileViewportQuery = window.matchMedia('(max-width: 680px)');

const shortDateFormatter = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' });
const shortMonthFormatter = new Intl.DateTimeFormat('id-ID', { month: 'short' });
const pickerDateFormatter = new Intl.DateTimeFormat('id-ID', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  year: 'numeric'
});
const fullDateFormatter = new Intl.DateTimeFormat('id-ID', { dateStyle: 'full' });
const todayLabelFormatter = new Intl.DateTimeFormat('id-ID', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric'
});
const monthYearFormatter = new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' });
const selectedAgendaFormatter = new Intl.DateTimeFormat('id-ID', {
  weekday: 'long',
  day: 'numeric',
  month: 'long'
});
