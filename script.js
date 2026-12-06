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
  document.getElementById('calendarTasks')
];

let tasks = [];
let tasksVersion = 0;
let subjectsVersion = 0;
let cachedTaskIndex = null;
let cachedTaskIndexVersion = -1;
let cachedTaskIndexDate = '';
let cachedTaskIndexSemester = '';

const dirtyPages = new Set(['home', 'tasks', 'schedule', 'calendar', 'progress', 'settings']);
let currentRoute = 'home';
let activeFilter = 'all';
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

function prefersReducedMotion() {
  return reducedMotionQuery.matches;
}

function isMobileViewport() {
  return mobileViewportQuery.matches;
}

function localDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function addDays(date, days) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

function parseLocalDate(value) {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}

/* Cached Lucide SVG Icon Builder (avoids repeated full-DOM scans) */
function createIcon(name, className) {
  let template = iconSvgCache.get(name);
  if (!template && window.lucide) {
    const pascalName = name.replace(/(^|-)([a-z0-9])/g, (_, __, ch) => ch.toUpperCase());
    if (typeof lucide.createElement === 'function' && lucide.icons && lucide.icons[pascalName]) {
      template = lucide.createElement(lucide.icons[pascalName]);
      iconSvgCache.set(name, template);
    } else {
      const probe = document.createElement('span');
      const placeholder = document.createElement('i');
      placeholder.setAttribute('data-lucide', name);
      probe.appendChild(placeholder);
      lucide.createIcons({ root: probe });
      const svg = probe.querySelector('svg');
      if (svg) {
        template = svg;
        iconSvgCache.set(name, template);
      }
    }
  }

  if (template) {
    const clone = template.cloneNode(true);
    if (className) clone.classList.add(...className.split(/\s+/).filter(Boolean));
    return clone;
  }

  const fallback = document.createElement('i');
  fallback.setAttribute('data-lucide', name);
  if (className) fallback.className = className;
  return fallback;
}

function makeButton(className, label, iconName, action, taskId) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.setAttribute('aria-label', label);
  if (action) button.dataset.taskAction = action;
  if (taskId !== undefined) button.dataset.taskId = String(taskId);
  if (iconName) button.appendChild(createIcon(iconName));
  return button;
}

/* Memoized Task Index for O(1) Page Lookups */
function resolveTaskSubject(task) {
  if (!task) return null;
  if (task.subjectId && subjectById.has(task.subjectId)) {
    return subjectById.get(task.subjectId);
  }
  if (task.subject) {
    const semId = task.semesterId || activeSemesterId;
    const scopedMatch = getSubjectByName(task.subject, semId);
    if (scopedMatch) return scopedMatch;
    const lower = String(task.subject).trim().toLocaleLowerCase('id-ID');
    for (let i = 0; i < subjects.length; i += 1) {
      if ((subjects[i].semesterId || activeSemesterId) === semId && subjects[i].name.toLocaleLowerCase('id-ID') === lower) {
        return subjects[i];
      }
    }
    for (let i = 0; i < subjects.length; i += 1) {
      if (subjects[i].name.toLocaleLowerCase('id-ID') === lower) return subjects[i];
    }
  }
  return null;
}

function getTaskSubjectId(task) {
  return resolveTaskSubject(task)?.id || (task?.subjectId || '');
}

function getTaskSubjectName(task) {
  return resolveTaskSubject(task)?.name || (task?.subject || '');
}

function getSemesterById(id) {
  return semesters.find((item) => item.id === id) || null;
}

function getActiveSemester() {
  return getSemesterById(activeSemesterId) || semesters[0] || defaultSemesterRecord;
}

function getEffectiveViewingSemesterId() {
  return getSemesterById(viewingSemesterId)?.id || activeSemesterId;
}

function getSubjectsForSemester(semesterId = activeSemesterId) {
  return subjects.filter((item) => (item.semesterId || activeSemesterId) === semesterId);
}

function getTasksForSemester(semesterId = activeSemesterId) {
  return tasks.filter((item) => (item.semesterId || activeSemesterId) === semesterId);
}

function getSchedulesForSemester(semesterId = activeSemesterId) {
  return schedules.filter((item) => (item.semesterId || activeSemesterId) === semesterId);
}

function formatSemesterLabel(sem) {
  if (!sem) return 'Semester Aktif';
  return [sem.name, sem.term, sem.academicYear].filter(Boolean).join(' · ');
}

function loadSemestersFromStorage({ persistDefaultIfMissing = false } = {}) {
  const raw = localStorage.getItem('azkaSemestersVanilla');
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      const list = Array.isArray(parsed?.items) ? parsed.items : Array.isArray(parsed) ? parsed : [];
      const normalized = [];
      for (let i = 0; i < list.length; i += 1) {
        const item = list[i];
        if (!item || typeof item !== 'object') continue;
        const name = typeof item.name === 'string' && item.name.trim() ? item.name.trim() : `Semester ${i + 1}`;
        const academicYear = typeof item.academicYear === 'string' && item.academicYear.trim() ? item.academicYear.trim() : '2026/2027';
        const term = ['Ganjil', 'Genap', 'Pendek'].includes(item.term) ? item.term : 'Ganjil';
        const status = ['active', 'archived', 'inactive'].includes(item.status) ? item.status : 'inactive';
        normalized.push({
          id: typeof item.id === 'string' && item.id.trim() ? item.id.trim() : `sem-${Date.now()}-${i}`,
          name,
          term,
          academicYear,
          status,
          createdAt: item.createdAt || new Date().toISOString()
        });
      }
      if (normalized.length) {
        semesters = normalized;
        const savedActiveId = typeof parsed?.activeSemesterId === 'string' ? parsed.activeSemesterId : '';
        activeSemesterId = semesters.some((s) => s.id === savedActiveId)
          ? savedActiveId
          : (semesters.find((s) => s.status === 'active')?.id || semesters[0].id);
        if (!semesters.some((s) => s.id === viewingSemesterId)) {
          viewingSemesterId = activeSemesterId;
        }
        return;
      }
    } catch {
      // Fallback to default semester below
    }
  }

  semesters = [{ ...defaultSemesterRecord }];
  activeSemesterId = defaultSemesterRecord.id;
  viewingSemesterId = defaultSemesterRecord.id;
  if (persistDefaultIfMissing) saveSemesters();
}

function saveSemesters() {
  localStorage.setItem('azkaSemestersVanilla', JSON.stringify({
    activeSemesterId,
    items: semesters
  }));
}

function getTaskIndex(semesterId = activeSemesterId) {
  const todayStr = localDateString();
  const useCache = semesterId === activeSemesterId;
  if (useCache && cachedTaskIndex && cachedTaskIndexVersion === tasksVersion && cachedTaskIndexDate === todayStr && cachedTaskIndexSemester === semesterId) {
    return cachedTaskIndex;
  }

  const scopedTasks = getTasksForSemester(semesterId);
  const byDate = new Map();
  const bySubject = new Map();
  const bySubjectId = new Map();
  const pendingWithDeadline = [];
  let completedCount = 0;
  let unassignedCount = 0;
  let unassignedCompletedCount = 0;

  for (let i = 0; i < scopedTasks.length; i += 1) {
    const task = scopedTasks[i];
    if (task.completed) completedCount += 1;

    if (task.deadline) {
      let dateBucket = byDate.get(task.deadline);
      if (!dateBucket) {
        dateBucket = [];
        byDate.set(task.deadline, dateBucket);
      }
      dateBucket.push(task);

      if (!task.completed) pendingWithDeadline.push(task);
    }

    const subjectRec = resolveTaskSubject(task);
    if (subjectRec) {
      let idStats = bySubjectId.get(subjectRec.id);
      if (!idStats) {
        idStats = { total: 0, completed: 0 };
        bySubjectId.set(subjectRec.id, idStats);
      }
      idStats.total += 1;
      if (task.completed) idStats.completed += 1;

      let nameStats = bySubject.get(subjectRec.name);
      if (!nameStats) {
        nameStats = { total: 0, completed: 0 };
        bySubject.set(subjectRec.name, nameStats);
      }
      nameStats.total += 1;
      if (task.completed) nameStats.completed += 1;
    } else if (task.subject) {
      let nameStats = bySubject.get(task.subject);
      if (!nameStats) {
        nameStats = { total: 0, completed: 0 };
        bySubject.set(task.subject, nameStats);
      }
      nameStats.total += 1;
      if (task.completed) nameStats.completed += 1;
      unassignedCount += 1;
      if (task.completed) unassignedCompletedCount += 1;
    } else {
      unassignedCount += 1;
      if (task.completed) unassignedCompletedCount += 1;
    }
  }

  const sortedPendingWithDeadline = sortByDeadline(pendingWithDeadline);
  const result = {
    todayStr,
    semesterId,
    totalCount: scopedTasks.length,
    byDate,
    bySubject,
    bySubjectId,
    completedCount,
    pendingCount: scopedTasks.length - completedCount,
    unassignedCount,
    unassignedCompletedCount,
    sortedPendingWithDeadline
  };
  if (useCache) {
    cachedTaskIndex = result;
    cachedTaskIndexVersion = tasksVersion;
    cachedTaskIndexDate = todayStr;
    cachedTaskIndexSemester = semesterId;
  }
  return result;
}

function saveTasks() {
  tasksVersion += 1;
  localStorage.setItem('azkaTasksVanilla', JSON.stringify(tasks));
}

function normalizeHexColor(color, fallbackIndex = 0) {
  if (typeof color === 'string' && /^#[0-9a-f]{6}$/i.test(color.trim())) {
    return color.trim().toLowerCase();
  }
  return SUBJECT_COLOR_PALETTE[fallbackIndex % SUBJECT_COLOR_PALETTE.length].value;
}

function normalizeSubjectRecord(raw, index = 0) {
  if (typeof raw === 'string') {
    const name = raw.trim();
    if (!name) return null;
    const preset = defaultSubjectRecords.find((item) => item.name.toLocaleLowerCase('id-ID') === name.toLocaleLowerCase('id-ID'));
    return {
      id: preset ? preset.id : `sub-${index + 1}-${name.slice(0, 8).replace(/\W+/g, '').toLowerCase() || 'mk'}`,
      semesterId: activeSemesterId,
      name,
      code: preset ? preset.code : '',
      lecturer: preset ? preset.lecturer : '',
      color: preset ? preset.color : normalizeHexColor('', index)
    };
  }
  if (raw && typeof raw === 'object') {
    const name = typeof raw.name === 'string' ? raw.name.trim() : '';
    if (!name) return null;
    const preset = defaultSubjectRecords.find((item) => item.name.toLocaleLowerCase('id-ID') === name.toLocaleLowerCase('id-ID'));
    const rawSemId = typeof raw.semesterId === 'string' && raw.semesterId.trim() ? raw.semesterId.trim() : activeSemesterId;
    return {
      id: typeof raw.id === 'string' && raw.id.trim() ? raw.id.trim() : (preset ? preset.id : `sub-${Date.now()}-${index}`),
      semesterId: rawSemId,
      name,
      code: typeof raw.code === 'string' ? raw.code.trim().toUpperCase().slice(0, 20) : (preset ? preset.code : ''),
      lecturer: typeof raw.lecturer === 'string' ? raw.lecturer.trim().slice(0, 120) : (preset ? preset.lecturer : ''),
      color: normalizeHexColor(raw.color || (preset ? preset.color : ''), index)
    };
  }
  return null;
}

function rebuildSubjectMap() {
  subjectByName = new Map();
  subjectById = new Map();
  for (let i = 0; i < subjects.length; i += 1) {
    subjectById.set(subjects[i].id, subjects[i]);
    if (!subjectByName.has(subjects[i].name) || subjects[i].semesterId === activeSemesterId) {
      subjectByName.set(subjects[i].name, subjects[i]);
    }
  }
}

function getSubjectByName(name, semesterId = activeSemesterId) {
  if (!name) return null;
  if (semesterId) {
    const scoped = subjects.find((s) => s.semesterId === semesterId && s.name === name);
    if (scoped) return scoped;
  }
  return subjectByName.get(name) || null;
}

function getSubjectById(id) {
  return id ? subjectById.get(id) || null : null;
}

function resolveScheduleSubject(schedule) {
  if (!schedule) return null;
  if (schedule.subjectId && subjectById.has(schedule.subjectId)) {
    return subjectById.get(schedule.subjectId);
  }
  if (schedule.subject) {
    const semId = schedule.semesterId || activeSemesterId;
    const scopedMatch = getSubjectByName(schedule.subject, semId);
    if (scopedMatch) return scopedMatch;
  }
  return null;
}

function getScheduleDisplayName(schedule) {
  return resolveScheduleSubject(schedule)?.name || schedule.subject || 'Mata kuliah';
}

function getSubjectColor(name) {
  return getSubjectByName(name)?.color || '';
}

function pickNextSubjectColor() {
  const used = new Set(subjects.map((item) => item.color));
  const unused = SUBJECT_COLOR_PALETTE.find((swatch) => !used.has(swatch.value));
  return unused ? unused.value : SUBJECT_COLOR_PALETTE[subjects.length % SUBJECT_COLOR_PALETTE.length].value;
}

function queueReminderReschedule() {
  if (!scheduleReminderInitialized || reminderRescheduleQueued) return;
  reminderRescheduleQueued = true;
  queueMicrotask(() => {
    reminderRescheduleQueued = false;
    rescheduleClassReminders();
  });
}

function saveSubjects() {
  rebuildSubjectMap();
  subjectsVersion += 1;
  localStorage.setItem('azkaSubjectsVanilla', JSON.stringify(subjects));
  queueReminderReschedule();
}

function saveSchedules() {
  localStorage.setItem('azkaSchedulesVanilla', JSON.stringify(schedules));
  queueReminderReschedule();
}

function loadSubjectsFromStorage({ persistDefaultIfMissing = false } = {}) {
  const savedSubjects = localStorage.getItem('azkaSubjectsVanilla');
  if (savedSubjects !== null) {
    let migrated = false;
    try {
      const parsed = JSON.parse(savedSubjects);
      if (Array.isArray(parsed)) {
        const normalized = [];
        const seen = new Set();
        for (let i = 0; i < parsed.length; i += 1) {
          if (typeof parsed[i] === 'string' || (parsed[i] && typeof parsed[i] === 'object' && !parsed[i].semesterId)) {
            migrated = true;
          }
          const record = normalizeSubjectRecord(parsed[i], i);
          if (!record) continue;
          const key = `${record.semesterId}|${record.name.toLocaleLowerCase('id-ID')}`;
          if (seen.has(key)) continue;
          seen.add(key);
          normalized.push(record);
        }
        subjects = normalized;
      } else {
        subjects = defaultSubjectRecords.map((item) => ({ ...item, semesterId: activeSemesterId }));
        migrated = true;
      }
    } catch {
      subjects = defaultSubjectRecords.map((item) => ({ ...item, semesterId: activeSemesterId }));
      migrated = true;
    }
    if (migrated) {
      saveSubjects();
    } else {
      rebuildSubjectMap();
      subjectsVersion += 1;
    }
  } else {
    subjects = defaultSubjectRecords.map((item) => ({ ...item, semesterId: activeSemesterId }));
    if (persistDefaultIfMissing) saveSubjects();
    else {
      rebuildSubjectMap();
      subjectsVersion += 1;
    }
  }
}

function normalizeTaskRecord(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const linked = resolveTaskSubject(raw);
  const nextSubjectId = linked ? linked.id : (typeof raw.subjectId === 'string' ? raw.subjectId.trim() : '');
  const nextSubjectName = linked ? linked.name : (typeof raw.subject === 'string' ? raw.subject.trim() : '');
  const nextSemesterId = typeof raw.semesterId === 'string' && raw.semesterId.trim()
    ? raw.semesterId.trim()
    : (linked?.semesterId || activeSemesterId);
  const migrated =
    nextSubjectId !== (raw.subjectId || '') ||
    nextSemesterId !== (raw.semesterId || '') ||
    (linked && nextSubjectName !== (raw.subject || ''));

  return {
    record: {
      ...raw,
      semesterId: nextSemesterId,
      subjectId: nextSubjectId,
      subject: nextSubjectName
    },
    migrated
  };
}

function loadTasksFromStorage() {
  const savedTasks = localStorage.getItem('azkaTasksVanilla');
  let migratedAny = false;
  if (savedTasks) {
    try {
      const parsedTasks = JSON.parse(savedTasks);
      if (Array.isArray(parsedTasks)) {
        const normalized = [];
        for (let i = 0; i < parsedTasks.length; i += 1) {
          const item = parsedTasks[i];
          if (!item || typeof item !== 'object' || [101, 102, 103].includes(item.id)) continue;
          const result = normalizeTaskRecord(item);
          if (!result) continue;
          if (result.migrated) migratedAny = true;
          normalized.push(result.record);
        }
        tasks = normalized;
      } else {
        tasks = [];
      }
    } catch {
      tasks = [];
    }
  } else {
    tasks = [];
  }
  if (migratedAny) {
    localStorage.setItem('azkaTasksVanilla', JSON.stringify(tasks));
  }
  tasksVersion += 1;
  cachedTaskIndex = null;
  cachedTaskIndexVersion = -1;
  cachedTaskIndexDate = '';
}

function normalizeScheduleRecord(raw, index = 0) {
  if (!raw || typeof raw !== 'object') return null;
  const linked = (raw.subjectId && subjectById.get(raw.subjectId)) || (raw.subject && subjectByName.get(raw.subject)) || null;
  const subjectName = linked ? linked.name : (typeof raw.subject === 'string' ? raw.subject.trim() : '');
  if (!subjectName && !raw.subjectId) return null;

  const recurring = raw.recurring !== false;
  const specificDate = typeof raw.specificDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.specificDate)
    ? raw.specificDate
    : '';
  let dayOfWeek = Number(raw.dayOfWeek);
  if (!Number.isInteger(dayOfWeek) || dayOfWeek < 1 || dayOfWeek > 7) {
    dayOfWeek = specificDate ? getIsoDayOfWeek(parseLocalDate(specificDate)) : 1;
  }

  let temporaryChange = null;
  if (raw.temporaryChange && typeof raw.temporaryChange === 'object') {
    const tc = raw.temporaryChange;
    const origDate = typeof tc.originalDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(tc.originalDate) ? tc.originalDate : '';
    const targetDate = typeof tc.targetDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(tc.targetDate) ? tc.targetDate : origDate;
    if (origDate && targetDate) {
      temporaryChange = {
        originalDate: origDate,
        targetDate,
        startTime: typeof tc.startTime === 'string' && /^\d{2}:\d{2}$/.test(tc.startTime) ? tc.startTime : (raw.startTime || '08:00'),
        endTime: typeof tc.endTime === 'string' && /^\d{2}:\d{2}$/.test(tc.endTime) ? tc.endTime : (raw.endTime || '09:40'),
        room: typeof tc.room === 'string' ? tc.room.trim() : '',
        status: ['rescheduled', 'online', 'cancelled'].includes(tc.status) ? tc.status : 'rescheduled',
        note: typeof tc.note === 'string' ? tc.note.trim() : ''
      };
    }
  }

  return {
    id: typeof raw.id === 'string' && raw.id.trim() ? raw.id.trim() : `sch-${Date.now()}-${index}`,
    semesterId: typeof raw.semesterId === 'string' && raw.semesterId.trim()
      ? raw.semesterId.trim()
      : (linked?.semesterId || activeSemesterId),
    subjectId: linked ? linked.id : (typeof raw.subjectId === 'string' ? raw.subjectId.trim() : ''),
    subject: subjectName,
    code: typeof raw.code === 'string' ? raw.code.trim() : (linked?.code || ''),
    sks: Number.isFinite(Number(raw.sks)) && Number(raw.sks) > 0 ? Number(raw.sks) : 0,
    lecturer: typeof raw.lecturer === 'string' ? raw.lecturer.trim() : (linked?.lecturer || ''),
    dayOfWeek,
    startTime: typeof raw.startTime === 'string' && /^\d{2}:\d{2}$/.test(raw.startTime) ? raw.startTime : '08:00',
    endTime: typeof raw.endTime === 'string' && /^\d{2}:\d{2}$/.test(raw.endTime) ? raw.endTime : '09:40',
    room: typeof raw.room === 'string' ? raw.room.trim() : '',
    type: ['Teori', 'Praktikum', 'Online'].includes(raw.type) ? raw.type : 'Teori',
    status: ['active', 'online', 'rescheduled', 'cancelled'].includes(raw.status) ? raw.status : 'active',
    recurring,
    specificDate,
    temporaryChange,
    note: typeof raw.note === 'string' ? raw.note.trim() : ''
  };
}

function loadSchedulesFromStorage({ persistDefaultIfMissing = false } = {}) {
  const savedSchedules = localStorage.getItem('azkaSchedulesVanilla');
  if (savedSchedules !== null) {
    let migrated = false;
    try {
      const parsed = JSON.parse(savedSchedules);
      if (Array.isArray(parsed)) {
        const normalized = [];
        for (let i = 0; i < parsed.length; i += 1) {
          if (parsed[i] && typeof parsed[i] === 'object' && (!parsed[i].subjectId || !parsed[i].semesterId)) migrated = true;
          const record = normalizeScheduleRecord(parsed[i], i);
          if (record) normalized.push(record);
        }
        schedules = normalized;
        if (migrated) saveSchedules();
        return;
      }
    } catch {
      // Fallback to structured default schedules below
    }
  }
  schedules = defaultSchedules.map((item, idx) => normalizeScheduleRecord(item, idx)).filter(Boolean);
  if (persistDefaultIfMissing) saveSchedules();
}

function updateTodayLabel() {
  const todayEl = document.getElementById('todayLabel');
  if (todayEl) todayEl.textContent = todayLabelFormatter.format(new Date());
}

function refreshAppData() {
  closeTaskActions();
  closePopover(activePopover, true);

  loadSemestersFromStorage({ persistDefaultIfMissing: false });
  loadSubjectsFromStorage({ persistDefaultIfMissing: false });
  loadTasksFromStorage();
  loadSchedulesFromStorage();
  loadScheduleReminderPrefs();
  loadSentScheduleReminders();
  rescheduleClassReminders();

  const index = getTaskIndex();
  updateTodayLabel();

  const savedTheme = localStorage.getItem('azkaThemePreference');
  const nextTheme = savedTheme === 'dark' ? 'dark' : 'light';
  if (document.body.dataset.theme !== nextTheme) {
    setTheme(nextTheme, false);
  }

  if (selectedSubject) {
    const isValidUnassigned = selectedSubject === '__unassigned__' && index.unassignedCount > 0;
    const isValidSubject = Boolean(getSubjectById(selectedSubject) || getSubjectByName(selectedSubject));
    if (!isValidUnassigned && !isValidSubject) {
      selectedSubject = '';
    } else if (!isValidUnassigned && !getSubjectById(selectedSubject)) {
      selectedSubject = getSubjectByName(selectedSubject)?.id || '';
    }
  }

  updateSubjectFilterUI();
  updateSubjectPickerValue();
  updateDeadlineTriggerUI();
  updateDeadlineTimeUI();
  invalidatePages();
  syncActivePage();

  return {
    total: tasks.length,
    pending: index.pendingCount,
    completed: index.completedCount
  };
}

function getSubjectPickerItems(semesterId = activeSemesterId) {
  return getSubjectsForSemester(semesterId).map((subject) => ({
    id: subject.id,
    value: subject.name,
    label: subject.name,
    code: subject.code,
    lecturer: subject.lecturer,
    color: subject.color
  }));
}

function getSubjectFilterItems() {
  const items = [
    { value: '', label: 'Semua mata kuliah', color: '' },
    ...getSubjectsForSemester(activeSemesterId).map((subject) => ({
      value: subject.id,
      label: subject.name,
      code: subject.code,
      color: subject.color
    }))
  ];
  if (getTaskIndex().unassignedCount > 0) {
    items.push({ value: '__unassigned__', label: 'Tanpa mata kuliah', color: '' });
  }
  return items;
}

function invalidatePages(...pages) {
  if (!pages.length) {
    dirtyPages.add('home');
    dirtyPages.add('tasks');
    dirtyPages.add('schedule');
    dirtyPages.add('calendar');
    dirtyPages.add('progress');
    dirtyPages.add('settings');
    return;
  }
  pages.forEach((page) => dirtyPages.add(page));
}

function renderPage(route) {
  if (route === 'home') renderHome();
  else if (route === 'tasks') renderTasksPage();
  else if (route === 'schedule') renderSchedulePage();
  else if (route === 'calendar') renderCalendar();
  else if (route === 'progress') renderProgress();
  else if (route === 'settings') {
    renderSettingsSemesters();
    renderSemesterScopeBar();
    renderSettingsSubjects();
    renderSettingsSchedules();
    updateReminderSettingsUI();
  }
  dirtyPages.delete(route);
}

function syncActivePage() {
  renderPage(currentRoute);
  completionAnimationTaskId = null;
}

/* Unified Dialog / Bottom Sheet Controller */
function syncDialogScrollLock() {
  document.documentElement.classList.toggle('has-open-dialog', hasOpenDialog());
}

function cancelDialogOpenFrames(dialog) {
  const frames = dialogOpenFrames.get(dialog);
  if (!frames) return;
  if (frames.raf1) window.cancelAnimationFrame(frames.raf1);
  if (frames.raf2) window.cancelAnimationFrame(frames.raf2);
  dialogOpenFrames.delete(dialog);
}

function openDialog(dialog, triggerEl = null, onAfterOpen = null) {
  const pendingTimer = dialogCloseTimers.get(dialog);
  if (pendingTimer) {
    window.clearTimeout(pendingTimer);
    dialogCloseTimers.delete(dialog);
  }
  dialogAfterCloseCallbacks.delete(dialog);
  cancelDialogOpenFrames(dialog);

  dialog.classList.remove('is-closing');
  const wasOpen = dialog.open;
  if (!wasOpen) {
    dialog.classList.remove('is-open');
    dialog.showModal();
    syncDialogScrollLock();
  }
  if (triggerEl) triggerEl.setAttribute('aria-expanded', 'true');

  if (prefersReducedMotion() || wasOpen) {
    dialog.classList.add('is-open');
    if (onAfterOpen) onAfterOpen();
    return;
  }

  const frameState = { raf1: 0, raf2: 0 };
  frameState.raf1 = window.requestAnimationFrame(() => {
    frameState.raf1 = 0;
    frameState.raf2 = window.requestAnimationFrame(() => {
      frameState.raf2 = 0;
      dialogOpenFrames.delete(dialog);
      if (!dialog.open || dialog.classList.contains('is-closing')) return;
      dialog.classList.add('is-open');
      if (onAfterOpen) onAfterOpen();
    });
  });
  dialogOpenFrames.set(dialog, frameState);
}

function closeDialog(dialog, triggerEl = null, onAfterClose = null) {
  if (!dialog.open || dialog.classList.contains('is-closing')) return;
  cancelDialogOpenFrames(dialog);
  if (onAfterClose) dialogAfterCloseCallbacks.set(dialog, onAfterClose);

  const wasVisible = dialog.classList.contains('is-open');
  dialog.classList.remove('is-open');
  dialog.classList.add('is-closing');
  if (triggerEl) triggerEl.setAttribute('aria-expanded', 'false');

  const delay = prefersReducedMotion() || !wasVisible
    ? 0
    : isMobileViewport() && dialog.classList.contains('ui-sheet-dialog')
      ? 160
      : 140;

  if (delay === 0) {
    if (dialog.open) dialog.close();
    return;
  }

  const timer = window.setTimeout(() => {
    dialogCloseTimers.delete(dialog);
    if (dialog.open) dialog.close();
  }, delay);
  dialogCloseTimers.set(dialog, timer);
}

function registerDialogDismiss(dialog, onClosed = null, triggerEl = null) {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog(dialog, triggerEl);
  });
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeDialog(dialog, triggerEl);
  });
  dialog.addEventListener('close', () => {
    cancelDialogOpenFrames(dialog);
    const pendingTimer = dialogCloseTimers.get(dialog);
    if (pendingTimer) {
      window.clearTimeout(pendingTimer);
      dialogCloseTimers.delete(dialog);
    }
    dialog.classList.remove('is-open', 'is-closing');
    syncDialogScrollLock();
    if (triggerEl) triggerEl.setAttribute('aria-expanded', 'false');
    if (onClosed) onClosed();
    const afterClose = dialogAfterCloseCallbacks.get(dialog);
    if (afterClose) {
      dialogAfterCloseCallbacks.delete(dialog);
      afterClose();
    }
  });
}

/* Unified Floating Popover & Context Menu Controller */
function openPopover(popover, anchor, triggerEl = null, align = 'end') {
  if (activePopover && activePopover !== popover) {
    closePopover(activePopover, true);
  }
  const timer = popoverCloseTimers.get(popover);
  if (timer) {
    window.clearTimeout(timer);
    popoverCloseTimers.delete(popover);
  }
  popover.classList.remove('is-closing');
  popover.hidden = false;
  activePopover = popover;
  activePopoverTrigger = triggerEl;
  if (triggerEl) triggerEl.setAttribute('aria-expanded', 'true');

  positionPopover(popover, anchor, align);
}

function positionPopover(popover, anchor, align = 'end') {
  const margin = 12;
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  if (anchor instanceof Element) {
    const rect = anchor.getBoundingClientRect();
    if (popover === subjectFilterPopover) {
      popover.style.width = `${Math.max(rect.width, 220)}px`;
    } else {
      popover.style.width = '';
    }
    const popRect = popover.getBoundingClientRect();
    let left = align === 'start' ? rect.left : rect.right - popRect.width;
    left = Math.max(margin, Math.min(left, vw - popRect.width - margin));

    const spaceBelow = vh - rect.bottom - margin;
    const spaceAbove = rect.top - margin;
    let top;
    let originY = 'top';
    if (spaceBelow >= popRect.height || spaceBelow >= spaceAbove) {
      top = Math.min(rect.bottom + 6, vh - popRect.height - margin);
    } else {
      top = Math.max(margin, rect.top - popRect.height - 6);
      originY = 'bottom';
    }
    const originX = align === 'start' ? 'left' : 'right';
    popover.style.transformOrigin = `${originY} ${originX}`;
    popover.style.left = `${Math.round(left)}px`;
    popover.style.top = `${Math.round(top)}px`;
  } else if (anchor && typeof anchor.x === 'number' && typeof anchor.y === 'number') {
    popover.style.width = '';
    const popRect = popover.getBoundingClientRect();
    const left = Math.max(margin, Math.min(anchor.x, vw - popRect.width - margin));
    const flipY = anchor.y + popRect.height + margin > vh;
    const top = flipY
      ? Math.max(margin, anchor.y - popRect.height)
      : Math.max(margin, Math.min(anchor.y, vh - popRect.height - margin));
    popover.style.transformOrigin = `${flipY ? 'bottom' : 'top'} left`;
    popover.style.left = `${Math.round(left)}px`;
    popover.style.top = `${Math.round(top)}px`;
  }
}

function closePopover(popover = activePopover, immediate = false) {
  if (!popover || popover.hidden) return;
  const timer = popoverCloseTimers.get(popover);
  if (timer) {
    window.clearTimeout(timer);
    popoverCloseTimers.delete(popover);
  }
  if (activePopoverTrigger) {
    activePopoverTrigger.setAttribute('aria-expanded', 'false');
    activePopoverTrigger = null;
  }
  document.querySelectorAll('.task-card.is-context-open').forEach((card) => card.classList.remove('is-context-open'));

  if (immediate || prefersReducedMotion()) {
    popover.classList.remove('is-closing');
    popover.hidden = true;
    if (activePopover === popover) activePopover = null;
    return;
  }

  popover.classList.add('is-closing');
  const closeTimer = window.setTimeout(() => {
    popoverCloseTimers.delete(popover);
    popover.classList.remove('is-closing');
    popover.hidden = true;
    if (activePopover === popover) activePopover = null;
  }, 115);
  popoverCloseTimers.set(popover, closeTimer);
}

/* Reusable Choice Sheet Renderer */
function renderChoiceSheetOptions(container, emptyState, options, query, selectedValue, onSelect) {
  const normalizedQuery = query.trim().toLocaleLowerCase('id-ID');
  const matchingOptions = normalizedQuery
    ? options.filter((option) => option.label.toLocaleLowerCase('id-ID').includes(normalizedQuery))
    : options;

  if (emptyState) emptyState.hidden = matchingOptions.length > 0;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < matchingOptions.length; i += 1) {
    const option = matchingOptions[i];
    const isSelected = option.value === selectedValue;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `picker-option${isSelected ? ' is-selected' : ''}`;
    button.dataset.pickerValue = option.value;
    button.setAttribute('role', 'option');
    button.setAttribute('aria-selected', String(isSelected));
    const mainWrap = document.createElement('span');
    mainWrap.className = 'picker-option-main';
    if (option.color) {
      const dot = document.createElement('span');
      dot.className = 'subject-color-dot';
      dot.style.setProperty('--subject-color', option.color);
      dot.setAttribute('aria-hidden', 'true');
      mainWrap.appendChild(dot);
    }
    const label = document.createElement('span');
    label.className = 'picker-option-label';
    label.textContent = option.label;
    mainWrap.appendChild(label);
    const indicator = document.createElement('span');
    indicator.className = 'picker-option-indicator';
    if (isSelected) indicator.appendChild(createIcon('check'));
    button.append(mainWrap, indicator);
    button.addEventListener('click', () => onSelect(option.value));
    fragment.appendChild(button);
  }
  container.replaceChildren(fragment);
}

/* Subject Picker (Task Form & Schedule Form) */
function getActiveSubjectPickerValue() {
  return subjectPickerTarget ? subjectPickerTarget.selectedValue : subjectInput.value;
}

function getActiveSubjectPickerTrigger() {
  return subjectPickerTarget?.triggerEl || subjectPickerTrigger;
}

function syncSubjectPickerSelection() {
  const selectedValue = getActiveSubjectPickerValue();
  if (subjectPickerSelectedBtn) {
    subjectPickerSelectedBtn.classList.remove('is-selected');
    subjectPickerSelectedBtn.setAttribute('aria-selected', 'false');
    const oldIndicator = subjectPickerSelectedBtn.querySelector('.picker-option-indicator');
    if (oldIndicator) oldIndicator.replaceChildren();
    subjectPickerSelectedBtn = null;
  }

  if (!selectedValue) return;
  const buttons = subjectPickerOptions.children;
  for (let i = 0; i < buttons.length; i += 1) {
    const btn = buttons[i];
    if (btn.dataset.pickerValue === selectedValue) {
      btn.classList.add('is-selected');
      btn.setAttribute('aria-selected', 'true');
      const indicator = btn.querySelector('.picker-option-indicator');
      if (indicator && !indicator.firstChild) indicator.appendChild(createIcon('check'));
      subjectPickerSelectedBtn = btn;
      break;
    }
  }
}

function renderSubjectPickerOptions() {
  const scopeSemesterId = subjectPickerTarget?.semesterId || activeSemesterId;
  const normalizedQuery = subjectPickerSearch.value.trim().toLocaleLowerCase('id-ID');
  const cacheKey = `${subjectsVersion}|${scopeSemesterId}|${normalizedQuery}`;
  if (subjectPickerRenderedKey === cacheKey) {
    syncSubjectPickerSelection();
    return;
  }

  const pickerItems = getSubjectPickerItems(scopeSemesterId);
  subjectPickerEmpty.textContent = pickerItems.length
    ? 'Mata kuliah tidak ditemukan.'
    : 'Belum ada mata kuliah. Tambahkan di Pengaturan.';

  const matchingOptions = normalizedQuery
    ? pickerItems.filter((option) => (
      option.label.toLocaleLowerCase('id-ID').includes(normalizedQuery) ||
      String(option.code || '').toLocaleLowerCase('id-ID').includes(normalizedQuery) ||
      String(option.lecturer || '').toLocaleLowerCase('id-ID').includes(normalizedQuery)
    ))
    : pickerItems;

  subjectPickerEmpty.hidden = matchingOptions.length > 0;
  subjectPickerSelectedBtn = null;
  const selectedValue = getActiveSubjectPickerValue();
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < matchingOptions.length; i += 1) {
    const option = matchingOptions[i];
    const isSelected = option.value === selectedValue;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `picker-option${isSelected ? ' is-selected' : ''}`;
    button.dataset.pickerValue = option.value;
    button.setAttribute('role', 'option');
    button.setAttribute('aria-selected', String(isSelected));

    const mainWrap = document.createElement('span');
    mainWrap.className = 'picker-option-main';
    if (option.color) {
      const dot = document.createElement('span');
      dot.className = 'subject-color-dot';
      dot.style.setProperty('--subject-color', option.color);
      dot.setAttribute('aria-hidden', 'true');
      mainWrap.appendChild(dot);
    }

    const textWrap = document.createElement('span');
    textWrap.className = 'picker-option-text';
    const label = document.createElement('span');
    label.className = 'picker-option-label';
    label.textContent = option.label;
    textWrap.appendChild(label);

    const subText = [option.code, option.lecturer].filter(Boolean).join(' · ');
    if (subText) {
      const sub = document.createElement('span');
      sub.className = 'picker-option-sub';
      sub.textContent = subText;
      textWrap.appendChild(sub);
    }

    mainWrap.appendChild(textWrap);

    const indicator = document.createElement('span');
    indicator.className = 'picker-option-indicator';
    if (isSelected) {
      indicator.appendChild(createIcon('check'));
      subjectPickerSelectedBtn = button;
    }
    button.append(mainWrap, indicator);
    fragment.appendChild(button);
  }
  subjectPickerOptions.replaceChildren(fragment);
  subjectPickerRenderedKey = cacheKey;
}

function updateSubjectPickerValue() {
  const linked = getSubjectById(subjectIdInput.value) || getSubjectByName(subjectInput.value);
  const displayName = linked ? linked.name : subjectInput.value;
  if (linked) {
    subjectIdInput.value = linked.id;
    subjectInput.value = linked.name;
  }
  subjectPickerValue.textContent = displayName || 'Pilih Mata Kuliah';
  subjectPickerTrigger.classList.toggle('has-value', Boolean(displayName));
  subjectPickerTrigger.setAttribute('aria-label', displayName ? `Mata kuliah: ${displayName}` : 'Pilih Mata Kuliah');
}

function openSubjectPicker(targetConfig = null) {
  subjectPickerTarget = targetConfig && typeof targetConfig === 'object' && typeof targetConfig.onSelect === 'function'
    ? targetConfig
    : null;
  subjectPickerSearch.value = '';
  clearSubjectSearchBtn.hidden = true;
  renderSubjectPickerOptions();
  openDialog(subjectPickerDialog, getActiveSubjectPickerTrigger());
}

function selectSubject(value) {
  const activeTarget = subjectPickerTarget;
  const triggerEl = getActiveSubjectPickerTrigger();
  subjectPickerTarget = null;
  if (activeTarget) {
    activeTarget.onSelect(value);
    closeDialog(subjectPickerDialog, triggerEl);
    return;
  }
  const linked = getSubjectByName(value);
  subjectIdInput.value = linked ? linked.id : '';
  subjectInput.value = linked ? linked.name : value;
  subjectPickerError.hidden = true;
  subjectPickerTrigger.classList.remove('is-invalid');
  updateSubjectPickerValue();
  closeDialog(subjectPickerDialog, triggerEl);
}

/* Custom Subject Filter (Tasks Page) */
function updateSubjectFilterUI() {
  const selectedRec = selectedSubject && selectedSubject !== '__unassigned__'
    ? (getSubjectById(selectedSubject) || getSubjectByName(selectedSubject))
    : null;
  const displayLabel = selectedSubject === '__unassigned__'
    ? 'Tanpa mata kuliah'
    : selectedRec ? selectedRec.name : 'Semua mata kuliah';
  subjectFilterLabel.textContent = displayLabel;
  subjectFilterTrigger.classList.toggle('has-value', Boolean(selectedSubject));
  subjectFilterTrigger.setAttribute('aria-label', selectedSubject ? `Filter mata kuliah: ${displayLabel}` : 'Filter mata kuliah');
}

function selectSubjectFilter(value) {
  selectedSubject = value;
  updateSubjectFilterUI();
  closePopover(subjectFilterPopover);
  closeDialog(subjectFilterDialog, subjectFilterTrigger);
  renderTasksPage();
}

function openSubjectFilter() {
  const filterItems = getSubjectFilterItems();
  if (isMobileViewport()) {
    renderChoiceSheetOptions(
      subjectFilterSheetOptions,
      null,
      filterItems,
      '',
      selectedSubject,
      selectSubjectFilter
    );
    openDialog(subjectFilterDialog, subjectFilterTrigger);
    return;
  }

  if (activePopover === subjectFilterPopover && !subjectFilterPopover.hidden) {
    closePopover(subjectFilterPopover);
    return;
  }

  const fragment = document.createDocumentFragment();
  for (let i = 0; i < filterItems.length; i += 1) {
    const item = filterItems[i];
    const isSelected = item.value === selectedSubject;
    const option = document.createElement('button');
    option.type = 'button';
    option.className = `popover-option${isSelected ? ' is-selected' : ''}`;
    option.setAttribute('role', 'option');
    option.setAttribute('aria-selected', String(isSelected));

    const mainWrap = document.createElement('span');
    mainWrap.className = 'popover-option-main';
    if (item.color) {
      const dot = document.createElement('span');
      dot.className = 'subject-color-dot';
      dot.style.setProperty('--subject-color', item.color);
      dot.setAttribute('aria-hidden', 'true');
      mainWrap.appendChild(dot);
    }
    const label = document.createElement('span');
    label.textContent = item.label;
    mainWrap.appendChild(label);

    option.appendChild(mainWrap);
    if (isSelected) option.appendChild(createIcon('check'));
    option.addEventListener('click', () => selectSubjectFilter(item.value));
    fragment.appendChild(option);
  }
  subjectFilterPopover.replaceChildren(fragment);
  openPopover(subjectFilterPopover, subjectFilterTrigger, subjectFilterTrigger, 'start');
}

/* Custom Date Picker */
function updateDeadlineTriggerUI() {
  const value = deadlineInput.value;
  deadlinePickerValue.textContent = value
    ? pickerDateFormatter.format(parseLocalDate(value))
    : 'Pilih tanggal';
  deadlinePickerTrigger.classList.toggle('has-value', Boolean(value));
  deadlinePickerField.classList.toggle('has-value', Boolean(value));
  clearDeadlineBtn.hidden = !value;
}

function getCachedDateAriaLabel(dateStr, date) {
  let label = dateAriaLabelCache.get(dateStr);
  if (!label) {
    if (dateAriaLabelCache.size > 400) dateAriaLabelCache.clear();
    label = fullDateFormatter.format(date);
    dateAriaLabelCache.set(dateStr, label);
  }
  return label;
}

function renderDatePicker() {
  const year = dpMonth.getFullYear();
  const month = dpMonth.getMonth();
  const monthKey = `${year}-${month}`;
  dpMonthLabel.textContent = monthYearFormatter.format(dpMonth);

  const selectedValue = datePickerTarget ? (datePickerTarget.selectedValue || '') : deadlineInput.value;
  const allowClear = datePickerTarget ? Boolean(datePickerTarget.allowClear) : true;
  const index = getTaskIndex();
  const todayValue = index.todayStr;
  const now = new Date();
  const tomorrowValue = localDateString(addDays(now, 1));
  const nextWeekValue = localDateString(addDays(now, 7));

  datePresetClear.hidden = !allowClear || !selectedValue;
  for (let i = 0; i < datePresetChips.length; i += 1) {
    const chip = datePresetChips[i];
    const preset = chip.dataset.datePreset;
    const target = preset === 'today' ? todayValue : preset === 'tomorrow' ? tomorrowValue : nextWeekValue;
    chip.classList.toggle('is-active', selectedValue === target);
  }

  if (dpRenderedMonthKey === monthKey && dpRenderedTasksVersion === tasksVersion && dpRenderedSemesterId === activeSemesterId) {
    const nextTodayBtn = dpDayButtonsByDate.get(todayValue) || null;
    if (dpTodayDateBtn !== nextTodayBtn) {
      if (dpTodayDateBtn) dpTodayDateBtn.classList.remove('is-today');
      if (nextTodayBtn) nextTodayBtn.classList.add('is-today');
      dpTodayDateBtn = nextTodayBtn;
    }

    const nextSelectedBtn = selectedValue ? dpDayButtonsByDate.get(selectedValue) || null : null;
    if (dpSelectedDateBtn !== nextSelectedBtn) {
      if (dpSelectedDateBtn) {
        dpSelectedDateBtn.classList.remove('is-selected');
        dpSelectedDateBtn.setAttribute('aria-pressed', 'false');
      }
      if (nextSelectedBtn) {
        nextSelectedBtn.classList.add('is-selected');
        nextSelectedBtn.setAttribute('aria-pressed', 'true');
      }
      dpSelectedDateBtn = nextSelectedBtn;
    }
    return;
  }

  const fragment = document.createDocumentFragment();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
  dpDayButtonsByDate = new Map();
  dpSelectedDateBtn = null;
  dpTodayDateBtn = null;

  for (let blank = 0; blank < firstWeekday; blank += 1) {
    const blankEl = document.createElement('span');
    blankEl.className = 'calendar-day is-outside';
    blankEl.setAttribute('aria-hidden', 'true');
    fragment.appendChild(blankEl);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(year, month, day);
    const dateStr = localDateString(date);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'calendar-day';
    button.dataset.dpDate = dateStr;
    button.setAttribute('aria-label', getCachedDateAriaLabel(dateStr, date));
    button.setAttribute('aria-pressed', String(dateStr === selectedValue));
    if (dateStr === todayValue) {
      button.classList.add('is-today');
      dpTodayDateBtn = button;
    }
    if (dateStr === selectedValue) {
      button.classList.add('is-selected');
      dpSelectedDateBtn = button;
    }
    const number = document.createElement('span');
    number.textContent = String(day);
    button.appendChild(number);

    const dayTasks = index.byDate.get(dateStr);
    if (dayTasks && dayTasks.some((task) => !task.completed)) {
      const dot = document.createElement('span');
      dot.className = 'calendar-dot';
      dot.setAttribute('aria-hidden', 'true');
      button.appendChild(dot);
    }
    dpDayButtonsByDate.set(dateStr, button);
    fragment.appendChild(button);
  }
  dpCalendarGrid.replaceChildren(fragment);
  dpRenderedMonthKey = monthKey;
  dpRenderedTasksVersion = tasksVersion;
  dpRenderedSemesterId = activeSemesterId;
}

function openDatePicker(targetConfig = null) {
  datePickerTarget = targetConfig && typeof targetConfig === 'object' && typeof targetConfig.onSelect === 'function'
    ? targetConfig
    : null;
  const activeValue = datePickerTarget ? (datePickerTarget.selectedValue || '') : deadlineInput.value;
  const baseDate = activeValue ? parseLocalDate(activeValue) : new Date();
  dpMonth = new Date(baseDate.getFullYear(), baseDate.getMonth(), 1);
  renderDatePicker();
  openDialog(datePickerDialog, datePickerTarget?.triggerEl || deadlinePickerTrigger);
}

function setDeadlineDate(value) {
  const activeTarget = datePickerTarget;
  const triggerEl = activeTarget?.triggerEl || deadlinePickerTrigger;
  datePickerTarget = null;
  if (activeTarget) {
    activeTarget.onSelect(value);
    closeDialog(datePickerDialog, triggerEl);
    return;
  }
  deadlineInput.value = value;
  updateDeadlineTriggerUI();
  closeDialog(datePickerDialog, triggerEl);
}

/* Custom iOS Time Picker */
function buildTimeWheels() {
  const hourFrag = document.createDocumentFragment();
  hourWheelItems = [];
  for (let h = 0; h < 24; h += 1) {
    const val = String(h).padStart(2, '0');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'time-wheel-item';
    btn.dataset.wheelValue = val;
    btn.setAttribute('role', 'option');
    btn.textContent = val;
    btn.addEventListener('click', () => {
      pendingHour = val;
      scrollWheelToValue(hourWheel, h, true);
      syncTimeWheelSelection();
    });
    hourWheelItems.push(btn);
    hourFrag.appendChild(btn);
  }
  hourWheel.replaceChildren(hourFrag);

  const minuteFrag = document.createDocumentFragment();
  minuteWheelItems = [];
  for (let m = 0; m < 60; m += 1) {
    const val = String(m).padStart(2, '0');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'time-wheel-item';
    btn.dataset.wheelValue = val;
    btn.setAttribute('role', 'option');
    btn.textContent = val;
    btn.addEventListener('click', () => {
      pendingMinute = val;
      scrollWheelToValue(minuteWheel, m, true);
      syncTimeWheelSelection();
    });
    minuteWheelItems.push(btn);
    minuteFrag.appendChild(btn);
  }
  minuteWheel.replaceChildren(minuteFrag);
}

function scrollWheelToValue(wheel, index, smooth = false) {
  wheel.scrollTo({
    top: index * WHEEL_ITEM_HEIGHT,
    behavior: smooth && !prefersReducedMotion() ? 'smooth' : 'auto'
  });
}

function syncTimeWheelSelection() {
  timePreviewHour.textContent = pendingHour;
  timePreviewMinute.textContent = pendingMinute;

  const hourBtn = hourWheelItems[Number.parseInt(pendingHour, 10)] || null;
  if (lastSelectedHourBtn !== hourBtn) {
    if (lastSelectedHourBtn) {
      lastSelectedHourBtn.classList.remove('is-selected');
      lastSelectedHourBtn.removeAttribute('aria-selected');
    }
    if (hourBtn) {
      hourBtn.classList.add('is-selected');
      hourBtn.setAttribute('aria-selected', 'true');
    }
    lastSelectedHourBtn = hourBtn;
  }

  const minuteBtn = minuteWheelItems[Number.parseInt(pendingMinute, 10)] || null;
  if (lastSelectedMinuteBtn !== minuteBtn) {
    if (lastSelectedMinuteBtn) {
      lastSelectedMinuteBtn.classList.remove('is-selected');
      lastSelectedMinuteBtn.removeAttribute('aria-selected');
    }
    if (minuteBtn) {
      minuteBtn.classList.add('is-selected');
      minuteBtn.setAttribute('aria-selected', 'true');
    }
    lastSelectedMinuteBtn = minuteBtn;
  }

  const currentVal = `${pendingHour}:${pendingMinute}`;
  for (let i = 0; i < timePresetChips.length; i += 1) {
    const chip = timePresetChips[i];
    chip.classList.toggle('is-active', chip.dataset.timePreset === currentVal);
  }
}

function handleWheelScroll(wheel, isHour) {
  if (isSyncingTimeWheels) return;
  const existing = wheelScrollTimers.get(wheel);
  if (existing) window.cancelAnimationFrame(existing);
  const frame = window.requestAnimationFrame(() => {
    wheelScrollTimers.delete(wheel);
    if (isSyncingTimeWheels) return;
    const maxIndex = isHour ? 23 : 59;
    const index = Math.max(0, Math.min(maxIndex, Math.round(wheel.scrollTop / WHEEL_ITEM_HEIGHT)));
    const formatted = String(index).padStart(2, '0');
    if (isHour) {
      if (pendingHour === formatted) return;
      pendingHour = formatted;
    } else {
      if (pendingMinute === formatted) return;
      pendingMinute = formatted;
    }
    syncTimeWheelSelection();
  });
  wheelScrollTimers.set(wheel, frame);
}

function updateDeadlineTimeUI() {
  const value = deadlineTimeInput.value;
  deadlineTimeValue.textContent = value ? value.replace(':', '.') : 'Pilih jam';
  deadlineTimeTrigger.classList.toggle('has-value', Boolean(value));
  deadlineTimeField.classList.toggle('has-value', Boolean(value));
  clearDeadlineTimeBtn.hidden = !value;
}

function openTimePicker(targetConfig = null) {
  timePickerTarget = targetConfig && typeof targetConfig === 'object' && typeof targetConfig.onSelect === 'function'
    ? targetConfig
    : null;
  const current = timePickerTarget ? (timePickerTarget.selectedValue || '08:00') : (deadlineTimeInput.value || '23:59');
  const [hh = '08', mm = '00'] = current.split(':');
  pendingHour = hh.padStart(2, '0');
  pendingMinute = mm.padStart(2, '0');
  const allowClear = timePickerTarget ? Boolean(timePickerTarget.allowClear) : Boolean(deadlineTimeInput.value);
  document.getElementById('clearTimeInPicker').hidden = !allowClear;
  syncTimeWheelSelection();
  isSyncingTimeWheels = true;
  openDialog(timePickerDialog, timePickerTarget?.triggerEl || deadlineTimeTrigger, () => {
    isSyncingTimeWheels = false;
  });
  hourWheel.scrollTop = (Number.parseInt(pendingHour, 10) || 0) * WHEEL_ITEM_HEIGHT;
  minuteWheel.scrollTop = (Number.parseInt(pendingMinute, 10) || 0) * WHEEL_ITEM_HEIGHT;
}

function setDeadlineTime(value) {
  const activeTarget = timePickerTarget;
  const triggerEl = activeTarget?.triggerEl || deadlineTimeTrigger;
  timePickerTarget = null;
  if (activeTarget) {
    activeTarget.onSelect(value);
    closeDialog(timePickerDialog, triggerEl);
    return;
  }
  deadlineTimeInput.value = value;
  updateDeadlineTimeUI();
  closeDialog(timePickerDialog, triggerEl);
}

/* Task Context Menu (Floating Popover) */
function openTaskContextMenu(taskId, anchorOrPoint, triggerEl = null) {
  const task = findTaskById(taskId);
  if (!task) return;

  if (activePopover === taskContextMenu && activePopoverTrigger && activePopoverTrigger === triggerEl && !taskContextMenu.hidden) {
    closePopover(taskContextMenu);
    return;
  }

  closeTaskActions();
  const fragment = document.createDocumentFragment();

  const toggleItem = document.createElement('button');
  toggleItem.type = 'button';
  toggleItem.className = 'context-menu-item';
  toggleItem.setAttribute('role', 'menuitem');
  toggleItem.append(
    createIcon(task.completed ? 'rotate-ccw' : 'check-circle-2'),
    document.createTextNode(task.completed ? 'Tandai aktif' : 'Tandai selesai')
  );
  toggleItem.addEventListener('click', () => {
    closePopover(taskContextMenu);
    toggleComplete(task.id);
  });

  const editItem = document.createElement('button');
  editItem.type = 'button';
  editItem.className = 'context-menu-item';
  editItem.setAttribute('role', 'menuitem');
  editItem.append(createIcon('pencil'), document.createTextNode('Edit tugas'));
  editItem.addEventListener('click', () => {
    closePopover(taskContextMenu);
    openTaskForm(task);
  });

  const divider = document.createElement('div');
  divider.className = 'context-menu-divider';
  divider.setAttribute('role', 'separator');

  const deleteItem = document.createElement('button');
  deleteItem.type = 'button';
  deleteItem.className = 'context-menu-item is-danger';
  deleteItem.setAttribute('role', 'menuitem');
  deleteItem.append(createIcon('trash-2'), document.createTextNode('Hapus tugas'));
  deleteItem.addEventListener('click', () => {
    closePopover(taskContextMenu);
    requestDelete(task.id);
  });

  fragment.append(toggleItem, editItem, divider, deleteItem);
  taskContextMenu.replaceChildren(fragment);

  const wrapper = document.querySelector(`.task-swipe[data-task-id="${CSS.escape(String(task.id))}"]`);
  if (wrapper) {
    const card = wrapper.querySelector('.task-card');
    if (card) card.classList.add('is-context-open');
  }

  openPopover(taskContextMenu, anchorOrPoint, triggerEl, 'end');
}

/* Subject Management (Settings Page) */
function buildSubjectColorSwatches() {
  if (!subjectColorSwatches) return;
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < SUBJECT_COLOR_PALETTE.length; i += 1) {
    const swatch = SUBJECT_COLOR_PALETTE[i];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'subject-color-swatch';
    btn.dataset.subjectColor = swatch.value;
    btn.style.setProperty('--swatch-color', swatch.value);
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-checked', 'false');
    btn.setAttribute('aria-label', `Warna ${swatch.label}`);
    btn.setAttribute('title', swatch.label);
    btn.appendChild(createIcon('check'));
    fragment.appendChild(btn);
  }
  subjectColorSwatches.replaceChildren(fragment);
}

function setSubjectFormColor(color) {
  const normalized = normalizeHexColor(color);
  subjectColorInput.value = normalized;
  subjectColorSwatches.querySelectorAll('.subject-color-swatch').forEach((btn) => {
    const isSelected = btn.dataset.subjectColor === normalized;
    btn.classList.toggle('is-selected', isSelected);
    btn.setAttribute('aria-checked', String(isSelected));
  });
  updateSubjectFormPreview();
}

function updateSubjectFormPreview() {
  const color = normalizeHexColor(subjectColorInput.value);
  const code = subjectCodeInput.value.trim().toUpperCase();
  const name = subjectNameInput.value.trim();

  subjectPreviewBar.style.setProperty('--subject-color', color);
  subjectPreviewCode.textContent = code || 'MK';
  subjectPreviewCode.hidden = !code;
  subjectPreviewName.textContent = name || 'Pratinjau mata kuliah';
}

function renderSettingsSubjects(animateMode = null, targetName = null) {
  const scopeSemId = getEffectiveViewingSemesterId();
  const scopedSubjects = [];
  for (let index = 0; index < subjects.length; index += 1) {
    if ((subjects[index].semesterId || activeSemesterId) === scopeSemId) {
      scopedSubjects.push({ subject: subjects[index], index });
    }
  }

  settingsSubjectCount.textContent = `${scopedSubjects.length} mata kuliah`;

  if (!scopedSubjects.length) {
    settingsSubjectList.replaceChildren(
      createEmptyState('Belum ada mata kuliah di semester ini', 'Tambahkan mata kuliah untuk mulai mengelompokkan tugas & jadwal.', 'book-open')
    );
    return;
  }

  const query = settingsSubjectQuery;
  const matched = [];
  for (let i = 0; i < scopedSubjects.length; i += 1) {
    const { subject, index } = scopedSubjects[i];
    if (query) {
      const hit =
        subject.name.toLocaleLowerCase('id-ID').includes(query) ||
        String(subject.code || '').toLocaleLowerCase('id-ID').includes(query) ||
        String(subject.lecturer || '').toLocaleLowerCase('id-ID').includes(query);
      if (!hit) continue;
    }
    matched.push({ subject, index });
  }

  if (!matched.length) {
    settingsSubjectList.replaceChildren(
      createEmptyState('Mata kuliah tidak ditemukan', 'Coba kata kunci nama, kode, atau dosen lain.', 'search')
    );
    return;
  }

  const indexStats = getTaskIndex(scopeSemId).bySubjectId;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < matched.length; i += 1) {
    const { subject, index } = matched[i];
    const item = document.createElement('div');
    item.className = 'subject-manage-item';
    item.style.setProperty('--subject-color', subject.color);
    if (animateMode === 'add' && subject.name === targetName) item.classList.add('is-entering');
    else if (animateMode === 'edit' && subject.name === targetName) item.classList.add('is-updated');

    const copy = document.createElement('div');
    copy.className = 'subject-manage-copy';

    const topRow = document.createElement('div');
    topRow.className = 'subject-manage-top';
    if (subject.code) {
      const codeBadge = document.createElement('span');
      codeBadge.className = 'subject-code-badge';
      codeBadge.textContent = subject.code;
      topRow.appendChild(codeBadge);
    }

    const linkedCount = indexStats.get(subject.id)?.total || 0;
    const taskPill = document.createElement('span');
    taskPill.className = 'subject-manage-tasks-pill';
    taskPill.textContent = linkedCount ? `${linkedCount} tugas` : 'Belum ada tugas';
    topRow.appendChild(taskPill);

    const nameEl = document.createElement('p');
    nameEl.className = 'subject-manage-name';
    nameEl.textContent = subject.name;

    const lecturerEl = document.createElement('span');
    lecturerEl.className = 'subject-manage-lecturer';
    lecturerEl.append(
      createIcon('user'),
      document.createTextNode(subject.lecturer || 'Dosen belum diatur')
    );

    copy.append(topRow, nameEl, lecturerEl);

    const actions = document.createElement('div');
    actions.className = 'subject-manage-actions';

    const editBtn = makeButton('subject-action-btn', `Edit mata kuliah ${subject.name}`, 'pencil');
    editBtn.dataset.subjectAction = 'edit';
    editBtn.dataset.subjectIndex = String(index);

    const deleteBtn = makeButton('subject-action-btn is-danger', `Hapus mata kuliah ${subject.name}`, 'trash-2');
    deleteBtn.dataset.subjectAction = 'delete';
    deleteBtn.dataset.subjectIndex = String(index);

    actions.append(editBtn, deleteBtn);
    item.append(copy, actions);
    fragment.appendChild(item);
  }
  settingsSubjectList.replaceChildren(fragment);
}

function openSubjectForm(index = null) {
  editingSubjectIndex = index;
  subjectNameInput.classList.remove('is-invalid');
  subjectNameError.hidden = true;

  const existing = index !== null ? subjects[index] : undefined;
  const isEdit = existing !== undefined;
  document.getElementById('subjectDialogEyebrow').textContent = isEdit ? 'Ubah mata kuliah' : 'Manajemen mata kuliah';
  document.getElementById('subjectDialogTitle').textContent = isEdit ? 'Edit Mata Kuliah' : 'Tambah Mata Kuliah';
  document.getElementById('saveSubjectBtn').querySelector('span').textContent = isEdit ? 'Simpan perubahan' : 'Simpan';

  subjectNameInput.value = isEdit ? existing.name : '';
  subjectCodeInput.value = isEdit ? (existing.code || '') : '';
  subjectLecturerInput.value = isEdit ? (existing.lecturer || '') : '';
  setSubjectFormColor(isEdit ? existing.color : pickNextSubjectColor());

  openDialog(subjectFormDialog, null, () => {
    if (!isMobileViewport()) {
      subjectNameInput.focus({ preventScroll: true });
      if (isEdit) subjectNameInput.select();
    }
  });
}

function resetSubjectForm() {
  subjectForm.reset();
  subjectNameInput.classList.remove('is-invalid');
  subjectNameError.hidden = true;
  editingSubjectIndex = null;
  setSubjectFormColor(SUBJECT_COLOR_PALETTE[0].value);
}

function showSubjectNameError(message) {
  subjectNameError.querySelector('span').textContent = message;
  subjectNameError.hidden = false;
  subjectNameInput.classList.remove('is-invalid');
  void subjectNameInput.offsetWidth;
  subjectNameInput.classList.add('is-invalid');
  subjectNameInput.focus();
}

function handleSubjectFormSubmit(event) {
  event.preventDefault();
  const name = subjectNameInput.value.trim();
  if (!name) {
    showSubjectNameError('Nama mata kuliah tidak boleh kosong.');
    return;
  }

  const code = subjectCodeInput.value.trim().toUpperCase().slice(0, 20);
  const lecturer = subjectLecturerInput.value.trim().slice(0, 120);
  const color = normalizeHexColor(subjectColorInput.value);

  const targetSemId = editingSubjectIndex !== null && subjects[editingSubjectIndex]
    ? (subjects[editingSubjectIndex].semesterId || activeSemesterId)
    : getEffectiveViewingSemesterId();
  const normalized = name.toLocaleLowerCase('id-ID');
  const duplicateIndex = subjects.findIndex(
    (item, idx) => idx !== editingSubjectIndex && (item.semesterId || activeSemesterId) === targetSemId && item.name.toLocaleLowerCase('id-ID') === normalized
  );
  if (duplicateIndex !== -1) {
    showSubjectNameError('Mata kuliah ini sudah ada di semester ini.');
    return;
  }

  if (editingSubjectIndex !== null && subjects[editingSubjectIndex] !== undefined) {
    const existing = subjects[editingSubjectIndex];
    const oldName = existing.name;
    const isUnchanged =
      oldName === name &&
      (existing.code || '') === code &&
      (existing.lecturer || '') === lecturer &&
      existing.color === color;

    if (isUnchanged) {
      closeDialog(subjectFormDialog);
      return;
    }

    subjects[editingSubjectIndex] = {
      ...existing,
      name,
      code,
      lecturer,
      color
    };

    let updatedTasksCount = 0;
    for (let i = 0; i < tasks.length; i += 1) {
      if (tasks[i].subjectId === existing.id || tasks[i].subject === oldName) {
        tasks[i].subjectId = existing.id;
        tasks[i].subject = name;
        updatedTasksCount += 1;
      }
    }
    if (selectedSubject === existing.id || selectedSubject === oldName) {
      selectedSubject = existing.id;
      updateSubjectFilterUI();
    }
    if (subjectIdInput.value === existing.id || subjectInput.value === oldName) {
      subjectIdInput.value = existing.id;
      subjectInput.value = name;
      updateSubjectPickerValue();
    }

    let updatedSchedulesCount = 0;
    for (let i = 0; i < schedules.length; i += 1) {
      if (schedules[i].subjectId === existing.id || schedules[i].subject === oldName) {
        schedules[i].subjectId = existing.id;
        schedules[i].subject = name;
        schedules[i].code = code;
        schedules[i].lecturer = lecturer;
        updatedSchedulesCount += 1;
      }
    }

    saveSubjects();
    if (updatedTasksCount > 0) saveTasks();
    if (updatedSchedulesCount > 0) saveSchedules();
    closeDialog(subjectFormDialog);
    invalidatePages();
    renderSettingsSemesters();
    renderSettingsSubjects('edit', name);
    renderSettingsSchedules();
    dirtyPages.delete('settings');
    showToast(
      updatedTasksCount
        ? `Mata kuliah & ${updatedTasksCount} tugas diperbarui.`
        : 'Mata kuliah diperbarui.',
      'success'
    );
    return;
  }

  subjects.push({
    id: `sub-${Date.now()}`,
    semesterId: targetSemId,
    name,
    code,
    lecturer,
    color
  });
  saveSubjects();
  closeDialog(subjectFormDialog);
  invalidatePages('tasks', 'progress', 'schedule');
  renderSettingsSemesters();
  renderSettingsSubjects('add', name);
  renderSettingsSchedules();
  dirtyPages.delete('settings');
  showToast('Mata kuliah ditambahkan.', 'success');
}

function renderReassignSubjectList(otherSubjects) {
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < otherSubjects.length; i += 1) {
    const subject = otherSubjects[i];
    const isSelected = subject.name === selectedReassignSubject;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `reassign-item${isSelected ? ' is-selected' : ''}`;
    btn.setAttribute('role', 'option');
    btn.setAttribute('aria-selected', String(isSelected));
    const label = document.createElement('span');
    label.textContent = subject.name;
    btn.appendChild(label);
    if (isSelected) btn.appendChild(createIcon('check'));
    btn.addEventListener('click', () => {
      selectedReassignSubject = subject.name;
      renderReassignSubjectList(otherSubjects);
    });
    fragment.appendChild(btn);
  }
  reassignSubjectList.replaceChildren(fragment);
}

function requestDeleteSubject(index, rowElement = null) {
  const subject = subjects[index];
  if (subject === undefined) return;

  pendingDeleteSubjectIndex = index;
  pendingDeleteSubjectRow = rowElement;

  const subjectSemId = subject.semesterId || activeSemesterId;
  const linkedCount = getTaskIndex(subjectSemId).bySubjectId.get(subject.id)?.total || 0;
  const otherSubjects = subjects.filter((item, idx) => idx !== index && (item.semesterId || activeSemesterId) === subjectSemId);

  document.getElementById('deleteSubjectName').textContent = subject.code
    ? `${subject.code} · ${subject.name}`
    : subject.name;
  const unassignRadio = deleteSubjectDialog.querySelector('input[name="deleteSubjectMode"][value="unassign"]');
  unassignRadio.checked = true;
  reassignSubjectList.hidden = true;

  if (linkedCount > 0) {
    document.getElementById('deleteSubjectHint').textContent =
      `Ada ${linkedCount} tugas yang memakai mata kuliah ini. Tugas tidak akan dihapus.`;
    deleteSubjectHandling.hidden = false;
    if (otherSubjects.length > 0) {
      reassignModeOption.hidden = false;
      selectedReassignSubject = otherSubjects[0].name;
      renderReassignSubjectList(otherSubjects);
    } else {
      reassignModeOption.hidden = true;
      selectedReassignSubject = '';
    }
  } else {
    document.getElementById('deleteSubjectHint').textContent =
      'Mata kuliah ini belum digunakan oleh tugas mana pun.';
    deleteSubjectHandling.hidden = true;
    selectedReassignSubject = '';
  }

  openDialog(deleteSubjectDialog);
}

function confirmSubjectDelete() {
  if (pendingDeleteSubjectIndex === null) return;
  const index = pendingDeleteSubjectIndex;
  const rowEl = pendingDeleteSubjectRow;
  const subject = subjects[index];
  if (subject === undefined) {
    closeDialog(deleteSubjectDialog);
    return;
  }

  const subjectId = subject.id;
  const subjectName = subject.name;
  const mode = deleteSubjectDialog.querySelector('input[name="deleteSubjectMode"]:checked')?.value || 'unassign';
  const targetSubject = mode === 'reassign' && selectedReassignSubject ? selectedReassignSubject : '';
  const targetSubjectRecord = targetSubject ? getSubjectByName(targetSubject) : null;

  let affectedCount = 0;
  for (let i = 0; i < tasks.length; i += 1) {
    if (tasks[i].subjectId === subjectId || tasks[i].subject === subjectName) {
      tasks[i].subjectId = targetSubjectRecord ? targetSubjectRecord.id : '';
      tasks[i].subject = targetSubjectRecord ? targetSubjectRecord.name : '';
      affectedCount += 1;
    }
  }

  let affectedSchedules = 0;
  for (let i = 0; i < schedules.length; i += 1) {
    if (schedules[i].subjectId === subjectId || schedules[i].subject === subjectName) {
      if (targetSubjectRecord) {
        schedules[i].subjectId = targetSubjectRecord.id;
        schedules[i].subject = targetSubjectRecord.name;
        schedules[i].code = targetSubjectRecord.code || '';
        schedules[i].lecturer = targetSubjectRecord.lecturer || '';
      } else {
        schedules[i].subjectId = '';
      }
      affectedSchedules += 1;
    }
  }

  if (selectedSubject === subjectId || selectedSubject === subjectName) {
    selectedSubject = targetSubjectRecord ? targetSubjectRecord.id : '';
    updateSubjectFilterUI();
  }
  if (subjectIdInput.value === subjectId || subjectInput.value === subjectName) {
    subjectIdInput.value = targetSubjectRecord ? targetSubjectRecord.id : '';
    subjectInput.value = targetSubjectRecord ? targetSubjectRecord.name : '';
    updateSubjectPickerValue();
  }

  subjects.splice(index, 1);
  saveSubjects();
  if (affectedCount > 0) saveTasks();
  if (affectedSchedules > 0) saveSchedules();
  closeDialog(deleteSubjectDialog);
  triggerHaptic(10);

  const finalize = () => {
    invalidatePages();
    renderSettingsSemesters();
    renderSettingsSubjects();
    renderSettingsSchedules();
    dirtyPages.delete('settings');
    if (affectedCount > 0) {
      showToast(
        targetSubject
          ? `Mata kuliah dihapus, ${affectedCount} tugas dipindahkan.`
          : `Mata kuliah dihapus, ${affectedCount} tugas tetap tersimpan.`,
        'info'
      );
    } else {
      showToast('Mata kuliah dihapus.', 'danger');
    }
  };

  if (rowEl && !prefersReducedMotion()) {
    rowEl.classList.add('is-removing');
    window.setTimeout(finalize, 160);
  } else {
    finalize();
  }
}

function initialize() {
  if (window.lucide) lucide.createIcons();

  loadSemestersFromStorage({ persistDefaultIfMissing: true });
  loadSubjectsFromStorage({ persistDefaultIfMissing: true });
  loadTasksFromStorage();
  loadSchedulesFromStorage({ persistDefaultIfMissing: true });
  loadScheduleReminderPrefs();
  loadSentScheduleReminders();

  buildTimeWheels();
  buildSubjectColorSwatches();
  updateSubjectFilterUI();
  updateDeadlineTriggerUI();
  updateDeadlineTimeUI();
  updateTodayLabel();

  const savedTheme = localStorage.getItem('azkaThemePreference');
  setTheme(savedTheme === 'dark' ? 'dark' : 'light', false);
  currentRoute = getRouteFromHash() || 'home';
  bindEvents();
  bindSemesterEvents();
  bindScheduleReminderEvents();
  bindPullToRefresh();
  initializeRoute();
  startScheduleReminderEngine();
  window.requestAnimationFrame(() => document.body.classList.remove('is-booting'));
}

function bindEvents() {
  document.querySelectorAll('[data-open-task]').forEach((button) => {
    button.addEventListener('click', () => openTaskForm());
  });

  document.querySelectorAll('[data-close-dialog]').forEach((button) => {
    button.addEventListener('click', () => closeDialog(taskDialog));
  });
  registerDialogDismiss(taskDialog, resetTaskForm);

  taskForm.addEventListener('submit', handleTaskSubmit);
  taskInput.addEventListener('input', () => {
    if (taskInput.value.trim()) {
      taskInput.classList.remove('is-invalid');
      taskInputError.hidden = true;
    }
  });

  taskCompletedToggle.addEventListener('change', () => {
    taskStatusHint.textContent = taskCompletedToggle.checked
      ? 'Tugas ditandai selesai'
      : 'Tugas masih aktif dikerjakan';
  });

  /* Subject Picker */
  subjectPickerTrigger.addEventListener('click', () => openSubjectPicker());
  document.getElementById('closeSubjectPicker').addEventListener('click', () => closeDialog(subjectPickerDialog, getActiveSubjectPickerTrigger()));
  subjectPickerOptions.addEventListener('click', (event) => {
    const optionBtn = event.target.closest('.picker-option');
    if (!optionBtn) return;
    selectSubject(optionBtn.dataset.pickerValue || '');
  });
  subjectPickerSearch.addEventListener('input', () => {
    clearSubjectSearchBtn.hidden = !subjectPickerSearch.value;
    renderSubjectPickerOptions();
  });
  clearSubjectSearchBtn.addEventListener('click', () => {
    subjectPickerSearch.value = '';
    clearSubjectSearchBtn.hidden = true;
    renderSubjectPickerOptions();
    subjectPickerSearch.focus();
  });
  registerDialogDismiss(subjectPickerDialog, () => {
    subjectPickerSearch.value = '';
    clearSubjectSearchBtn.hidden = true;
    subjectPickerTarget = null;
  }, subjectPickerTrigger);

  /* Subject Filter (Select replacement) */
  subjectFilterTrigger.addEventListener('click', openSubjectFilter);
  document.getElementById('closeSubjectFilterSheet').addEventListener('click', () => closeDialog(subjectFilterDialog, subjectFilterTrigger));
  registerDialogDismiss(subjectFilterDialog, null, subjectFilterTrigger);

  /* Date Picker */
  deadlinePickerTrigger.addEventListener('click', () => openDatePicker());
  clearDeadlineBtn.addEventListener('click', () => {
    deadlineInput.value = '';
    updateDeadlineTriggerUI();
  });
  document.getElementById('closeDatePicker').addEventListener('click', () => closeDialog(datePickerDialog, datePickerTarget?.triggerEl || deadlinePickerTrigger));
  document.getElementById('dpPrevMonth').addEventListener('click', () => {
    dpMonth = new Date(dpMonth.getFullYear(), dpMonth.getMonth() - 1, 1);
    renderDatePicker();
  });
  document.getElementById('dpNextMonth').addEventListener('click', () => {
    dpMonth = new Date(dpMonth.getFullYear(), dpMonth.getMonth() + 1, 1);
    renderDatePicker();
  });
  dpCalendarGrid.addEventListener('click', (event) => {
    const dayBtn = event.target.closest('[data-dp-date]');
    if (!dayBtn) return;
    setDeadlineDate(dayBtn.dataset.dpDate);
  });
  datePickerDialog.querySelectorAll('[data-date-preset]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const preset = chip.dataset.datePreset;
      const now = new Date();
      const target = preset === 'today' ? now : preset === 'tomorrow' ? addDays(now, 1) : addDays(now, 7);
      setDeadlineDate(localDateString(target));
    });
  });
  datePresetClear.addEventListener('click', () => setDeadlineDate(''));
  registerDialogDismiss(datePickerDialog, () => {
    datePickerTarget = null;
  }, deadlinePickerTrigger);

  /* Time Picker */
  deadlineTimeTrigger.addEventListener('click', () => openTimePicker());
  clearDeadlineTimeBtn.addEventListener('click', () => {
    deadlineTimeInput.value = '';
    updateDeadlineTimeUI();
  });
  document.getElementById('closeTimePicker').addEventListener('click', () => closeDialog(timePickerDialog, timePickerTarget?.triggerEl || deadlineTimeTrigger));
  hourWheel.addEventListener('scroll', () => handleWheelScroll(hourWheel, true), { passive: true });
  minuteWheel.addEventListener('scroll', () => handleWheelScroll(minuteWheel, false), { passive: true });
  timePickerDialog.querySelectorAll('[data-time-preset]').forEach((chip) => {
    chip.addEventListener('click', () => setDeadlineTime(chip.dataset.timePreset));
  });
  document.getElementById('applyTimePicker').addEventListener('click', () => {
    setDeadlineTime(`${pendingHour}:${pendingMinute}`);
  });
  document.getElementById('clearTimeInPicker').addEventListener('click', () => setDeadlineTime(''));
  registerDialogDismiss(timePickerDialog, () => {
    isSyncingTimeWheels = false;
    timePickerTarget = null;
  }, deadlineTimeTrigger);

  /* Filter Chips & Debounced Task Search */
  document.querySelectorAll('.filter-chip').forEach((button) => {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.filter;
      updateFilterButtons();
      renderTasksPage();
    });
  });

  taskSearchInput.addEventListener('input', (event) => {
    const raw = event.target.value;
    clearTaskSearchBtn.hidden = !raw;
    const nextQuery = raw.trim().toLocaleLowerCase('id-ID');
    window.clearTimeout(searchDebounceTimeout);
    searchDebounceTimeout = window.setTimeout(() => {
      searchQuery = nextQuery;
      renderTasksPage();
    }, SEARCH_DEBOUNCE_MS);
  });
  clearTaskSearchBtn.addEventListener('click', () => {
    window.clearTimeout(searchDebounceTimeout);
    taskSearchInput.value = '';
    clearTaskSearchBtn.hidden = true;
    searchQuery = '';
    renderTasksPage();
    taskSearchInput.focus();
  });

  /* Task Containers & Context Menu */
  taskContainers.forEach((container) => {
    container.addEventListener('click', handleTaskListClick);
    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchend', handleTouchEnd, { passive: true });
    container.addEventListener('contextmenu', (event) => {
      const card = event.target.closest('.task-card');
      const wrapper = event.target.closest('.task-swipe');
      if (!card || !wrapper || event.target.closest('button')) return;
      event.preventDefault();
      openTaskContextMenu(wrapper.dataset.taskId, { x: event.clientX, y: event.clientY });
    });
  });

  document.addEventListener('click', (event) => {
    if (activePopover && !activePopover.hidden) {
      const clickedInsidePopover = activePopover.contains(event.target);
      const clickedTrigger = activePopoverTrigger && activePopoverTrigger.contains(event.target);
      if (!clickedInsidePopover && !clickedTrigger) {
        closePopover(activePopover);
      }
    }
    if (!event.target.closest('.task-swipe')) closeTaskActions();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && activePopover && !activePopover.hidden) {
      const trigger = activePopoverTrigger;
      closePopover(activePopover);
      if (trigger) trigger.focus();
    }
  });

  window.addEventListener('resize', () => closePopover(activePopover, true), { passive: true });
  window.addEventListener('scroll', () => {
    if (activePopover && !activePopover.hidden) closePopover(activePopover);
  }, { passive: true });

  document.getElementById('homeScheduleSeeAll')?.addEventListener('click', () => {
    selectedScheduleDate = localDateString();
    scheduleViewMode = 'daily';
  });

  document.getElementById('homeTodaySchedules')?.addEventListener('click', (event) => {
    const card = event.target.closest('.home-schedule-item');
    if (!card) return;
    selectedScheduleDate = localDateString();
    scheduleViewMode = 'daily';
  });

  /* Calendar Page */
  document.getElementById('previousMonth').addEventListener('click', () => changeCalendarMonth(-1));
  document.getElementById('nextMonth').addEventListener('click', () => changeCalendarMonth(1));
  calendarGrid.addEventListener('click', handleCalendarDateClick);

  /* Schedule Page (Jadwal Perkuliahan) */
  scheduleViewTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const nextMode = tab.dataset.scheduleView === 'weekly' ? 'weekly' : 'daily';
      if (scheduleViewMode === nextMode) return;
      scheduleViewMode = nextMode;
      renderSchedulePage();
    });
  });

  document.getElementById('schedulePrevWeek').addEventListener('click', () => shiftScheduleDays(-7));
  document.getElementById('scheduleNextWeek').addEventListener('click', () => shiftScheduleDays(7));
  document.getElementById('schedulePrevDay').addEventListener('click', () => shiftScheduleDays(-1));
  document.getElementById('scheduleNextDay').addEventListener('click', () => shiftScheduleDays(1));
  scheduleTodayBtn.addEventListener('click', () => {
    selectedScheduleDate = localDateString();
    renderSchedulePage();
  });

  scheduleDayStrip.addEventListener('click', (event) => {
    const dayBtn = event.target.closest('[data-schedule-date]');
    if (!dayBtn) return;
    selectedScheduleDate = dayBtn.dataset.scheduleDate;
    renderSchedulePage();
  });

  scheduleWeeklyGrid.addEventListener('click', (event) => {
    const target = event.target.closest('[data-schedule-focus-date]');
    if (!target) return;
    selectedScheduleDate = target.dataset.scheduleFocusDate;
    scheduleViewMode = 'daily';
    renderSchedulePage();
  });

  scheduleNextCard.addEventListener('click', (event) => {
    const jumpBtn = event.target.closest('[data-schedule-jump-date]');
    if (!jumpBtn) return;
    selectedScheduleDate = jumpBtn.dataset.scheduleJumpDate;
    scheduleViewMode = 'daily';
    renderSchedulePage();
  });

  /* Theme Settings */
  document.querySelectorAll('[data-theme-option]').forEach((button) => {
    button.addEventListener('click', () => setTheme(button.dataset.themeOption));
  });

  /* Subject Management Settings */
  document.getElementById('addSubjectBtn').addEventListener('click', () => openSubjectForm());
  settingsSubjectList.addEventListener('click', (event) => {
    const actionBtn = event.target.closest('[data-subject-action]');
    if (!actionBtn) return;
    const idx = Number(actionBtn.dataset.subjectIndex);
    if (!Number.isInteger(idx)) return;
    if (actionBtn.dataset.subjectAction === 'edit') {
      openSubjectForm(idx);
    } else if (actionBtn.dataset.subjectAction === 'delete') {
      requestDeleteSubject(idx, actionBtn.closest('.subject-manage-item'));
    }
  });
  document.getElementById('closeSubjectForm').addEventListener('click', () => closeDialog(subjectFormDialog));
  document.getElementById('cancelSubjectForm').addEventListener('click', () => closeDialog(subjectFormDialog));
  subjectForm.addEventListener('submit', handleSubjectFormSubmit);
  subjectNameInput.addEventListener('input', () => {
    if (subjectNameInput.value.trim()) {
      subjectNameInput.classList.remove('is-invalid');
      subjectNameError.hidden = true;
    }
    updateSubjectFormPreview();
  });
  subjectCodeInput.addEventListener('input', updateSubjectFormPreview);
  subjectColorSwatches.addEventListener('click', (event) => {
    const swatchBtn = event.target.closest('.subject-color-swatch');
    if (!swatchBtn) return;
    setSubjectFormColor(swatchBtn.dataset.subjectColor);
  });
  settingsSubjectSearch.addEventListener('input', () => {
    const raw = settingsSubjectSearch.value;
    clearSettingsSubjectSearch.hidden = !raw;
    settingsSubjectQuery = raw.trim().toLocaleLowerCase('id-ID');
    renderSettingsSubjects();
  });
  clearSettingsSubjectSearch.addEventListener('click', () => {
    settingsSubjectSearch.value = '';
    clearSettingsSubjectSearch.hidden = true;
    settingsSubjectQuery = '';
    renderSettingsSubjects();
    settingsSubjectSearch.focus();
  });
  registerDialogDismiss(subjectFormDialog, resetSubjectForm);

  deleteSubjectDialog.querySelectorAll('input[name="deleteSubjectMode"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      reassignSubjectList.hidden = !(radio.value === 'reassign' && radio.checked);
    });
  });
  document.getElementById('cancelDeleteSubject').addEventListener('click', () => closeDialog(deleteSubjectDialog));
  document.getElementById('confirmDeleteSubject').addEventListener('click', confirmSubjectDelete);
  registerDialogDismiss(deleteSubjectDialog, () => {
    pendingDeleteSubjectIndex = null;
    pendingDeleteSubjectRow = null;
  });

  /* Schedule Management Settings */
  document.getElementById('addScheduleBtn').addEventListener('click', () => openScheduleForm());
  settingsScheduleList.addEventListener('click', (event) => {
    const actionBtn = event.target.closest('[data-schedule-action]');
    if (!actionBtn) return;
    const schId = actionBtn.dataset.scheduleId;
    if (!schId) return;
    const action = actionBtn.dataset.scheduleAction;
    if (action === 'duplicate') {
      duplicateSchedule(schId);
    } else if (action === 'edit') {
      const target = schedules.find((s) => s.id === schId);
      if (target) openScheduleForm(target);
    } else if (action === 'delete') {
      requestDeleteSchedule(schId, actionBtn.closest('.schedule-manage-item'));
    }
  });
  document.getElementById('closeScheduleForm').addEventListener('click', () => closeDialog(scheduleFormDialog));
  document.getElementById('cancelScheduleForm').addEventListener('click', () => closeDialog(scheduleFormDialog));
  scheduleForm.addEventListener('submit', handleScheduleFormSubmit);
  registerDialogDismiss(scheduleFormDialog, resetScheduleForm);

  settingsScheduleDayFilters.addEventListener('click', (event) => {
    const chip = event.target.closest('[data-schedule-day-filter]');
    if (!chip) return;
    settingsScheduleDayFilter = chip.dataset.scheduleDayFilter;
    settingsScheduleDayFilters.querySelectorAll('[data-schedule-day-filter]').forEach((btn) => {
      const isActive = btn.dataset.scheduleDayFilter === settingsScheduleDayFilter;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
    renderSettingsSchedules();
  });

  scheduleSubjectTrigger.addEventListener('click', () => {
    const scopeSemId = editingScheduleId
      ? (schedules.find((s) => s.id === editingScheduleId)?.semesterId || getEffectiveViewingSemesterId())
      : getEffectiveViewingSemesterId();
    const currentRecord = getSubjectById(scheduleSubjectIdInput.value);
    openSubjectPicker({
      semesterId: scopeSemId,
      selectedValue: currentRecord ? currentRecord.name : '',
      triggerEl: scheduleSubjectTrigger,
      onSelect: (subjectName) => {
        const record = getSubjectByName(subjectName, scopeSemId);
        if (!record) return;
        scheduleSubjectIdInput.value = record.id;
        scheduleSubjectError.hidden = true;
        scheduleSubjectTrigger.classList.remove('is-invalid');
        updateScheduleSubjectTriggerUI();
        updateScheduleConflictUI();
      }
    });
  });

  scheduleRecurringToggle.addEventListener('change', () => {
    updateScheduleRecurringUI();
    updateScheduleConflictUI();
  });

  scheduleForm.querySelectorAll('input[name="scheduleDay"], input[name="scheduleStatus"], input[name="scheduleTempStatus"]').forEach((input) => {
    input.addEventListener('change', () => {
      if (input.name === 'scheduleDay' && scheduleTempToggle.checked && !scheduleTempOrigDateInput.value) {
        const nextDate = getNextDateForIsoDay(Number(input.value));
        setScheduleDateField(scheduleTempOrigDateInput, scheduleTempOrigDateValue, scheduleTempOrigDateTrigger, nextDate);
        setScheduleDateField(scheduleTempTargetDateInput, scheduleTempTargetDateValue, scheduleTempTargetDateTrigger, nextDate);
      }
      updateScheduleConflictUI();
    });
  });

  scheduleSpecificDateTrigger.addEventListener('click', () => {
    openDatePicker({
      selectedValue: scheduleSpecificDateInput.value || localDateString(),
      triggerEl: scheduleSpecificDateTrigger,
      allowClear: false,
      onSelect: (dateStr) => {
        if (!dateStr) return;
        setScheduleDateField(scheduleSpecificDateInput, scheduleSpecificDateValue, scheduleSpecificDateTrigger, dateStr);
        const isoDay = getIsoDayOfWeek(parseLocalDate(dateStr));
        const dayRadio = scheduleForm.querySelector(`input[name="scheduleDay"][value="${isoDay}"]`);
        if (dayRadio) dayRadio.checked = true;
        updateScheduleConflictUI();
      }
    });
  });

  scheduleStartTimeTrigger.addEventListener('click', () => {
    openTimePicker({
      selectedValue: scheduleStartTimeInput.value || '08:00',
      triggerEl: scheduleStartTimeTrigger,
      allowClear: false,
      onSelect: (timeStr) => {
        if (!timeStr) return;
        setScheduleTimeField(scheduleStartTimeInput, scheduleStartTimeValue, scheduleStartTimeTrigger, timeStr);
        if (parseTimeToMinutes(scheduleEndTimeInput.value) <= parseTimeToMinutes(timeStr)) {
          const suggested = minutesToTimeString(Math.min(23 * 60 + 55, parseTimeToMinutes(timeStr) + 100));
          setScheduleTimeField(scheduleEndTimeInput, scheduleEndTimeValue, scheduleEndTimeTrigger, suggested);
        }
        updateScheduleConflictUI();
      }
    });
  });

  scheduleEndTimeTrigger.addEventListener('click', () => {
    openTimePicker({
      selectedValue: scheduleEndTimeInput.value || '09:40',
      triggerEl: scheduleEndTimeTrigger,
      allowClear: false,
      onSelect: (timeStr) => {
        if (!timeStr) return;
        setScheduleTimeField(scheduleEndTimeInput, scheduleEndTimeValue, scheduleEndTimeTrigger, timeStr);
        updateScheduleConflictUI();
      }
    });
  });

  scheduleTempToggle.addEventListener('change', () => {
    const enabled = scheduleTempToggle.checked;
    scheduleTempFields.hidden = !enabled;
    if (enabled) {
      const selectedDay = Number(scheduleForm.querySelector('input[name="scheduleDay"]:checked')?.value || 1);
      const fallbackDate = scheduleRecurringToggle.checked
        ? getNextDateForIsoDay(selectedDay)
        : (scheduleSpecificDateInput.value || localDateString());
      if (!scheduleTempOrigDateInput.value) {
        setScheduleDateField(scheduleTempOrigDateInput, scheduleTempOrigDateValue, scheduleTempOrigDateTrigger, fallbackDate);
      }
      if (!scheduleTempTargetDateInput.value) {
        setScheduleDateField(scheduleTempTargetDateInput, scheduleTempTargetDateValue, scheduleTempTargetDateTrigger, scheduleTempOrigDateInput.value || fallbackDate);
      }
      if (!scheduleTempStartInput.value) {
        setScheduleTimeField(scheduleTempStartInput, scheduleTempStartValue, scheduleTempStartTrigger, scheduleStartTimeInput.value || '08:00');
      }
      if (!scheduleTempEndInput.value) {
        setScheduleTimeField(scheduleTempEndInput, scheduleTempEndValue, scheduleTempEndTrigger, scheduleEndTimeInput.value || '09:40');
      }
    }
    updateScheduleConflictUI();
  });

  scheduleTempOrigDateTrigger.addEventListener('click', () => {
    openDatePicker({
      selectedValue: scheduleTempOrigDateInput.value || localDateString(),
      triggerEl: scheduleTempOrigDateTrigger,
      allowClear: false,
      onSelect: (dateStr) => {
        if (!dateStr) return;
        setScheduleDateField(scheduleTempOrigDateInput, scheduleTempOrigDateValue, scheduleTempOrigDateTrigger, dateStr);
        if (!scheduleTempTargetDateInput.value) {
          setScheduleDateField(scheduleTempTargetDateInput, scheduleTempTargetDateValue, scheduleTempTargetDateTrigger, dateStr);
        }
        updateScheduleConflictUI();
      }
    });
  });

  scheduleTempTargetDateTrigger.addEventListener('click', () => {
    openDatePicker({
      selectedValue: scheduleTempTargetDateInput.value || scheduleTempOrigDateInput.value || localDateString(),
      triggerEl: scheduleTempTargetDateTrigger,
      allowClear: false,
      onSelect: (dateStr) => {
        if (!dateStr) return;
        setScheduleDateField(scheduleTempTargetDateInput, scheduleTempTargetDateValue, scheduleTempTargetDateTrigger, dateStr);
        updateScheduleConflictUI();
      }
    });
  });

  scheduleTempStartTrigger.addEventListener('click', () => {
    openTimePicker({
      selectedValue: scheduleTempStartInput.value || scheduleStartTimeInput.value || '08:00',
      triggerEl: scheduleTempStartTrigger,
      allowClear: false,
      onSelect: (timeStr) => {
        if (!timeStr) return;
        setScheduleTimeField(scheduleTempStartInput, scheduleTempStartValue, scheduleTempStartTrigger, timeStr);
        updateScheduleConflictUI();
      }
    });
  });

  scheduleTempEndTrigger.addEventListener('click', () => {
    openTimePicker({
      selectedValue: scheduleTempEndInput.value || scheduleEndTimeInput.value || '09:40',
      triggerEl: scheduleTempEndTrigger,
      allowClear: false,
      onSelect: (timeStr) => {
        if (!timeStr) return;
        setScheduleTimeField(scheduleTempEndInput, scheduleTempEndValue, scheduleTempEndTrigger, timeStr);
        updateScheduleConflictUI();
      }
    });
  });

  document.getElementById('cancelDeleteSchedule').addEventListener('click', () => closeDialog(deleteScheduleDialog));
  document.getElementById('confirmDeleteSchedule').addEventListener('click', confirmScheduleDelete);
  registerDialogDismiss(deleteScheduleDialog, () => {
    pendingDeleteScheduleId = null;
    pendingDeleteScheduleRow = null;
  });

  /* Delete Confirmation Dialog */
  document.getElementById('cancelDelete').addEventListener('click', () => closeDialog(deleteDialog));
  document.getElementById('confirmDelete').addEventListener('click', confirmTaskDelete);
  registerDialogDismiss(deleteDialog, () => {
    pendingDeleteId = null;
  });

  window.addEventListener('hashchange', renderRoute);
}

function initializeRoute() {
  if (!getRouteFromHash()) {
    history.replaceState(null, '', '#/home');
  }
  renderRoute();
}

function getRouteFromHash() {
  const route = location.hash.replace(/^#\/?/, '');
  return Object.prototype.hasOwnProperty.call(routeTitles, route) ? route : null;
}

function renderRoute() {
  const route = getRouteFromHash();
  if (!route) {
    history.replaceState(null, '', '#/home');
    return renderRoute();
  }

  currentRoute = route;
  closeTaskActions();
  closePopover(activePopover, true);

  if (cachedTaskIndexDate && cachedTaskIndexDate !== localDateString()) {
    invalidatePages('home', 'tasks', 'schedule', 'calendar');
  }
  if (route === 'schedule' || dirtyPages.has(route)) {
    renderPage(route);
  } else if (route === 'home') {
    renderHomeSchedules();
  }

  document.querySelectorAll('.page-view').forEach((page) => {
    const isActive = page.dataset.page === route;
    page.hidden = !isActive;
    page.classList.remove('page-enter');
    if (isActive) {
      void page.offsetWidth;
      page.classList.add('page-enter');
    }
  });

  document.querySelectorAll('.nav-item[data-route]').forEach((item) => {
    const isActive = item.dataset.route === route;
    item.classList.toggle('is-active', isActive);
    if (isActive) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  });

  document.title = `${routeTitles[route]} · Pengingat Tugas`;
  if (window.scrollY > 0) window.scrollTo(0, 0);
}

function openTaskForm(task = null) {
  taskForm.reset();
  taskInput.classList.remove('is-invalid');
  taskInputError.hidden = true;
  subjectPickerError.hidden = true;
  subjectPickerTrigger.classList.remove('is-invalid');

  editingTaskId = task ? task.id : null;
  document.getElementById('dialogEyebrow').textContent = task ? 'Ubah rencana' : 'Rencana baru';
  document.getElementById('dialogTitle').textContent = task ? 'Edit tugas' : 'Tugas baru';
  taskForm.querySelector('.save-button span').textContent = task ? 'Simpan perubahan' : 'Simpan tugas';

  if (task) {
    const linkedSubject = resolveTaskSubject(task);
    taskInput.value = task.text || '';
    descriptionInput.value = task.description || '';
    subjectIdInput.value = linkedSubject ? linkedSubject.id : (task.subjectId || '');
    subjectInput.value = linkedSubject ? linkedSubject.name : (task.subject || '');
    deadlineInput.value = task.deadline || '';
    deadlineTimeInput.value = task.deadlineTime || '';
    const priority = taskForm.querySelector(`input[name="priority"][value="${task.priority || 'medium'}"]`);
    if (priority) priority.checked = true;
    taskStatusRow.hidden = false;
    taskCompletedToggle.checked = Boolean(task.completed);
    taskStatusHint.textContent = task.completed ? 'Tugas ditandai selesai' : 'Tugas masih aktif dikerjakan';
  } else {
    taskForm.querySelector('input[name="priority"][value="medium"]').checked = true;
    subjectIdInput.value = '';
    subjectInput.value = '';
    deadlineInput.value = currentRoute === 'calendar' ? selectedCalendarDate : '';
    deadlineTimeInput.value = '';
    taskStatusRow.hidden = true;
    taskCompletedToggle.checked = false;
  }

  updateSubjectPickerValue();
  updateDeadlineTriggerUI();
  updateDeadlineTimeUI();
  openDialog(taskDialog, null, () => {
    if (!isMobileViewport()) {
      taskInput.focus({ preventScroll: true });
    }
  });
}

function resetTaskForm() {
  taskForm.reset();
  taskInput.classList.remove('is-invalid');
  taskInputError.hidden = true;
  subjectPickerError.hidden = true;
  subjectPickerTrigger.classList.remove('is-invalid');
  subjectIdInput.value = '';
  subjectInput.value = '';
  deadlineInput.value = '';
  deadlineTimeInput.value = '';
  taskStatusRow.hidden = true;
  taskCompletedToggle.checked = false;
  updateSubjectPickerValue();
  updateDeadlineTriggerUI();
  updateDeadlineTimeUI();
  editingTaskId = null;
  document.getElementById('dialogEyebrow').textContent = 'Rencana baru';
  document.getElementById('dialogTitle').textContent = 'Tugas baru';
  taskForm.querySelector('.save-button span').textContent = 'Simpan tugas';
}

function handleTaskSubmit(event) {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) {
    taskInput.classList.remove('is-invalid');
    void taskInput.offsetWidth;
    taskInput.classList.add('is-invalid');
    taskInputError.hidden = false;
    taskInput.focus();
    return;
  }

  taskInput.classList.remove('is-invalid');
  taskInputError.hidden = true;

  const linkedSubject = getSubjectById(subjectIdInput.value) || getSubjectByName(subjectInput.value);
  const resolvedSubjectId = linkedSubject ? linkedSubject.id : '';
  const resolvedSubjectName = linkedSubject ? linkedSubject.name : subjectInput.value.trim();
  const editingExistingTask = editingTaskId !== null ? findTaskById(editingTaskId) : null;
  const allowUnassignedLegacyEdit = Boolean(editingExistingTask && !editingExistingTask.subjectId && !editingExistingTask.subject);

  if (!resolvedSubjectId && !resolvedSubjectName && !allowUnassignedLegacyEdit) {
    subjectPickerError.hidden = false;
    subjectPickerTrigger.classList.remove('is-invalid');
    void subjectPickerTrigger.offsetWidth;
    subjectPickerTrigger.classList.add('is-invalid');
    openSubjectPicker();
    return;
  }

  const priority = taskForm.querySelector('input[name="priority"]:checked').value;
  const taskData = {
    text,
    description: descriptionInput.value.trim(),
    subjectId: resolvedSubjectId,
    subject: resolvedSubjectName,
    priority,
    deadline: deadlineInput.value,
    deadlineTime: deadlineTimeInput.value
  };

  if (editingTaskId !== null) {
    const task = editingExistingTask;
    if (!task) {
      closeDialog(taskDialog);
      showToast('Tugas tidak ditemukan.', 'danger');
      return;
    }
    Object.assign(task, taskData, { completed: taskCompletedToggle.checked });
    saveTasks();
    invalidatePages('home', 'tasks', 'calendar', 'progress', 'settings');
    closeDialog(taskDialog, null, () => {
      syncActivePage();
      showToast('Perubahan tugas disimpan.', 'success');
    });
    return;
  }

  tasks.unshift({
    id: Date.now(),
    semesterId: activeSemesterId,
    ...taskData,
    completed: false,
    createdAt: new Date().toISOString()
  });
  saveTasks();
  invalidatePages('home', 'tasks', 'calendar', 'progress', 'settings');
  activeFilter = 'all';
  searchQuery = '';
  selectedSubject = '';
  taskSearchInput.value = '';
  clearTaskSearchBtn.hidden = true;
  updateSubjectFilterUI();
  updateFilterButtons();
  closeDialog(taskDialog, null, () => {
    syncActivePage();
    showToast('Tugas ditambahkan.', 'success');
  });
}

function findTaskById(taskId) {
  return tasks.find((task) => String(task.id) === String(taskId));
}

function handleTaskListClick(event) {
  const wrapper = event.target.closest('.task-swipe');
  if (!wrapper) {
    closeTaskActions();
    return;
  }

  const actionButton = event.target.closest('[data-task-action]');
  if (!actionButton) {
    closeTaskActions();
    return;
  }

  if (actionButton.dataset.taskAction === 'menu') {
    event.stopPropagation();
    openTaskContextMenu(actionButton.dataset.taskId, actionButton, actionButton);
    return;
  }

  handleTaskAction(actionButton.dataset.taskAction, actionButton.dataset.taskId);
}

function handleTaskAction(action, taskId) {
  const task = findTaskById(taskId);
  if (!task) return;
  closeTaskActions();

  if (action === 'complete') {
    toggleComplete(task.id);
  } else if (action === 'edit') {
    openTaskForm(task);
  } else if (action === 'delete') {
    requestDelete(task.id);
  }
}

function handleTouchStart(event) {
  const wrapper = event.target.closest('.task-swipe');
  if (!wrapper || event.touches.length !== 1) {
    touchStart = null;
    return;
  }
  touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY, wrapper };
}

function handleTouchEnd(event) {
  if (!touchStart || !event.changedTouches.length) return;
  const deltaX = event.changedTouches[0].clientX - touchStart.x;
  const deltaY = event.changedTouches[0].clientY - touchStart.y;
  const wrapper = touchStart.wrapper;
  touchStart = null;
  if (Math.abs(deltaX) < 48 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) return;

  closeTaskActions();
  closePopover(activePopover, true);
  wrapper.classList.add(deltaX > 0 ? 'is-edit-open' : 'is-delete-open');
}

function closeTaskActions() {
  document.querySelectorAll('.task-swipe.is-edit-open, .task-swipe.is-delete-open').forEach((wrapper) => {
    wrapper.classList.remove('is-edit-open', 'is-delete-open');
  });
}

function requestDelete(taskId) {
  const task = findTaskById(taskId);
  if (!task) return;
  pendingDeleteId = task.id;
  document.getElementById('deleteTaskName').textContent = task.text;
  openDialog(deleteDialog);
}

function confirmTaskDelete() {
  if (pendingDeleteId === null) return;
  const taskId = pendingDeleteId;
  const originalCount = tasks.length;
  tasks = tasks.filter((task) => String(task.id) !== String(taskId));
  if (tasks.length === originalCount) {
    closeDialog(deleteDialog);
    return;
  }
  saveTasks();
  invalidatePages('home', 'tasks', 'calendar', 'progress', 'settings');
  triggerHaptic(10);
  closeDialog(deleteDialog, null, () => {
    syncActivePage();
    showToast('Tugas dihapus.', 'danger');
  });
}

function deleteTask(taskId) {
  const originalCount = tasks.length;
  tasks = tasks.filter((task) => String(task.id) !== String(taskId));
  if (tasks.length === originalCount) return;
  triggerHaptic(10);
  render();
  showToast('Tugas dihapus.', 'danger');
}

function toggleComplete(taskId) {
  const task = findTaskById(taskId);
  if (!task) return;
  task.completed = !task.completed;
  completionAnimationTaskId = task.id;
  triggerHaptic(8);
  render();
  const idx = getTaskIndex();
  const allComplete = idx.totalCount > 0 && idx.pendingCount === 0;
  showToast(
    task.completed
      ? allComplete ? 'Semua tugas selesai.' : 'Tugas selesai.'
      : 'Tugas dikembalikan.',
    task.completed ? 'success' : 'info'
  );
}

function updateFilterButtons() {
  document.querySelectorAll('.filter-chip').forEach((button) => {
    const isActive = button.dataset.filter === activeFilter;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
}

function sortByDeadline(taskList) {
  return [...taskList].sort((first, second) => {
    const firstValue = `${first.deadline || '9999-12-31'}T${first.deadlineTime || '23:59'}`;
    const secondValue = `${second.deadline || '9999-12-31'}T${second.deadlineTime || '23:59'}`;
    return firstValue.localeCompare(secondValue);
  });
}

function renderHome() {
  const index = getTaskIndex();
  const total = index.totalCount;
  const completed = index.completedCount;
  const pending = index.pendingCount;
  const percent = total ? Math.round((completed / total) * 100) : 0;

  animateCount(document.getElementById('homeTotal'), total);
  animateCount(document.getElementById('homePending'), pending);
  animateCount(document.getElementById('homeCompleted'), completed);
  animateCount(document.getElementById('homePercent'), percent, '%');
  document.getElementById('homeProgressFill').style.width = `${percent}%`;
  document.getElementById('homeProgressBar').setAttribute('aria-valuenow', String(percent));

  const today = index.todayStr;
  const nearestTask = index.sortedPendingWithDeadline[0];
  const todayRaw = index.byDate.get(today);
  const todayTasks = todayRaw ? sortByDeadline(todayRaw.filter((task) => !task.completed)) : [];
  const homeTodayTasks = document.getElementById('homeTodayTasks');

  if (todayTasks.length) {
    const shouldStagger = currentRoute === 'home' && !hasStaggeredTaskList;
    const fragment = document.createDocumentFragment();
    const visibleCount = Math.min(todayTasks.length, 3);
    for (let i = 0; i < visibleCount; i += 1) {
      fragment.appendChild(createTaskElement(todayTasks[i], true, shouldStagger ? i : null, today));
    }
    homeTodayTasks.replaceChildren(fragment);
    if (shouldStagger) hasStaggeredTaskList = true;
  } else {
    homeTodayTasks.replaceChildren(
      createEmptyState('Tidak ada tugas hari ini', 'Tugas dengan deadline hari ini akan muncul di sini.', 'sun')
    );
  }

  const nearestContainer = document.getElementById('nearestDeadline');
  if (nearestTask) {
    const item = document.createElement('div');
    item.className = 'nearest-task';
    const icon = document.createElement('span');
    icon.className = 'nearest-icon';
    icon.appendChild(createIcon(nearestTask.deadline < today ? 'alarm-clock' : 'calendar-clock'));
    const copy = document.createElement('div');
    copy.className = 'nearest-copy';
    const title = document.createElement('p');
    title.className = 'nearest-title';
    title.textContent = nearestTask.deadline === today ? 'Deadline hari ini' : nearestTask.text;
    const meta = document.createElement('p');
    meta.className = 'nearest-meta';
    const relative = nearestTask.deadline < today ? 'Terlambat' : nearestTask.deadline === today ? 'Hari ini' : '';
    const detail = nearestTask.deadline === today ? getTaskSubjectName(nearestTask) : '';
    meta.textContent = [relative, formatDeadline(nearestTask.deadline, nearestTask.deadlineTime), detail].filter(Boolean).join(' · ');
    copy.append(title, meta);
    item.append(icon, copy);
    nearestContainer.replaceChildren(item);
  } else {
    const empty = document.createElement('div');
    empty.className = 'nearest-empty';
    empty.textContent = 'Belum ada deadline aktif.';
    nearestContainer.replaceChildren(empty);
  }

  renderHomeSchedules();
}

function getTodayNearestSchedules(now = new Date(), limit = 3) {
  const todayStr = localDateString(now);
  const todaySessions = getEffectiveSchedulesForDate(now);
  if (todaySessions.length <= limit) return { totalToday: todaySessions.length, visible: todaySessions };

  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const activeOrUpcoming = [];
  const finished = [];

  for (let i = 0; i < todaySessions.length; i += 1) {
    const item = todaySessions[i];
    const endMin = parseTimeToMinutes(item.endTime);
    if (item.status !== 'cancelled' && nowMinutes >= endMin) {
      finished.push(item);
    } else {
      activeOrUpcoming.push(item);
    }
  }

  let selected = activeOrUpcoming.slice(0, limit);
  if (selected.length < limit && finished.length) {
    const needed = limit - selected.length;
    selected = [...finished.slice(-needed), ...selected];
  }
  selected.sort((a, b) => parseTimeToMinutes(a.startTime) - parseTimeToMinutes(b.startTime));
  return { totalToday: todaySessions.length, visible: selected, todayStr };
}

function renderHomeSchedules(now = new Date()) {
  const container = document.getElementById('homeTodaySchedules');
  const countPill = document.getElementById('homeScheduleCount');
  if (!container || !countPill) return;

  const todayStr = localDateString(now);
  const nextOccurrence = findNextScheduleOccurrence(now);
  const { totalToday, visible } = getTodayNearestSchedules(now, 3);

  countPill.textContent = totalToday === 0
    ? 'Hari bebas'
    : totalToday > visible.length
      ? `${visible.length} dari ${totalToday} kelas`
      : `${totalToday} kelas`;

  if (!visible.length) {
    const empty = document.createElement('div');
    empty.className = 'home-schedule-empty';
    const strong = document.createElement('strong');
    strong.textContent = 'Tidak ada jadwal kuliah hari ini';
    const copy = document.createElement('p');
    if (nextOccurrence) {
      const nextDayLabel = nextOccurrence.dayOffset === 1
        ? 'Besok'
        : scheduleDayFullNames[getIsoDayOfWeek(nextOccurrence.date) - 1];
      copy.textContent = `Jadwal berikutnya: ${nextOccurrence.item.subject} · ${nextDayLabel}, ${formatClock(nextOccurrence.item.startTime)}.`;
    } else {
      copy.textContent = 'Tambahkan jadwal perkuliahan melalui menu Pengaturan.';
    }
    empty.append(strong, copy);
    container.replaceChildren(empty);
    return;
  }

  const fragment = document.createDocumentFragment();
  for (let i = 0; i < visible.length; i += 1) {
    const item = visible[i];
    const statusInfo = getSessionStatusInfo(item, todayStr, now, nextOccurrence);
    const subjectRec = resolveScheduleSubject(item);
    const subjectColor = item.subjectColor || subjectRec?.color || '#2563eb';
    const lecturerText = item.lecturer || subjectRec?.lecturer || 'Dosen belum diatur';
    const roomText = item.room || 'Ruangan belum diatur';

    const card = document.createElement('a');
    card.className = 'home-schedule-item';
    card.href = '#/schedule';
    card.style.setProperty('--subject-color', subjectColor);
    if (statusInfo.isOngoing) card.classList.add('is-ongoing-session');
    else if (statusInfo.isNext) card.classList.add('is-next-session');
    else if (statusInfo.isFinished) card.classList.add('is-finished-session');

    const top = document.createElement('div');
    top.className = 'home-schedule-top';

    const timeEl = document.createElement('span');
    timeEl.className = 'home-schedule-time';
    timeEl.append(createIcon('clock'), document.createTextNode(`${formatClock(item.startTime)} – ${formatClock(item.endTime)}`));

    const statusBadge = document.createElement('span');
    statusBadge.className = `schedule-status-badge schedule-status--${statusInfo.key}`;
    statusBadge.textContent = statusInfo.label;

    top.append(timeEl, statusBadge);

    const title = document.createElement('h3');
    title.className = 'home-schedule-title';
    title.textContent = item.subject;

    const meta = document.createElement('div');
    meta.className = 'home-schedule-meta';

    const lecturerEl = document.createElement('span');
    lecturerEl.className = 'schedule-meta-item';
    lecturerEl.append(createIcon('user'), document.createTextNode(lecturerText));

    const roomEl = document.createElement('span');
    roomEl.className = 'schedule-meta-item';
    roomEl.append(createIcon('map-pin'), document.createTextNode(roomText));

    meta.append(lecturerEl, roomEl);
    card.append(top, title, meta);
    fragment.appendChild(card);
  }
  container.replaceChildren(fragment);
}

function renderTasksPage() {
  const index = getTaskIndex();
  const today = index.todayStr;
  const query = searchQuery;
  const activeTasks = getTasksForSemester(activeSemesterId);

  const filtered = [];
  for (let i = 0; i < activeTasks.length; i += 1) {
    const task = activeTasks[i];
    const subjectRec = resolveTaskSubject(task);
    const taskSubjectId = subjectRec ? subjectRec.id : '';
    const taskSubjectName = subjectRec ? subjectRec.name : (task.subject || '');

    if (query) {
      const matchesText =
        String(task.text || '').toLocaleLowerCase('id-ID').includes(query) ||
        String(taskSubjectName).toLocaleLowerCase('id-ID').includes(query) ||
        String(subjectRec?.code || '').toLocaleLowerCase('id-ID').includes(query) ||
        String(task.description || '').toLocaleLowerCase('id-ID').includes(query);
      if (!matchesText) continue;
    }

    if (selectedSubject) {
      const matchesSubject = selectedSubject === '__unassigned__'
        ? !taskSubjectId
        : (taskSubjectId === selectedSubject || taskSubjectName === selectedSubject);
      if (!matchesSubject) continue;
    }

    if (activeFilter === 'completed') {
      if (!task.completed) continue;
    } else if (task.completed) {
      if (activeFilter !== 'all' && activeFilter !== 'by-subject') continue;
    } else if (activeFilter === 'today') {
      if (!task.deadline || task.deadline > today) continue;
    } else if (activeFilter === 'upcoming') {
      if (!task.deadline || task.deadline <= today) continue;
    }

    filtered.push(task);
  }

  const groups = groupTasks(filtered, activeFilter, today);
  const list = document.getElementById('taskListContainer');
  const count = filtered.length;
  document.getElementById('visibleTaskCount').textContent = `${count} tugas`;

  if (!groups.length) {
    const message = searchQuery || selectedSubject
      ? 'Coba ubah kata kunci atau filter.'
      : activeFilter === 'completed' ? 'Tugas selesai akan muncul di sini.' : 'Tambahkan tugas untuk mulai mengatur rencana.';
    list.replaceChildren(createEmptyState('Tidak ada tugas', message, 'notebook-pen'));
    return;
  }

  const shouldStagger = currentRoute === 'tasks' && !hasStaggeredTaskList;
  let staggerIndex = 0;
  const fragment = document.createDocumentFragment();

  for (let g = 0; g < groups.length; g += 1) {
    const group = groups[g];
    const section = document.createElement('section');
    section.className = 'task-group';
    const heading = document.createElement('h2');
    heading.className = 'group-heading';
    const title = document.createElement('span');
    title.className = 'group-heading-title';
    if (group.color) {
      const dot = document.createElement('span');
      dot.className = 'subject-color-dot';
      dot.style.setProperty('--subject-color', group.color);
      dot.setAttribute('aria-hidden', 'true');
      title.appendChild(dot);
    }
    title.appendChild(document.createTextNode(group.label));
    const groupCount = document.createElement('small');
    groupCount.textContent = String(group.tasks.length);
    heading.append(title, groupCount);
    section.appendChild(heading);

    for (let t = 0; t < group.tasks.length; t += 1) {
      const idx = staggerIndex++;
      section.appendChild(createTaskElement(group.tasks[t], false, shouldStagger ? idx : null, today));
    }
    fragment.appendChild(section);
  }

  list.replaceChildren(fragment);
  if (shouldStagger) hasStaggeredTaskList = true;
}

function groupTasks(taskList, filter, today = localDateString()) {
  if (filter === 'by-subject') {
    const bucketsById = new Map();
    const legacyByName = new Map();
    const unassigned = [];

    for (let i = 0; i < taskList.length; i += 1) {
      const task = taskList[i];
      const subjectRec = resolveTaskSubject(task);
      if (subjectRec) {
        let bucket = bucketsById.get(subjectRec.id);
        if (!bucket) {
          bucket = [];
          bucketsById.set(subjectRec.id, bucket);
        }
        bucket.push(task);
      } else if (task.subject) {
        let bucket = legacyByName.get(task.subject);
        if (!bucket) {
          bucket = [];
          legacyByName.set(task.subject, bucket);
        }
        bucket.push(task);
      } else {
        unassigned.push(task);
      }
    }

    const sortBucket = (list) => [
      ...sortByDeadline(list.filter((t) => !t.completed)),
      ...list.filter((t) => t.completed)
    ];

    const groups = [];
    const activeSubjects = getSubjectsForSemester(activeSemesterId);
    for (let i = 0; i < activeSubjects.length; i += 1) {
      const subject = activeSubjects[i];
      const bucket = bucketsById.get(subject.id);
      if (bucket && bucket.length) {
        const label = subject.code ? `${subject.code} · ${subject.name}` : subject.name;
        groups.push({ label, color: subject.color, tasks: sortBucket(bucket) });
      }
    }
    legacyByName.forEach((bucket, name) => {
      if (bucket.length) groups.push({ label: name, color: '', tasks: sortBucket(bucket) });
    });
    if (unassigned.length) {
      groups.push({ label: 'Tanpa mata kuliah', color: '', tasks: sortBucket(unassigned) });
    }
    return groups;
  }

  const pending = [];
  const completed = [];
  for (let i = 0; i < taskList.length; i += 1) {
    if (taskList[i].completed) completed.push(taskList[i]);
    else pending.push(taskList[i]);
  }

  let groups;
  if (filter === 'today') {
    groups = [{ label: 'Hari ini', tasks: sortByDeadline(pending) }];
  } else if (filter === 'upcoming') {
    groups = [{ label: 'Mendatang', tasks: sortByDeadline(pending) }];
  } else if (filter === 'completed') {
    groups = [{ label: 'Selesai', tasks: completed }];
  } else {
    groups = [
      { label: 'Hari ini & terlambat', tasks: sortByDeadline(pending.filter((task) => task.deadline && task.deadline <= today)) },
      { label: 'Mendatang', tasks: sortByDeadline(pending.filter((task) => task.deadline && task.deadline > today)) },
      { label: 'Tanpa deadline', tasks: pending.filter((task) => !task.deadline) },
      { label: 'Selesai', tasks: completed }
    ];
  }
  return groups.filter((group) => group.tasks.length);
}

function createTaskElement(task, compact = false, staggerIndex = null, today = localDateString()) {
  const wrapper = document.createElement('div');
  wrapper.className = 'task-swipe';
  wrapper.dataset.taskId = String(task.id);
  if (staggerIndex !== null) {
    wrapper.classList.add('task-appear');
    wrapper.style.setProperty('--stagger-delay', `${Math.min(staggerIndex, 5) * 24}ms`);
  }

  const swipeActions = document.createElement('div');
  swipeActions.className = 'swipe-actions';
  const editAction = makeButton('swipe-edit', 'Edit', 'pencil', 'edit', task.id);
  editAction.appendChild(document.createTextNode('Edit'));
  const deleteAction = makeButton('swipe-delete', 'Hapus', 'trash-2', 'delete', task.id);
  deleteAction.appendChild(document.createTextNode('Hapus'));
  swipeActions.append(editAction, deleteAction);

  const card = document.createElement('article');
  const taskWasJustToggled = String(task.id) === String(completionAnimationTaskId);
  const completionClass = taskWasJustToggled ? (task.completed ? ' is-completing' : ' is-unchecking') : '';
  card.className = `task-card${task.completed ? ' is-completed' : ''}${completionClass}${compact ? ' compact-task-card' : ''}`;
  const checkbox = makeButton('task-check', task.completed ? 'Tandai belum selesai' : 'Tandai selesai', 'check', 'complete', task.id);
  const copy = document.createElement('div');
  copy.className = 'task-copy';
  const title = document.createElement('p');
  title.className = 'task-title';
  title.textContent = task.text || '';
  copy.appendChild(title);

  if (!compact && task.description) {
    const description = document.createElement('p');
    description.className = 'task-description';
    description.textContent = task.description;
    copy.appendChild(description);
  }

  const meta = document.createElement('div');
  meta.className = 'task-meta';
  const subject = document.createElement('span');
  subject.className = 'task-tag';
  const subjectRec = resolveTaskSubject(task);
  const subjectColor = subjectRec?.color || '';
  const subjectLabel = subjectRec ? subjectRec.name : (task.subject || 'Tanpa mata kuliah');
  if (subjectColor) {
    const colorDot = document.createElement('span');
    colorDot.className = 'subject-color-dot';
    colorDot.style.setProperty('--subject-color', subjectColor);
    colorDot.setAttribute('aria-hidden', 'true');
    subject.appendChild(colorDot);
  }
  subject.appendChild(document.createTextNode(subjectLabel));
  meta.appendChild(subject);

  if (task.deadline || task.deadlineTime) {
    const deadline = document.createElement('span');
    deadline.className = 'task-tag task-deadline';
    deadline.appendChild(createIcon('calendar-clock'));
    deadline.appendChild(document.createTextNode(formatDeadline(task.deadline, task.deadlineTime)));
    if (task.deadline && task.deadline < today) deadline.classList.add('is-overdue');
    else if (task.deadline === today) deadline.classList.add('is-today');
    meta.appendChild(deadline);
  }

  const priorityKey = Object.prototype.hasOwnProperty.call(priorityLabels, task.priority) ? task.priority : 'medium';
  const priority = document.createElement('span');
  priority.className = `task-tag priority-tag priority-${priorityKey}`;
  priority.textContent = priorityLabels[priorityKey];
  meta.appendChild(priority);

  const status = document.createElement('span');
  status.className = `task-tag status-tag ${task.completed ? 'status-complete' : 'status-pending'}`;
  status.textContent = task.completed ? 'Selesai' : 'Aktif';
  meta.appendChild(status);
  copy.appendChild(meta);

  const menuButton = makeButton('task-more', 'Tindakan tugas', 'ellipsis', 'menu', task.id);
  menuButton.setAttribute('aria-haspopup', 'menu');
  menuButton.setAttribute('aria-expanded', 'false');

  card.append(checkbox, copy, menuButton);
  wrapper.append(swipeActions, card);
  return wrapper;
}

function createEmptyState(titleText, messageText, iconName) {
  const empty = document.createElement('div');
  empty.className = 'empty-state';
  empty.appendChild(createIcon(iconName));
  const title = document.createElement('strong');
  title.textContent = titleText;
  const message = document.createElement('p');
  message.textContent = messageText;
  empty.append(title, message);
  return empty;
}

function renderCalendar() {
  const index = getTaskIndex();
  const today = index.todayStr;
  const year = calendarMonth.getFullYear();
  const month = calendarMonth.getMonth();
  const monthKey = `${year}-${month}`;
  document.getElementById('calendarMonthLabel').textContent = monthYearFormatter.format(calendarMonth);

  if (calRenderedMonthKey === monthKey && calRenderedTasksVersion === tasksVersion && calRenderedSemesterId === activeSemesterId) {
    const nextTodayBtn = calDayButtonsByDate.get(today) || null;
    if (calTodayDateBtn !== nextTodayBtn) {
      if (calTodayDateBtn) calTodayDateBtn.classList.remove('is-today');
      if (nextTodayBtn) nextTodayBtn.classList.add('is-today');
      calTodayDateBtn = nextTodayBtn;
    }
    const nextSelectedBtn = calDayButtonsByDate.get(selectedCalendarDate) || null;
    if (calSelectedDateBtn !== nextSelectedBtn) {
      if (calSelectedDateBtn) {
        calSelectedDateBtn.classList.remove('is-selected');
        calSelectedDateBtn.setAttribute('aria-pressed', 'false');
      }
      if (nextSelectedBtn) {
        nextSelectedBtn.classList.add('is-selected');
        nextSelectedBtn.setAttribute('aria-pressed', 'true');
      }
      calSelectedDateBtn = nextSelectedBtn;
    }
  } else {
    const gridFrag = document.createDocumentFragment();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
    calDayButtonsByDate = new Map();
    calSelectedDateBtn = null;
    calTodayDateBtn = null;

    for (let blank = 0; blank < firstWeekday; blank += 1) {
      const emptyDay = document.createElement('span');
      emptyDay.className = 'calendar-day is-outside';
      emptyDay.setAttribute('aria-hidden', 'true');
      gridFrag.appendChild(emptyDay);
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const date = new Date(year, month, day);
      const dateString = localDateString(date);
      const dayTasks = index.byDate.get(dateString);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'calendar-day';
      button.dataset.calendarDate = dateString;
      button.setAttribute('aria-pressed', String(dateString === selectedCalendarDate));
      button.setAttribute('aria-label', `${getCachedDateAriaLabel(dateString, date)}${dayTasks?.length ? `, ${dayTasks.length} tugas` : ''}`);
      if (dateString === today) {
        button.classList.add('is-today');
        calTodayDateBtn = button;
      }
      if (dateString === selectedCalendarDate) {
        button.classList.add('is-selected');
        calSelectedDateBtn = button;
      }
      const number = document.createElement('span');
      number.textContent = String(day);
      button.appendChild(number);
      if (dayTasks?.length) {
        const dot = document.createElement('span');
        dot.className = 'calendar-dot';
        dot.setAttribute('aria-hidden', 'true');
        button.appendChild(dot);
      }
      calDayButtonsByDate.set(dateString, button);
      gridFrag.appendChild(button);
    }
    calendarGrid.replaceChildren(gridFrag);
    calRenderedMonthKey = monthKey;
    calRenderedTasksVersion = tasksVersion;
    calRenderedSemesterId = activeSemesterId;
  }

  const selectedDate = parseLocalDate(selectedCalendarDate);
  document.getElementById('selectedDateTitle').textContent = selectedAgendaFormatter.format(selectedDate);
  const selectedRaw = index.byDate.get(selectedCalendarDate);
  const selectedTasks = selectedRaw ? sortByDeadline(selectedRaw) : [];
  document.getElementById('calendarTaskCount').textContent = `${selectedTasks.length} tugas`;
  const selectedTaskList = document.getElementById('calendarTasks');

  if (selectedTasks.length) {
    const shouldStagger = currentRoute === 'calendar' && !hasStaggeredTaskList;
    const listFrag = document.createDocumentFragment();
    for (let i = 0; i < selectedTasks.length; i += 1) {
      listFrag.appendChild(createTaskElement(selectedTasks[i], false, shouldStagger ? i : null, today));
    }
    selectedTaskList.replaceChildren(listFrag);
    if (shouldStagger) hasStaggeredTaskList = true;
  } else {
    selectedTaskList.replaceChildren(
      createEmptyState('Tidak ada tugas', 'Tidak ada deadline pada tanggal ini.', 'calendar-days')
    );
  }
}

function handleCalendarDateClick(event) {
  const button = event.target.closest('[data-calendar-date]');
  if (!button) return;
  selectedCalendarDate = button.dataset.calendarDate;
  renderCalendar();
}

function changeCalendarMonth(offset) {
  calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + offset, 1);
  selectedCalendarDate = localDateString(calendarMonth);
  renderCalendar();
}

/* Schedule Page (Jadwal Perkuliahan) */
function getStartOfWeek(date) {
  const dayOffset = (date.getDay() + 6) % 7;
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() - dayOffset);
}

function getIsoDayOfWeek(date) {
  return ((date.getDay() + 6) % 7) + 1;
}

function parseTimeToMinutes(timeStr) {
  if (!timeStr || typeof timeStr !== 'string') return 0;
  const [hours = 0, minutes = 0] = timeStr.split(':').map(Number);
  return (Number.isFinite(hours) ? hours : 0) * 60 + (Number.isFinite(minutes) ? minutes : 0);
}

function formatClock(timeStr) {
  return String(timeStr || '00:00').replace(':', '.');
}

function formatDuration(startTime, endTime) {
  const diff = Math.max(0, parseTimeToMinutes(endTime) - parseTimeToMinutes(startTime));
  const hours = Math.floor(diff / 60);
  const mins = diff % 60;
  if (hours && mins) return `${hours}j ${mins}m`;
  if (hours) return `${hours} jam`;
  return `${mins} mnt`;
}

function formatCountdown(minutes, isOngoing = false) {
  const safeMins = Math.max(1, Math.round(minutes));
  const hours = Math.floor(safeMins / 60);
  const mins = safeMins % 60;
  const amount = hours && mins ? `${hours}j ${mins}m` : hours ? `${hours} jam` : `${mins} mnt`;
  return isOngoing ? `Sisa ${amount}` : `Mulai dalam ${amount}`;
}

function formatWeekRange(weekStart) {
  const weekEnd = addDays(weekStart, 6);
  const sameYear = weekStart.getFullYear() === weekEnd.getFullYear();
  const sameMonth = sameYear && weekStart.getMonth() === weekEnd.getMonth();
  if (sameMonth) {
    return `${weekStart.getDate()} – ${weekEnd.getDate()} ${shortMonthFormatter.format(weekEnd)} ${weekEnd.getFullYear()}`;
  }
  if (sameYear) {
    return `${weekStart.getDate()} ${shortMonthFormatter.format(weekStart)} – ${weekEnd.getDate()} ${shortMonthFormatter.format(weekEnd)} ${weekEnd.getFullYear()}`;
  }
  return `${weekStart.getDate()} ${shortMonthFormatter.format(weekStart)} ${weekStart.getFullYear()} – ${weekEnd.getDate()} ${shortMonthFormatter.format(weekEnd)} ${weekEnd.getFullYear()}`;
}

function getWeekDiff(weekStart, todayWeekStart) {
  const msPerDay = 24 * 60 * 60 * 1000;
  const startUtc = Date.UTC(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate());
  const todayUtc = Date.UTC(todayWeekStart.getFullYear(), todayWeekStart.getMonth(), todayWeekStart.getDate());
  return Math.round((startUtc - todayUtc) / (7 * msPerDay));
}

function getWeekBadgeLabel(weekDiff) {
  if (weekDiff === 0) return 'Minggu ini';
  if (weekDiff === 1) return 'Minggu depan';
  if (weekDiff === -1) return 'Minggu lalu';
  return weekDiff > 0 ? `+${weekDiff} minggu` : `${weekDiff} minggu`;
}

function getSchedulesForIsoDay(isoDay) {
  return schedules
    .filter((item) => item.recurring !== false && Number(item.dayOfWeek) === isoDay)
    .sort((a, b) => parseTimeToMinutes(a.startTime) - parseTimeToMinutes(b.startTime));
}

function minutesToTimeString(totalMinutes) {
  const clamped = Math.max(0, Math.min(23 * 60 + 59, Math.round(totalMinutes)));
  const hh = String(Math.floor(clamped / 60)).padStart(2, '0');
  const mm = String(clamped % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

function getNextDateForIsoDay(isoDay, fromDate = new Date()) {
  const currentIso = getIsoDayOfWeek(fromDate);
  const delta = (isoDay - currentIso + 7) % 7;
  return localDateString(addDays(fromDate, delta));
}

function timesOverlap(startA, endA, startB, endB) {
  const a1 = parseTimeToMinutes(startA);
  const a2 = parseTimeToMinutes(endA);
  const b1 = parseTimeToMinutes(startB);
  const b2 = parseTimeToMinutes(endB);
  return a1 < b2 && b1 < a2;
}

function getEffectiveSchedulesForDate(date, { excludeScheduleId = null, semesterId = activeSemesterId } = {}) {
  const dateStr = localDateString(date);
  const isoDay = getIsoDayOfWeek(date);
  const results = [];

  for (let i = 0; i < schedules.length; i += 1) {
    const item = schedules[i];
    if ((item.semesterId || activeSemesterId) !== semesterId) continue;
    if (excludeScheduleId && item.id === excludeScheduleId) continue;

    const subjectRec = resolveScheduleSubject(item);
    const resolvedSubject = subjectRec ? subjectRec.name : item.subject;
    const resolvedCode = subjectRec?.code || item.code || '';
    const resolvedLecturer = subjectRec?.lecturer || item.lecturer || '';
    const resolvedColor = subjectRec?.color || '';

    const tc = item.temporaryChange;
    if (tc && tc.originalDate && tc.targetDate) {
      if (tc.targetDate === dateStr) {
        const movedFromLabel = tc.originalDate !== tc.targetDate
          ? `Perubahan sementara (dari ${shortDateFormatter.format(parseLocalDate(tc.originalDate))})`
          : 'Perubahan jadwal sementara';
        const mergedNote = [movedFromLabel, tc.note].filter(Boolean).join(' · ');
        results.push({
          ...item,
          subject: resolvedSubject,
          code: resolvedCode,
          lecturer: resolvedLecturer,
          subjectColor: resolvedColor,
          startTime: tc.startTime || item.startTime,
          endTime: tc.endTime || item.endTime,
          room: tc.room || item.room,
          status: tc.status || 'rescheduled',
          note: mergedNote,
          isTemporaryOverride: true
        });
        continue;
      }
      if (tc.originalDate === dateStr && tc.targetDate !== dateStr) {
        // Class was temporarily moved to targetDate; omit from originalDate
        continue;
      }
    }

    const matchesRegular = item.recurring !== false && Number(item.dayOfWeek) === isoDay;
    const matchesOneTime = item.recurring === false && item.specificDate === dateStr;
    if (matchesRegular || matchesOneTime) {
      results.push({
        ...item,
        subject: resolvedSubject,
        code: resolvedCode,
        lecturer: resolvedLecturer,
        subjectColor: resolvedColor,
        isTemporaryOverride: false
      });
    }
  }

  return results.sort((a, b) => parseTimeToMinutes(a.startTime) - parseTimeToMinutes(b.startTime));
}

function findScheduleConflicts(candidate, excludeScheduleId = null) {
  const conflicts = [];
  if (!candidate) return conflicts;
  const scopeSemId = candidate.semesterId || getEffectiveViewingSemesterId();

  const validMainRange = parseTimeToMinutes(candidate.endTime) > parseTimeToMinutes(candidate.startTime);
  if (validMainRange && candidate.status !== 'cancelled') {
    for (let i = 0; i < schedules.length; i += 1) {
      const other = schedules[i];
      if ((other.semesterId || activeSemesterId) !== scopeSemId) continue;
      if (excludeScheduleId && other.id === excludeScheduleId) continue;
      if (other.status === 'cancelled') continue;

      let sameDayMatch = false;
      let dayLabel = '';

      if (candidate.recurring && other.recurring !== false) {
        sameDayMatch = Number(candidate.dayOfWeek) === Number(other.dayOfWeek);
        dayLabel = scheduleDayFullNames[Number(candidate.dayOfWeek) - 1] || '';
      } else if (candidate.recurring && other.recurring === false && other.specificDate) {
        sameDayMatch = getIsoDayOfWeek(parseLocalDate(other.specificDate)) === Number(candidate.dayOfWeek);
        dayLabel = shortDateFormatter.format(parseLocalDate(other.specificDate));
      } else if (!candidate.recurring && candidate.specificDate && other.recurring !== false) {
        sameDayMatch = getIsoDayOfWeek(parseLocalDate(candidate.specificDate)) === Number(other.dayOfWeek);
        dayLabel = shortDateFormatter.format(parseLocalDate(candidate.specificDate));
      } else if (!candidate.recurring && candidate.specificDate && other.recurring === false && other.specificDate) {
        sameDayMatch = candidate.specificDate === other.specificDate;
        dayLabel = shortDateFormatter.format(parseLocalDate(candidate.specificDate));
      }

      if (sameDayMatch && timesOverlap(candidate.startTime, candidate.endTime, other.startTime, other.endTime)) {
        conflicts.push({
          scope: 'regular',
          otherName: getScheduleDisplayName(other),
          dayLabel,
          timeRange: `${formatClock(other.startTime)} – ${formatClock(other.endTime)}`
        });
      }
    }
  }

  const tc = candidate.temporaryChange;
  if (tc && tc.targetDate && tc.status !== 'cancelled' && parseTimeToMinutes(tc.endTime) > parseTimeToMinutes(tc.startTime)) {
    const targetDateObj = parseLocalDate(tc.targetDate);
    const effectiveOthers = getEffectiveSchedulesForDate(targetDateObj, { excludeScheduleId, semesterId: scopeSemId });
    for (let i = 0; i < effectiveOthers.length; i += 1) {
      const other = effectiveOthers[i];
      if (other.status === 'cancelled') continue;
      if (timesOverlap(tc.startTime, tc.endTime, other.startTime, other.endTime)) {
        conflicts.push({
          scope: 'temporary',
          otherName: other.subject || getScheduleDisplayName(other),
          dayLabel: `sementara ${shortDateFormatter.format(targetDateObj)}`,
          timeRange: `${formatClock(other.startTime)} – ${formatClock(other.endTime)}`
        });
      }
    }
  }

  return conflicts;
}

/* Schedule Management (Settings Page) */
function setScheduleDateField(inputEl, valueEl, triggerEl, dateStr) {
  inputEl.value = dateStr || '';
  valueEl.textContent = dateStr ? pickerDateFormatter.format(parseLocalDate(dateStr)) : 'Pilih tanggal';
  triggerEl.classList.toggle('has-value', Boolean(dateStr));
}

function setScheduleTimeField(inputEl, valueEl, triggerEl, timeStr) {
  inputEl.value = timeStr || '';
  valueEl.textContent = timeStr ? formatClock(timeStr) : 'Pilih jam';
  triggerEl.classList.toggle('has-value', Boolean(timeStr));
}

function updateScheduleSubjectTriggerUI() {
  const record = getSubjectById(scheduleSubjectIdInput.value);
  scheduleSubjectValue.textContent = record
    ? (record.code ? `${record.code} · ${record.name}` : record.name)
    : 'Pilih Mata Kuliah';
  scheduleSubjectTrigger.classList.toggle('has-value', Boolean(record));
}

function updateScheduleRecurringUI() {
  const isRecurring = scheduleRecurringToggle.checked;
  scheduleDayFieldset.hidden = !isRecurring;
  scheduleSpecificDateField.hidden = isRecurring;
  scheduleTempSection.hidden = !isRecurring;
  scheduleRecurringHint.textContent = isRecurring
    ? 'Jadwal tampil rutin setiap minggu pada hari terpilih'
    : 'Jadwal hanya berlaku satu kali pada tanggal tertentu';
  if (!isRecurring) {
    if (!scheduleSpecificDateInput.value) {
      setScheduleDateField(scheduleSpecificDateInput, scheduleSpecificDateValue, scheduleSpecificDateTrigger, localDateString());
    }
    scheduleTempToggle.checked = false;
    scheduleTempFields.hidden = true;
  }
}

function buildScheduleCandidateFromForm() {
  const recurring = scheduleRecurringToggle.checked;
  const specificDate = recurring ? '' : scheduleSpecificDateInput.value;
  const dayOfWeek = recurring
    ? Number(scheduleForm.querySelector('input[name="scheduleDay"]:checked')?.value || 1)
    : (specificDate ? getIsoDayOfWeek(parseLocalDate(specificDate)) : 1);
  const startTime = scheduleStartTimeInput.value || '08:00';
  const endTime = scheduleEndTimeInput.value || '09:40';
  const type = scheduleForm.querySelector('input[name="scheduleType"]:checked')?.value || 'Teori';
  const status = scheduleForm.querySelector('input[name="scheduleStatus"]:checked')?.value || 'active';

  let temporaryChange = null;
  if (recurring && scheduleTempToggle.checked && scheduleTempOrigDateInput.value && scheduleTempTargetDateInput.value) {
    temporaryChange = {
      originalDate: scheduleTempOrigDateInput.value,
      targetDate: scheduleTempTargetDateInput.value,
      startTime: scheduleTempStartInput.value || startTime,
      endTime: scheduleTempEndInput.value || endTime,
      room: scheduleTempRoomInput.value.trim(),
      status: scheduleForm.querySelector('input[name="scheduleTempStatus"]:checked')?.value || 'rescheduled',
      note: scheduleTempNoteInput.value.trim()
    };
  }

  return {
    semesterId: editingScheduleId
      ? (schedules.find((s) => s.id === editingScheduleId)?.semesterId || getEffectiveViewingSemesterId())
      : getEffectiveViewingSemesterId(),
    subjectId: scheduleSubjectIdInput.value,
    dayOfWeek,
    startTime,
    endTime,
    room: scheduleRoomInput.value.trim(),
    type,
    status,
    recurring,
    specificDate,
    temporaryChange,
    note: scheduleNoteInput.value.trim()
  };
}

function updateScheduleConflictUI() {
  const candidate = buildScheduleCandidateFromForm();
  const timeInvalid = parseTimeToMinutes(candidate.endTime) <= parseTimeToMinutes(candidate.startTime);
  scheduleTimeError.hidden = !timeInvalid;

  const tempInvalid = Boolean(
    candidate.temporaryChange &&
    parseTimeToMinutes(candidate.temporaryChange.endTime) <= parseTimeToMinutes(candidate.temporaryChange.startTime)
  );
  scheduleTempTimeError.hidden = !tempInvalid;

  const conflicts = findScheduleConflicts(candidate, editingScheduleId);
  if (conflicts.length) {
    const first = conflicts[0];
    const extra = conflicts.length > 1 ? ` (+${conflicts.length - 1} lainnya)` : '';
    scheduleConflictMessage.textContent =
      `Bertabrakan dengan ${first.otherName} (${first.dayLabel}, ${first.timeRange})${extra}.`;
    scheduleConflictAlert.hidden = false;
  } else {
    scheduleConflictAlert.hidden = true;
  }
  return { timeInvalid, tempInvalid, conflicts };
}

function renderSettingsSchedules(animateMode = null, targetId = null) {
  if (!settingsScheduleList || !settingsScheduleCount) return;
  const scopeSemId = getEffectiveViewingSemesterId();
  const scopedSchedules = getSchedulesForSemester(scopeSemId);
  settingsScheduleCount.textContent = `${scopedSchedules.length} jadwal`;

  if (!scopedSchedules.length) {
    settingsScheduleList.replaceChildren(
      createEmptyState('Belum ada jadwal di semester ini', 'Tambahkan jadwal untuk menampilkan kelas di halaman Jadwal Perkuliahan.', 'calendar-clock')
    );
    return;
  }

  const filtered = scopedSchedules
    .filter((item) => settingsScheduleDayFilter === 'all' || String(item.dayOfWeek) === String(settingsScheduleDayFilter))
    .sort((a, b) => {
      if (a.dayOfWeek !== b.dayOfWeek) return a.dayOfWeek - b.dayOfWeek;
      return parseTimeToMinutes(a.startTime) - parseTimeToMinutes(b.startTime);
    });

  if (!filtered.length) {
    settingsScheduleList.replaceChildren(
      createEmptyState('Tidak ada jadwal di hari ini', 'Pilih hari lain atau tambahkan jadwal baru.', 'calendar-clock')
    );
    return;
  }

  const fragment = document.createDocumentFragment();
  for (let i = 0; i < filtered.length; i += 1) {
    const item = filtered[i];
    const subjectRec = resolveScheduleSubject(item);
    const subjectName = subjectRec ? subjectRec.name : item.subject;
    const subjectCode = subjectRec?.code || item.code || '';
    const subjectLecturer = subjectRec?.lecturer || item.lecturer || 'Dosen belum diatur';
    const subjectColor = subjectRec?.color || '#2563eb';

    const row = document.createElement('div');
    row.className = 'schedule-manage-item';
    row.style.setProperty('--subject-color', subjectColor);
    if (animateMode === 'add' && item.id === targetId) row.classList.add('is-entering');
    else if (animateMode === 'edit' && item.id === targetId) row.classList.add('is-updated');

    const copy = document.createElement('div');
    copy.className = 'schedule-manage-copy';

    const badges = document.createElement('div');
    badges.className = 'schedule-manage-badges';

    const dayName = scheduleDayFullNames[(Number(item.dayOfWeek) || 1) - 1] || 'Senin';
    const timeChip = document.createElement('span');
    timeChip.className = 'schedule-time-chip';
    timeChip.textContent = `${dayName} · ${formatClock(item.startTime)} – ${formatClock(item.endTime)}`;
    badges.appendChild(timeChip);

    const recChip = document.createElement('span');
    recChip.className = 'schedule-recurring-chip';
    if (item.recurring !== false) {
      recChip.append(createIcon('rotate-ccw'), document.createTextNode('Mingguan'));
    } else {
      const dateText = item.specificDate ? shortDateFormatter.format(parseLocalDate(item.specificDate)) : 'Sekali';
      recChip.append(createIcon('calendar'), document.createTextNode(dateText));
    }
    badges.appendChild(recChip);

    if (subjectCode) {
      const codeBadge = document.createElement('span');
      codeBadge.className = 'subject-code-badge';
      codeBadge.textContent = subjectCode;
      badges.appendChild(codeBadge);
    }

    if (item.status && item.status !== 'active') {
      const statusBadge = document.createElement('span');
      statusBadge.className = `schedule-status-badge schedule-status--${item.status}`;
      statusBadge.textContent = item.status === 'online' ? 'Online' : item.status === 'rescheduled' ? 'Pengganti' : 'Libur';
      badges.appendChild(statusBadge);
    }

    const nameEl = document.createElement('p');
    nameEl.className = 'subject-manage-name';
    nameEl.textContent = subjectName;

    const metaRow = document.createElement('div');
    metaRow.className = 'schedule-manage-meta';
    const lecturerSpan = document.createElement('span');
    lecturerSpan.className = 'schedule-meta-item';
    lecturerSpan.append(createIcon('user'), document.createTextNode(subjectLecturer));
    const roomSpan = document.createElement('span');
    roomSpan.className = 'schedule-meta-item';
    roomSpan.append(createIcon('map-pin'), document.createTextNode(item.room || 'Ruangan belum diatur'));
    metaRow.append(lecturerSpan, roomSpan);

    copy.append(badges, nameEl, metaRow);

    if (item.temporaryChange) {
      const tc = item.temporaryChange;
      const tempNote = document.createElement('div');
      tempNote.className = 'schedule-manage-temp-note';
      const targetStr = shortDateFormatter.format(parseLocalDate(tc.targetDate));
      const statusText = tc.status === 'cancelled' ? 'Libur' : tc.status === 'online' ? 'Online' : 'Pindah';
      tempNote.append(
        createIcon('calendar-clock'),
        document.createTextNode(`Sementara (${statusText}): ${targetStr}, ${formatClock(tc.startTime)}–${formatClock(tc.endTime)}${tc.room ? ` · ${tc.room}` : ''}`)
      );
      copy.appendChild(tempNote);
    }

    const actions = document.createElement('div');
    actions.className = 'schedule-manage-actions';

    const dupBtn = makeButton('subject-action-btn', `Duplikasi jadwal ${subjectName}`, 'copy');
    dupBtn.dataset.scheduleAction = 'duplicate';
    dupBtn.dataset.scheduleId = item.id;

    const editBtn = makeButton('subject-action-btn', `Edit jadwal ${subjectName}`, 'pencil');
    editBtn.dataset.scheduleAction = 'edit';
    editBtn.dataset.scheduleId = item.id;

    const deleteBtn = makeButton('subject-action-btn is-danger', `Hapus jadwal ${subjectName}`, 'trash-2');
    deleteBtn.dataset.scheduleAction = 'delete';
    deleteBtn.dataset.scheduleId = item.id;

    actions.append(dupBtn, editBtn, deleteBtn);
    row.append(copy, actions);
    fragment.appendChild(row);
  }
  settingsScheduleList.replaceChildren(fragment);
}

function openScheduleForm(schedule = null, { isDuplicate = false } = {}) {
  scheduleForm.reset();
  scheduleSubjectTrigger.classList.remove('is-invalid');
  scheduleSubjectError.hidden = true;
  scheduleTimeError.hidden = true;
  scheduleTempTimeError.hidden = true;
  scheduleConflictAlert.hidden = true;

  const isEdit = Boolean(schedule && !isDuplicate);
  editingScheduleId = isEdit ? schedule.id : null;

  document.getElementById('scheduleDialogEyebrow').textContent = isDuplicate
    ? 'Salinan jadwal'
    : isEdit
      ? 'Ubah jadwal'
      : 'Jadwal akademik';
  document.getElementById('scheduleDialogTitle').textContent = isDuplicate
    ? 'Duplikasi Jadwal'
    : isEdit
      ? 'Edit Jadwal'
      : 'Tambah Jadwal';
  document.getElementById('saveScheduleBtn').querySelector('span').textContent = isEdit
    ? 'Simpan perubahan'
    : 'Simpan jadwal';
  scheduleDuplicateHint.hidden = !isDuplicate;

  const scopeSemId = isEdit ? (schedule.semesterId || getEffectiveViewingSemesterId()) : getEffectiveViewingSemesterId();
  const linkedSubject = schedule ? resolveScheduleSubject(schedule) : (getSubjectsForSemester(scopeSemId)[0] || null);
  scheduleSubjectIdInput.value = linkedSubject ? linkedSubject.id : '';
  updateScheduleSubjectTriggerUI();

  const recurring = schedule ? schedule.recurring !== false : true;
  scheduleRecurringToggle.checked = recurring;

  const dayVal = schedule ? Number(schedule.dayOfWeek) || 1 : 1;
  const dayRadio = scheduleForm.querySelector(`input[name="scheduleDay"][value="${dayVal}"]`);
  if (dayRadio) dayRadio.checked = true;

  setScheduleDateField(
    scheduleSpecificDateInput,
    scheduleSpecificDateValue,
    scheduleSpecificDateTrigger,
    schedule?.specificDate || localDateString()
  );

  setScheduleTimeField(scheduleStartTimeInput, scheduleStartTimeValue, scheduleStartTimeTrigger, schedule?.startTime || '08:00');
  setScheduleTimeField(scheduleEndTimeInput, scheduleEndTimeValue, scheduleEndTimeTrigger, schedule?.endTime || '09:40');

  scheduleRoomInput.value = schedule?.room || '';
  scheduleNoteInput.value = schedule?.note || '';

  const typeRadio = scheduleForm.querySelector(`input[name="scheduleType"][value="${schedule?.type || 'Teori'}"]`);
  if (typeRadio) typeRadio.checked = true;
  const statusRadio = scheduleForm.querySelector(`input[name="scheduleStatus"][value="${schedule?.status || 'active'}"]`);
  if (statusRadio) statusRadio.checked = true;

  const tc = !isDuplicate && schedule?.temporaryChange ? schedule.temporaryChange : null;
  scheduleTempToggle.checked = Boolean(tc);
  scheduleTempFields.hidden = !tc;
  setScheduleDateField(scheduleTempOrigDateInput, scheduleTempOrigDateValue, scheduleTempOrigDateTrigger, tc?.originalDate || '');
  setScheduleDateField(scheduleTempTargetDateInput, scheduleTempTargetDateValue, scheduleTempTargetDateTrigger, tc?.targetDate || '');
  setScheduleTimeField(scheduleTempStartInput, scheduleTempStartValue, scheduleTempStartTrigger, tc?.startTime || '');
  setScheduleTimeField(scheduleTempEndInput, scheduleTempEndValue, scheduleTempEndTrigger, tc?.endTime || '');
  scheduleTempRoomInput.value = tc?.room || '';
  scheduleTempNoteInput.value = tc?.note || '';
  const tempStatusRadio = scheduleForm.querySelector(`input[name="scheduleTempStatus"][value="${tc?.status || 'rescheduled'}"]`);
  if (tempStatusRadio) tempStatusRadio.checked = true;

  updateScheduleRecurringUI();
  updateScheduleConflictUI();
  openDialog(scheduleFormDialog);
}

function resetScheduleForm() {
  scheduleForm.reset();
  editingScheduleId = null;
  scheduleSubjectIdInput.value = '';
  scheduleSubjectTrigger.classList.remove('is-invalid');
  scheduleSubjectError.hidden = true;
  scheduleTimeError.hidden = true;
  scheduleTempTimeError.hidden = true;
  scheduleConflictAlert.hidden = true;
  scheduleDuplicateHint.hidden = true;
  scheduleTempToggle.checked = false;
  scheduleTempFields.hidden = true;
}

function duplicateSchedule(scheduleId) {
  const source = schedules.find((item) => item.id === scheduleId);
  if (!source) return;

  const clone = {
    ...source,
    id: '',
    temporaryChange: null
  };

  // Suggest nearest conflict-free day at the same time slot
  let foundFreeSlot = false;
  for (let step = 1; step <= 7; step += 1) {
    const candidateDay = ((Number(source.dayOfWeek) - 1 + step) % 7) + 1;
    const trial = { ...clone, dayOfWeek: candidateDay, recurring: true, specificDate: '' };
    if (findScheduleConflicts(trial, null).length === 0) {
      clone.dayOfWeek = candidateDay;
      clone.recurring = true;
      clone.specificDate = '';
      foundFreeSlot = true;
      break;
    }
  }
  if (!foundFreeSlot) {
    const duration = Math.max(45, parseTimeToMinutes(source.endTime) - parseTimeToMinutes(source.startTime));
    const shiftedStart = Math.min(22 * 60, parseTimeToMinutes(source.endTime) + 10);
    clone.startTime = minutesToTimeString(shiftedStart);
    clone.endTime = minutesToTimeString(Math.min(23 * 60 + 50, shiftedStart + duration));
  }

  openScheduleForm(clone, { isDuplicate: true });
}

function handleScheduleFormSubmit(event) {
  event.preventDefault();
  const subjectRec = getSubjectById(scheduleSubjectIdInput.value);
  if (!subjectRec) {
    scheduleSubjectError.hidden = false;
    scheduleSubjectTrigger.classList.remove('is-invalid');
    void scheduleSubjectTrigger.offsetWidth;
    scheduleSubjectTrigger.classList.add('is-invalid');
    scheduleSubjectTrigger.focus();
    return;
  }

  const candidate = buildScheduleCandidateFromForm();
  const { timeInvalid, tempInvalid, conflicts } = updateScheduleConflictUI();
  if (timeInvalid || tempInvalid) return;
  if (conflicts.length) {
    showToast('Jadwal bentrok! Ubah hari atau jam terlebih dahulu.', 'warning');
    return;
  }

  const recordData = {
    semesterId: candidate.semesterId || subjectRec.semesterId || getEffectiveViewingSemesterId(),
    subjectId: subjectRec.id,
    subject: subjectRec.name,
    code: subjectRec.code || '',
    lecturer: subjectRec.lecturer || '',
    dayOfWeek: candidate.dayOfWeek,
    startTime: candidate.startTime,
    endTime: candidate.endTime,
    room: candidate.room,
    type: candidate.type,
    status: candidate.status,
    recurring: candidate.recurring,
    specificDate: candidate.specificDate,
    temporaryChange: candidate.temporaryChange,
    note: candidate.note
  };

  if (editingScheduleId) {
    const existingIdx = schedules.findIndex((item) => item.id === editingScheduleId);
    if (existingIdx !== -1) {
      schedules[existingIdx] = {
        ...schedules[existingIdx],
        ...recordData
      };
      const updatedId = schedules[existingIdx].id;
      saveSchedules();
      invalidatePages('home', 'schedule');
      closeDialog(scheduleFormDialog, null, () => {
        renderSettingsSemesters();
        renderSettingsSchedules('edit', updatedId);
        showToast('Jadwal perkuliahan diperbarui.', 'success');
      });
      return;
    }
  }

  const newRecord = {
    id: `sch-${Date.now()}`,
    sks: 0,
    ...recordData
  };
  schedules.push(newRecord);
  saveSchedules();
  invalidatePages('home', 'schedule');
  closeDialog(scheduleFormDialog, null, () => {
    renderSettingsSemesters();
    renderSettingsSchedules('add', newRecord.id);
    showToast('Jadwal perkuliahan ditambahkan.', 'success');
  });
}

function requestDeleteSchedule(scheduleId, rowEl = null) {
  const target = schedules.find((item) => item.id === scheduleId);
  if (!target) return;

  pendingDeleteScheduleId = scheduleId;
  pendingDeleteScheduleRow = rowEl;
  const subjectName = getScheduleDisplayName(target);
  const dayName = scheduleDayFullNames[(Number(target.dayOfWeek) || 1) - 1] || 'Senin';
  document.getElementById('deleteScheduleName').textContent = subjectName;
  document.getElementById('deleteScheduleMeta').textContent =
    `${dayName} · ${formatClock(target.startTime)} – ${formatClock(target.endTime)}${target.room ? ` · ${target.room}` : ''}`;
  openDialog(deleteScheduleDialog);
}

function confirmScheduleDelete() {
  if (!pendingDeleteScheduleId) return;
  const targetId = pendingDeleteScheduleId;
  const rowEl = pendingDeleteScheduleRow;
  const idx = schedules.findIndex((item) => item.id === targetId);
  if (idx === -1) {
    closeDialog(deleteScheduleDialog);
    return;
  }

  schedules.splice(idx, 1);
  saveSchedules();
  invalidatePages('home', 'schedule');
  closeDialog(deleteScheduleDialog);
  triggerHaptic(10);

  const finalize = () => {
    renderSettingsSemesters();
    renderSettingsSchedules();
    showToast('Jadwal perkuliahan dihapus.', 'danger');
  };

  if (rowEl && !prefersReducedMotion()) {
    rowEl.classList.add('is-removing');
    window.setTimeout(finalize, 160);
  } else {
    finalize();
  }
}

function findNextScheduleOccurrence(now = new Date()) {
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  for (let offset = 0; offset < 14; offset += 1) {
    const candidateDate = addDays(now, offset);
    const dayItems = getEffectiveSchedulesForDate(candidateDate);

    for (let i = 0; i < dayItems.length; i += 1) {
      const item = dayItems[i];
      if (item.status === 'cancelled') continue;
      const startMin = parseTimeToMinutes(item.startTime);
      const endMin = parseTimeToMinutes(item.endTime);

      if (offset === 0) {
        if (nowMinutes >= startMin && nowMinutes < endMin) {
          return {
            item,
            date: candidateDate,
            dateStr: localDateString(candidateDate),
            isOngoing: true,
            minutesDiff: endMin - nowMinutes,
            dayOffset: 0
          };
        }
        if (nowMinutes < startMin) {
          return {
            item,
            date: candidateDate,
            dateStr: localDateString(candidateDate),
            isOngoing: false,
            minutesDiff: startMin - nowMinutes,
            dayOffset: 0
          };
        }
      } else {
        return {
          item,
          date: candidateDate,
          dateStr: localDateString(candidateDate),
          isOngoing: false,
          minutesDiff: (offset * 24 * 60 - nowMinutes) + startMin,
          dayOffset: offset
        };
      }
    }
  }
  return null;
}

function getSessionStatusInfo(item, sessionDateStr, now, nextOccurrence) {
  if (item.status === 'cancelled') {
    return { key: 'cancelled', label: 'Dibatalkan', isNext: false, isOngoing: false, isFinished: false };
  }

  const todayStr = localDateString(now);
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const startMin = parseTimeToMinutes(item.startTime);
  const endMin = parseTimeToMinutes(item.endTime);
  const matchesNext = Boolean(
    nextOccurrence &&
    nextOccurrence.item.id === item.id &&
    nextOccurrence.dateStr === sessionDateStr
  );

  if (sessionDateStr < todayStr) {
    return { key: 'finished', label: 'Selesai', isNext: false, isOngoing: false, isFinished: true };
  }
  if (sessionDateStr === todayStr) {
    if (nowMinutes >= endMin) {
      return { key: 'finished', label: 'Selesai', isNext: false, isOngoing: false, isFinished: true };
    }
    if (nowMinutes >= startMin && nowMinutes < endMin) {
      return { key: 'ongoing', label: 'Sedang berlangsung', isNext: false, isOngoing: true, isFinished: false };
    }
    if (matchesNext) {
      return { key: 'next', label: 'Jadwal berikutnya', isNext: true, isOngoing: false, isFinished: false };
    }
    return { key: 'upcoming', label: 'Akan datang', isNext: false, isOngoing: false, isFinished: false };
  }
  if (matchesNext) {
    return { key: 'next', label: 'Jadwal berikutnya', isNext: true, isOngoing: false, isFinished: false };
  }
  return { key: 'upcoming', label: 'Terjadwal', isNext: false, isOngoing: false, isFinished: false };
}

function getConditionBadge(item) {
  if (item.status === 'rescheduled') return { key: 'rescheduled', label: 'Dijadwal ulang' };
  if (item.status === 'online' || item.type === 'Online') return { key: 'online', label: 'Online' };
  if (item.type) return { key: 'upcoming', label: item.type };
  return null;
}

function shiftScheduleDays(offsetDays) {
  const current = parseLocalDate(selectedScheduleDate);
  selectedScheduleDate = localDateString(addDays(current, offsetDays));
  renderSchedulePage();
}

function renderNextScheduleBanner(now, nextOccurrence) {
  scheduleNextCard.classList.remove('is-ongoing', 'is-empty');

  if (!nextOccurrence) {
    scheduleNextCard.classList.add('is-empty');
    const emptyWrap = document.createElement('div');
    emptyWrap.className = 'nearest-empty';
    emptyWrap.textContent = 'Belum ada jadwal perkuliahan aktif.';
    scheduleNextCard.replaceChildren(emptyWrap);
    return;
  }

  const { item, date, dateStr, isOngoing, minutesDiff, dayOffset } = nextOccurrence;
  if (isOngoing) scheduleNextCard.classList.add('is-ongoing');

  const top = document.createElement('div');
  top.className = 'schedule-next-top';

  const badges = document.createElement('div');
  badges.className = 'schedule-next-badges';

  const pill = document.createElement('span');
  pill.className = `schedule-next-pill${isOngoing ? ' is-live' : ''}`;
  if (isOngoing) {
    const liveDot = document.createElement('span');
    liveDot.className = 'schedule-live-dot';
    liveDot.setAttribute('aria-hidden', 'true');
    pill.appendChild(liveDot);
  }
  pill.appendChild(document.createTextNode(isOngoing ? 'Sedang berlangsung' : 'Jadwal berikutnya'));
  badges.appendChild(pill);

  const countdown = document.createElement('span');
  countdown.className = 'schedule-countdown';
  if (dayOffset === 0) {
    countdown.textContent = formatCountdown(minutesDiff, isOngoing);
  } else if (dayOffset === 1) {
    countdown.textContent = `Besok · ${formatClock(item.startTime)}`;
  } else {
    const dayName = scheduleDayFullNames[getIsoDayOfWeek(date) - 1];
    countdown.textContent = `${dayName} · ${formatClock(item.startTime)}`;
  }
  badges.appendChild(countdown);

  const jumpBtn = document.createElement('button');
  jumpBtn.type = 'button';
  jumpBtn.className = 'schedule-next-jump';
  jumpBtn.dataset.scheduleJumpDate = dateStr;
  jumpBtn.append(document.createTextNode(dateStr === selectedScheduleDate && scheduleViewMode === 'daily' ? 'Ditampilkan' : 'Lihat jadwal'));
  jumpBtn.appendChild(createIcon('arrow-up-right'));

  top.append(badges, jumpBtn);

  const main = document.createElement('div');
  main.className = 'schedule-next-main';

  const copy = document.createElement('div');
  copy.className = 'schedule-next-copy';

  const title = document.createElement('h2');
  title.className = 'schedule-next-title';
  title.textContent = item.subject;

  const meta = document.createElement('div');
  meta.className = 'schedule-next-meta';

  const timeMeta = document.createElement('span');
  timeMeta.className = 'schedule-meta-item';
  timeMeta.append(createIcon('clock'), document.createTextNode(`${formatClock(item.startTime)} – ${formatClock(item.endTime)}`));

  const roomMeta = document.createElement('span');
  roomMeta.className = 'schedule-meta-item';
  roomMeta.append(createIcon('map-pin'), document.createTextNode(item.room));

  const lecturerMeta = document.createElement('span');
  lecturerMeta.className = 'schedule-meta-item';
  lecturerMeta.append(createIcon('user'), document.createTextNode(item.lecturer));

  meta.append(timeMeta, roomMeta, lecturerMeta);
  copy.append(title, meta);
  main.appendChild(copy);

  scheduleNextCard.replaceChildren(top, main);
}

function createScheduleCardElement(item, sessionDateStr, now, nextOccurrence) {
  const statusInfo = getSessionStatusInfo(item, sessionDateStr, now, nextOccurrence);
  const conditionBadge = getConditionBadge(item);

  const card = document.createElement('article');
  card.className = 'schedule-card';
  if (statusInfo.isOngoing) card.classList.add('is-ongoing-session');
  else if (statusInfo.isNext) card.classList.add('is-next-session');
  else if (statusInfo.isFinished) card.classList.add('is-finished-session');
  if (statusInfo.key === 'cancelled') card.classList.add('is-cancelled-session');

  const rail = document.createElement('div');
  rail.className = 'schedule-time-rail';
  const startEl = document.createElement('span');
  startEl.className = 'schedule-time-start';
  startEl.textContent = formatClock(item.startTime);
  const endEl = document.createElement('span');
  endEl.className = 'schedule-time-end';
  endEl.textContent = `s.d. ${formatClock(item.endTime)}`;
  const durationEl = document.createElement('span');
  durationEl.className = 'schedule-time-duration';
  durationEl.textContent = formatDuration(item.startTime, item.endTime);
  rail.append(startEl, endEl, durationEl);

  const body = document.createElement('div');
  body.className = 'schedule-card-body';

  const top = document.createElement('div');
  top.className = 'schedule-card-top';

  const statusBadge = document.createElement('span');
  statusBadge.className = `schedule-status-badge schedule-status--${statusInfo.key}`;
  statusBadge.textContent = statusInfo.label;
  top.appendChild(statusBadge);

  if (conditionBadge) {
    const condEl = document.createElement('span');
    condEl.className = `schedule-status-badge schedule-status--${conditionBadge.key}`;
    condEl.textContent = conditionBadge.label;
    top.appendChild(condEl);
  }

  const subjectRecord = resolveScheduleSubject(item);
  const displayCode = item.code || subjectRecord?.code || '';
  const displayLecturer = item.lecturer || subjectRecord?.lecturer || 'Dosen belum diatur';
  const subjectColor = item.subjectColor || subjectRecord?.color || '';

  if (displayCode || item.sks) {
    const codeEl = document.createElement('span');
    codeEl.className = 'schedule-code-pill';
    if (subjectColor) {
      const dot = document.createElement('span');
      dot.className = 'subject-color-dot';
      dot.style.setProperty('--subject-color', subjectColor);
      dot.setAttribute('aria-hidden', 'true');
      codeEl.style.gap = '6px';
      codeEl.appendChild(dot);
    }
    codeEl.appendChild(document.createTextNode([displayCode, item.sks ? `${item.sks} SKS` : ''].filter(Boolean).join(' · ')));
    top.appendChild(codeEl);
  }

  const title = document.createElement('h3');
  title.className = 'schedule-card-title';
  title.textContent = item.subject;

  const details = document.createElement('div');
  details.className = 'schedule-card-details';

  const lecturerEl = document.createElement('span');
  lecturerEl.className = 'schedule-meta-item';
  lecturerEl.append(createIcon('user'), document.createTextNode(displayLecturer));

  const roomEl = document.createElement('span');
  roomEl.className = 'schedule-meta-item';
  roomEl.append(createIcon('map-pin'), document.createTextNode(item.room));

  details.append(lecturerEl, roomEl);
  body.append(top, title, details);

  if (item.note) {
    const noteEl = document.createElement('p');
    noteEl.className = 'schedule-card-note';
    noteEl.textContent = item.note;
    body.appendChild(noteEl);
  }

  card.append(rail, body);
  return card;
}

function renderSchedulePage() {
  const activeSem = getActiveSemester();
  const semLabelEl = document.getElementById('scheduleSemesterLabel');
  if (semLabelEl) semLabelEl.textContent = formatSemesterLabel(activeSem);

  const now = new Date();
  const todayStr = localDateString(now);
  const selectedDate = parseLocalDate(selectedScheduleDate);
  const weekStart = getStartOfWeek(selectedDate);
  const todayWeekStart = getStartOfWeek(now);
  const weekDiff = getWeekDiff(weekStart, todayWeekStart);
  const nextOccurrence = findNextScheduleOccurrence(now);

  scheduleViewTabs.forEach((tab) => {
    const isActive = tab.dataset.scheduleView === scheduleViewMode;
    tab.classList.toggle('is-active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
  });

  renderNextScheduleBanner(now, nextOccurrence);

  scheduleRangeLabel.textContent = formatWeekRange(weekStart);
  scheduleWeekBadge.textContent = getWeekBadgeLabel(weekDiff);
  scheduleWeekBadge.classList.toggle('is-current', weekDiff === 0);
  scheduleRangeSubtitle.textContent = scheduleViewMode === 'daily'
    ? 'Pilih hari di bawah atau navigasi antar minggu'
    : 'Klik hari atau kelas untuk melihat detail harian';
  scheduleTodayBtn.hidden = selectedScheduleDate === todayStr;

  const showDaily = scheduleViewMode === 'daily';
  scheduleDayStrip.hidden = !showDaily;
  scheduleDailySection.hidden = !showDaily;
  scheduleWeeklySection.hidden = showDaily;

  if (showDaily) {
    const stripFrag = document.createDocumentFragment();
    for (let i = 0; i < 7; i += 1) {
      const dayDate = addDays(weekStart, i);
      const dayStr = localDateString(dayDate);
      const dayItems = getEffectiveSchedulesForDate(dayDate);
      const isSelected = dayStr === selectedScheduleDate;
      const isToday = dayStr === todayStr;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'schedule-day-btn';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(isSelected));
      btn.setAttribute('aria-label', `${getCachedDateAriaLabel(dayStr, dayDate)}, ${dayItems.length} kelas`);
      btn.dataset.scheduleDate = dayStr;
      if (isToday) btn.classList.add('is-today');
      if (isSelected) btn.classList.add('is-selected');

      const nameEl = document.createElement('span');
      nameEl.className = 'schedule-day-name';
      nameEl.textContent = scheduleDayShortNames[i];

      const numEl = document.createElement('span');
      numEl.className = 'schedule-day-num';
      numEl.textContent = String(dayDate.getDate());

      const dotsWrap = document.createElement('span');
      dotsWrap.className = 'schedule-day-dots';
      dotsWrap.setAttribute('aria-hidden', 'true');
      const dotCount = Math.min(dayItems.length, 3);
      for (let d = 0; d < dotCount; d += 1) {
        const dot = document.createElement('span');
        dot.className = 'schedule-day-dot';
        dotsWrap.appendChild(dot);
      }

      btn.append(nameEl, numEl, dotsWrap);
      stripFrag.appendChild(btn);
    }
    scheduleDayStrip.replaceChildren(stripFrag);

    const dailyItems = getEffectiveSchedulesForDate(selectedDate);
    const formattedSelectedTitle = selectedAgendaFormatter.format(selectedDate);
    scheduleDayHeading.textContent = selectedScheduleDate === todayStr
      ? `Hari ini · ${formattedSelectedTitle}`
      : formattedSelectedTitle;
    scheduleDayCount.textContent = `${dailyItems.length} kelas`;

    if (dailyItems.length) {
      const listFrag = document.createDocumentFragment();
      for (let i = 0; i < dailyItems.length; i += 1) {
        listFrag.appendChild(createScheduleCardElement(dailyItems[i], selectedScheduleDate, now, nextOccurrence));
      }
      scheduleDailyList.replaceChildren(listFrag);
    } else {
      scheduleDailyList.replaceChildren(
        createEmptyState('Tidak ada jadwal kuliah', 'Tidak ada sesi perkuliahan pada hari ini.', 'calendar-clock')
      );
    }
    return;
  }

  /* Weekly View */
  const weekFrag = document.createDocumentFragment();
  let totalWeekClasses = 0;

  for (let i = 0; i < 7; i += 1) {
    const dayDate = addDays(weekStart, i);
    const dayStr = localDateString(dayDate);
    const isoDay = i + 1;
    const dayItems = getEffectiveSchedulesForDate(dayDate);

    if (isoDay === 7 && dayItems.length === 0) continue;
    totalWeekClasses += dayItems.length;

    const col = document.createElement('section');
    col.className = `schedule-day-col${dayStr === todayStr ? ' is-today' : ''}`;

    const headerBtn = document.createElement('button');
    headerBtn.type = 'button';
    headerBtn.className = 'schedule-day-col-header';
    headerBtn.dataset.scheduleFocusDate = dayStr;

    const headerCopy = document.createElement('span');
    const colTitle = document.createElement('span');
    colTitle.className = 'schedule-day-col-title';
    colTitle.textContent = dayStr === todayStr ? `${scheduleDayFullNames[i]} · Hari ini` : scheduleDayFullNames[i];
    const colDate = document.createElement('span');
    colDate.className = 'schedule-day-col-date';
    colDate.textContent = shortDateFormatter.format(dayDate);
    headerCopy.append(colTitle, colDate);

    const countPill = document.createElement('span');
    countPill.className = 'schedule-day-col-count';
    countPill.textContent = `${dayItems.length} kelas`;

    headerBtn.append(headerCopy, countPill);
    col.appendChild(headerBtn);

    if (dayItems.length) {
      const itemsWrap = document.createElement('div');
      itemsWrap.className = 'schedule-col-items';

      for (let j = 0; j < dayItems.length; j += 1) {
        const item = dayItems[j];
        const statusInfo = getSessionStatusInfo(item, dayStr, now, nextOccurrence);

        const mini = document.createElement('button');
        mini.type = 'button';
        mini.className = 'schedule-mini-card';
        mini.dataset.scheduleFocusDate = dayStr;
        if (statusInfo.isOngoing) mini.classList.add('is-ongoing-session');
        else if (statusInfo.isNext) mini.classList.add('is-next-session');
        else if (statusInfo.isFinished) mini.classList.add('is-finished-session');

        const miniTop = document.createElement('div');
        miniTop.className = 'schedule-mini-top';
        const timeSpan = document.createElement('span');
        timeSpan.className = 'schedule-mini-time';
        timeSpan.textContent = `${formatClock(item.startTime)} – ${formatClock(item.endTime)}`;
        miniTop.appendChild(timeSpan);

        if (statusInfo.isOngoing || statusInfo.isNext || item.status === 'online' || item.status === 'rescheduled' || item.status === 'cancelled') {
          const badge = document.createElement('span');
          const badgeKey = statusInfo.isOngoing || statusInfo.isNext ? statusInfo.key : item.status;
          const badgeText = statusInfo.isOngoing
            ? 'Berlangsung'
            : statusInfo.isNext
              ? 'Berikutnya'
              : item.status === 'online'
                ? 'Online'
                : item.status === 'rescheduled'
                  ? 'Pengganti'
                  : 'Libur';
          badge.className = `schedule-status-badge schedule-status--${badgeKey}`;
          badge.textContent = badgeText;
          miniTop.appendChild(badge);
        }

        const miniTitle = document.createElement('p');
        miniTitle.className = 'schedule-mini-title';
        miniTitle.textContent = item.subject;

        const miniMeta = document.createElement('div');
        miniMeta.className = 'schedule-mini-meta';
        const roomSpan = document.createElement('span');
        roomSpan.textContent = item.room;
        const lecturerSpan = document.createElement('span');
        lecturerSpan.textContent = item.lecturer;
        miniMeta.append(roomSpan, lecturerSpan);

        mini.append(miniTop, miniTitle, miniMeta);
        itemsWrap.appendChild(mini);
      }
      col.appendChild(itemsWrap);
    } else {
      const emptyCol = document.createElement('div');
      emptyCol.className = 'schedule-col-empty';
      emptyCol.textContent = 'Tidak ada kelas';
      col.appendChild(emptyCol);
    }

    weekFrag.appendChild(col);
  }

  scheduleWeeklyHeading.textContent = weekDiff === 0
    ? 'Jadwal minggu ini'
    : `Jadwal ${getWeekBadgeLabel(weekDiff).toLowerCase()}`;
  scheduleWeeklyCount.textContent = `${totalWeekClasses} kelas`;
  scheduleWeeklyGrid.replaceChildren(weekFrag);
}

function renderProgress() {
  const index = getTaskIndex();
  const total = index.totalCount;
  const completedCount = index.completedCount;
  const pending = index.pendingCount;
  const percent = total ? Math.round((completedCount / total) * 100) : 0;

  const ring = document.getElementById('progressRing');
  animateCount(document.getElementById('ringPercent'), percent, '%');
  ring.style.setProperty('--progress', `${percent}%`);
  ring.setAttribute('aria-label', `${percent}% tugas selesai`);
  animateCount(document.getElementById('progressTotal'), total);
  animateCount(document.getElementById('progressPending'), pending);
  animateCount(document.getElementById('progressCompleted'), completedCount);

  const summary = document.getElementById('progressSummary');
  const detail = document.getElementById('progressDetail');
  if (!total) {
    summary.textContent = 'Belum ada tugas selesai';
    detail.textContent = 'Progress akan terlihat setelah tugas ditambahkan.';
  } else {
    summary.textContent = `${completedCount} dari ${total} tugas selesai`;
    detail.textContent = pending ? `${pending} tugas masih perlu dikerjakan.` : 'Semua tugas sudah selesai.';
  }

  const subjectStats = document.getElementById('subjectStats');
  const stats = [];
  const activeSubjects = getSubjectsForSemester(activeSemesterId);
  for (let i = 0; i < activeSubjects.length; i += 1) {
    const subject = activeSubjects[i];
    const entry = index.bySubjectId.get(subject.id);
    if (entry && entry.total > 0) {
      stats.push({ subject: subject.name, color: subject.color, total: entry.total, completed: entry.completed });
    }
  }
  if (index.unassignedCount > 0) {
    stats.push({
      subject: 'Tanpa mata kuliah',
      color: '',
      total: index.unassignedCount,
      completed: index.unassignedCompletedCount
    });
  }

  if (!stats.length) {
    subjectStats.replaceChildren(
      createEmptyState('Belum ada data', 'Progress per mata kuliah akan tampil setelah ada tugas.', 'chart-no-axes-column-increasing')
    );
    return;
  }

  const fragment = document.createDocumentFragment();
  for (let i = 0; i < stats.length; i += 1) {
    const stat = stats[i];
    const row = document.createElement('div');
    row.className = 'subject-stat';
    const name = document.createElement('span');
    name.className = 'subject-stat-name';
    if (stat.color) {
      const dot = document.createElement('span');
      dot.className = 'subject-color-dot';
      dot.style.setProperty('--subject-color', stat.color);
      dot.setAttribute('aria-hidden', 'true');
      name.appendChild(dot);
    }
    name.appendChild(document.createTextNode(stat.subject));
    const track = document.createElement('div');
    track.className = 'subject-track';
    track.setAttribute('role', 'progressbar');
    track.setAttribute('aria-valuemin', '0');
    track.setAttribute('aria-valuemax', String(stat.total));
    track.setAttribute('aria-valuenow', String(stat.completed));
    const fill = document.createElement('span');
    fill.style.width = `${Math.round((stat.completed / stat.total) * 100)}%`;
    track.appendChild(fill);
    const count = document.createElement('span');
    count.className = 'subject-stat-count';
    count.textContent = `${stat.completed}/${stat.total}`;
    row.append(name, track, count);
    fragment.appendChild(row);
  }
  subjectStats.replaceChildren(fragment);
}

function animateCount(element, value, suffix = '') {
  if (countValues.get(element) === value) return;
  countValues.set(element, value);

  const previousFrame = countAnimations.get(element);
  if (previousFrame) window.cancelAnimationFrame(previousFrame);
  const startValue = Number.parseInt(element.textContent, 10) || 0;
  if (prefersReducedMotion() || startValue === value) {
    countAnimations.delete(element);
    element.textContent = `${value}${suffix}`;
    return;
  }

  const startTime = performance.now();
  const duration = 220;
  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = `${Math.round(startValue + (value - startValue) * eased)}${suffix}`;
    if (progress < 1) countAnimations.set(element, window.requestAnimationFrame(update));
    else countAnimations.delete(element);
  }
  countAnimations.set(element, window.requestAnimationFrame(update));
}

function formatDeadline(dateString, timeString) {
  const parts = [];
  if (dateString) {
    parts.push(shortDateFormatter.format(parseLocalDate(dateString)));
  }
  if (timeString) parts.push(timeString.replace(':', '.'));
  return parts.join(' · ');
}

function render() {
  saveTasks();
  invalidatePages('home', 'tasks', 'calendar', 'progress', 'settings');
  syncActivePage();
}

function setTheme(theme, persist = true) {
  if (persist && !prefersReducedMotion()) {
    window.clearTimeout(themeTransitionTimeout);
    document.body.classList.add('is-theme-switching');
    themeTransitionTimeout = window.setTimeout(() => {
      document.body.classList.remove('is-theme-switching');
    }, 240);
  }
  document.body.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').setAttribute('content', theme === 'dark' ? '#0b1120' : '#f7f9fc');
  document.querySelectorAll('[data-theme-option]').forEach((button) => {
    const isActive = button.dataset.themeOption === theme;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
  if (persist) localStorage.setItem('azkaThemePreference', theme);
}

function showToast(message, variant = 'success') {
  window.clearTimeout(toastTimeout);
  toastRegion.replaceChildren();

  const iconMap = {
    success: 'circle-check',
    info: 'info',
    danger: 'trash-2',
    warning: 'alert-circle'
  };

  const toast = document.createElement('div');
  toast.className = `toast toast--${variant}`;
  toast.setAttribute('role', 'status');

  const iconWrap = document.createElement('span');
  iconWrap.className = 'toast-icon';
  iconWrap.appendChild(createIcon(iconMap[variant] || 'circle-check'));

  const text = document.createElement('span');
  text.textContent = message;

  toast.append(iconWrap, text);
  toast.addEventListener('click', () => {
    window.clearTimeout(toastTimeout);
    toast.classList.add('toast-out');
    window.setTimeout(() => toast.remove(), 145);
  });

  toastRegion.appendChild(toast);
  toastTimeout = window.setTimeout(() => {
    toast.classList.add('toast-out');
    window.setTimeout(() => toast.remove(), 145);
  }, 2200);
}

function triggerHaptic(duration) {
  if (typeof navigator.vibrate === 'function') navigator.vibrate(duration);
}

/* Pull-to-Refresh Controller (Android Touch & Desktop Mouse) */
function getPageScrollTop() {
  return Math.max(window.scrollY || 0, document.documentElement.scrollTop || 0, document.body.scrollTop || 0);
}

function hasOpenDialog() {
  return allDialogs.some((dialog) => dialog && dialog.open);
}

function hasScrolledAncestor(target) {
  let node = target instanceof Element ? target : null;
  while (node && node !== document.body && node !== document.documentElement) {
    if (node.scrollTop > 0) return true;
    node = node.parentElement;
  }
  return false;
}

function isBlockedPullTarget(target, source) {
  if (!(target instanceof Element)) return true;
  const blockedSelector = source === 'mouse'
    ? 'input, textarea, select, button, a, label, [contenteditable="true"], dialog, .bottom-nav, .ui-popover, .toast-region, .filter-chips, .time-wheel-col'
    : 'input, textarea, select, [contenteditable="true"], dialog, .bottom-nav, .ui-popover, .toast-region, .filter-chips, .time-wheel-col';
  return Boolean(target.closest(blockedSelector));
}

function canStartPullToRefresh(target, source) {
  if (ptrState.isRefreshing) return false;
  if (document.body.classList.contains('is-booting')) return false;
  if (hasOpenDialog()) return false;
  if (activePopover && !activePopover.hidden) return false;
  if (getPageScrollTop() > 0) return false;
  if (isBlockedPullTarget(target, source)) return false;
  if (hasScrolledAncestor(target)) return false;
  if (source === 'mouse' && window.getSelection && window.getSelection().toString().trim()) return false;
  return true;
}

function applyPtrVisuals(distance, { settling = false } = {}) {
  const clamped = Math.max(0, Math.min(PTR_MAX_PULL, distance));
  const progress = Math.min(1, clamped / PTR_TRIGGER_DISTANCE);
  const pillY = clamped > 0 ? clamped - 44 : -48;
  const pillOpacity = clamped > 0 ? Math.min(1, progress * 1.35) : 0;
  const pillScale = 0.92 + 0.08 * progress;
  const contentY = Math.round(clamped * 0.72 * 10) / 10;

  ptrIndicator.classList.toggle('is-settling', settling);
  appShell.classList.toggle('is-ptr-settling', settling);

  if (clamped > 0 || ptrState.isRefreshing) {
    ptrIndicator.classList.add('is-active');
    appShell.classList.add('is-ptr-active');
    ptrIndicator.setAttribute('aria-hidden', 'false');
  }

  ptrIndicator.style.opacity = String(Math.round(pillOpacity * 1000) / 1000);
  ptrIndicator.style.transform = `translate3d(0, ${Math.round(pillY * 10) / 10}px, 0) scale(${Math.round(pillScale * 1000) / 1000})`;
  appShell.style.transform = contentY > 0 ? `translate3d(0, ${contentY}px, 0)` : 'translate3d(0, 0, 0)';

  if (!ptrState.isRefreshing) {
    const ready = clamped >= PTR_TRIGGER_DISTANCE;
    if (ready !== ptrState.isReady) {
      ptrState.isReady = ready;
      ptrIndicator.classList.toggle('is-ready', ready);
      ptrLabel.textContent = ready ? 'Lepaskan untuk memperbarui' : 'Tarik untuk memuat ulang';
      if (ready) triggerHaptic(6);
    }
  }
}

function schedulePtrVisualUpdate() {
  if (ptrState.rafId) return;
  ptrState.rafId = window.requestAnimationFrame(() => {
    ptrState.rafId = 0;
    if (!ptrState.isPulling || ptrState.isRefreshing) return;
    applyPtrVisuals(ptrState.pullDistance, { settling: false });
  });
}

function clearPtrStyles() {
  if (ptrState.rafId) {
    window.cancelAnimationFrame(ptrState.rafId);
    ptrState.rafId = 0;
  }
  if (ptrState.settleTimer) {
    window.clearTimeout(ptrState.settleTimer);
    ptrState.settleTimer = 0;
  }
  ptrState.pullDistance = 0;
  ptrState.isReady = false;
  ptrIndicator.classList.remove('is-active', 'is-settling', 'is-ready', 'is-refreshing', 'is-done');
  ptrIndicator.setAttribute('aria-hidden', 'true');
  ptrIndicator.style.opacity = '';
  ptrIndicator.style.transform = '';
  ptrLabel.textContent = 'Tarik untuk memuat ulang';
  appShell.classList.remove('is-ptr-active', 'is-ptr-settling');
  appShell.style.transform = '';
}

function collapsePtrIndicator(onComplete = null) {
  if (ptrState.settleTimer) {
    window.clearTimeout(ptrState.settleTimer);
    ptrState.settleTimer = 0;
  }
  applyPtrVisuals(0, { settling: true });
  const duration = prefersReducedMotion() ? 0 : 255;
  ptrState.settleTimer = window.setTimeout(() => {
    ptrState.settleTimer = 0;
    clearPtrStyles();
    if (onComplete) onComplete();
  }, duration);
}

function executePullRefresh() {
  if (ptrState.isRefreshing) return;
  ptrState.isRefreshing = true;
  ptrState.isReady = false;

  ptrIndicator.classList.remove('is-ready', 'is-done');
  ptrIndicator.classList.add('is-refreshing');
  ptrLabel.textContent = 'Memperbarui data...';
  applyPtrVisuals(PTR_HOLD_DISTANCE, { settling: true });
  triggerHaptic(10);

  const startedAt = performance.now();
  let failed = false;

  window.requestAnimationFrame(() => {
    try {
      refreshAppData();
    } catch {
      failed = true;
    }

    const elapsed = performance.now() - startedAt;
    const minWait = prefersReducedMotion() ? 0 : Math.max(0, PTR_MIN_DURATION_MS - elapsed);

    ptrState.settleTimer = window.setTimeout(() => {
      ptrState.settleTimer = 0;
      if (failed) {
        collapsePtrIndicator(() => {
          ptrState.isRefreshing = false;
          showToast('Gagal memuat ulang data.', 'danger');
        });
        return;
      }

      ptrIndicator.classList.remove('is-refreshing');
      ptrIndicator.classList.add('is-done');
      ptrLabel.textContent = 'Data diperbarui';
      triggerHaptic(6);

      const doneHold = prefersReducedMotion() ? 0 : PTR_DONE_DISPLAY_MS;
      ptrState.settleTimer = window.setTimeout(() => {
        ptrState.settleTimer = 0;
        collapsePtrIndicator(() => {
          ptrState.isRefreshing = false;
        });
      }, doneHold);
    }, minWait);
  });
}

function resetPtrTracking() {
  ptrState.tracking = false;
  ptrState.isPulling = false;
  ptrState.source = null;
  document.body.classList.remove('is-ptr-dragging');
}

function finishPullGesture(cancelled = false) {
  const wasPulling = ptrState.isPulling;
  const distance = ptrState.pullDistance;
  resetPtrTracking();

  if (ptrState.rafId) {
    window.cancelAnimationFrame(ptrState.rafId);
    ptrState.rafId = 0;
  }
  if (!wasPulling || ptrState.isRefreshing) return;

  if (!cancelled && distance >= PTR_TRIGGER_DISTANCE) {
    executePullRefresh();
  } else {
    collapsePtrIndicator();
  }
}

function bindPullToRefresh() {
  if (!appShell || !ptrIndicator || !ptrLabel) return;

  window.addEventListener('touchstart', (event) => {
    ptrState.lastTouchTime = Date.now();
    if (event.touches.length !== 1) {
      if (ptrState.isPulling) finishPullGesture(true);
      else resetPtrTracking();
      return;
    }
    if (!canStartPullToRefresh(event.target, 'touch')) return;
    const touch = event.touches[0];
    ptrState.tracking = true;
    ptrState.isPulling = false;
    ptrState.source = 'touch';
    ptrState.startX = touch.clientX;
    ptrState.startY = touch.clientY;
    ptrState.pullDistance = 0;
  }, { passive: true });

  window.addEventListener('touchmove', (event) => {
    if (!ptrState.tracking || ptrState.source !== 'touch' || ptrState.isRefreshing) return;
    if (event.touches.length !== 1) {
      finishPullGesture(true);
      return;
    }
    const touch = event.touches[0];
    const deltaX = touch.clientX - ptrState.startX;
    const deltaY = touch.clientY - ptrState.startY;

    if (!ptrState.isPulling) {
      if (getPageScrollTop() > 0 || deltaY < 0) {
        resetPtrTracking();
        return;
      }
      if (Math.abs(deltaX) > PTR_ACTIVATION_SLOP && Math.abs(deltaX) >= deltaY) {
        resetPtrTracking();
        return;
      }
      if (deltaY > PTR_ACTIVATION_SLOP && deltaY > Math.abs(deltaX) * 1.4) {
        ptrState.isPulling = true;
        touchStart = null;
        if (ptrState.settleTimer) {
          window.clearTimeout(ptrState.settleTimer);
          ptrState.settleTimer = 0;
        }
      } else {
        return;
      }
    }

    if (event.cancelable) event.preventDefault();
    const effectiveDelta = Math.max(0, deltaY - PTR_ACTIVATION_SLOP);
    ptrState.pullDistance = effectiveDelta > 0 ? PTR_MAX_PULL * (1 - Math.exp(-effectiveDelta / 150)) : 0;
    schedulePtrVisualUpdate();
  }, { passive: false });

  window.addEventListener('touchend', () => {
    if (ptrState.source !== 'touch') return;
    finishPullGesture(false);
  }, { passive: true });

  window.addEventListener('touchcancel', () => {
    if (ptrState.source !== 'touch') return;
    finishPullGesture(true);
  }, { passive: true });

  window.addEventListener('mousedown', (event) => {
    if (event.button !== 0) return;
    if (Date.now() - ptrState.lastTouchTime < 600) return;
    if (!canStartPullToRefresh(event.target, 'mouse')) return;
    ptrState.tracking = true;
    ptrState.isPulling = false;
    ptrState.source = 'mouse';
    ptrState.startX = event.clientX;
    ptrState.startY = event.clientY;
    ptrState.pullDistance = 0;
  });

  window.addEventListener('mousemove', (event) => {
    if (!ptrState.tracking || ptrState.source !== 'mouse' || ptrState.isRefreshing) return;
    if ((event.buttons & 1) === 0) {
      finishPullGesture(true);
      return;
    }
    const deltaX = event.clientX - ptrState.startX;
    const deltaY = event.clientY - ptrState.startY;

    if (!ptrState.isPulling) {
      if (getPageScrollTop() > 0 || deltaY < 0) {
        resetPtrTracking();
        return;
      }
      if (Math.abs(deltaX) > PTR_ACTIVATION_SLOP && Math.abs(deltaX) >= deltaY) {
        resetPtrTracking();
        return;
      }
      if (deltaY > PTR_ACTIVATION_SLOP && deltaY > Math.abs(deltaX) * 1.5) {
        ptrState.isPulling = true;
        document.body.classList.add('is-ptr-dragging');
        if (ptrState.settleTimer) {
          window.clearTimeout(ptrState.settleTimer);
          ptrState.settleTimer = 0;
        }
      } else {
        return;
      }
    }

    event.preventDefault();
    const effectiveDelta = Math.max(0, deltaY - PTR_ACTIVATION_SLOP);
    ptrState.pullDistance = effectiveDelta > 0 ? PTR_MAX_PULL * (1 - Math.exp(-effectiveDelta / 150)) : 0;
    schedulePtrVisualUpdate();
  });

  window.addEventListener('mouseup', () => {
    if (ptrState.source !== 'mouse') return;
    finishPullGesture(false);
  });

  window.addEventListener('blur', () => {
    if (ptrState.tracking || ptrState.isPulling) finishPullGesture(true);
  });
}

/* Schedule Reminder & Notification System (Platform-Compatible, Zero Duplicate) */
function formatReminderLeadLabel(minutes) {
  return minutes === 60 ? '1 jam' : `${minutes} menit`;
}

function canUseNativeBrowserNotifications() {
  return typeof window.Notification === 'function' && Boolean(window.isSecureContext);
}

function loadScheduleReminderPrefs() {
  const raw = localStorage.getItem('azkaScheduleReminderPrefs');
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        const lead = Number(parsed.leadMinutes);
        reminderPrefs = {
          enabled: parsed.enabled !== false,
          leadMinutes: VALID_REMINDER_LEADS.includes(lead) ? lead : 15
        };
        return;
      }
    } catch {
      // Fallback to defaults below
    }
  }
  reminderPrefs = { enabled: true, leadMinutes: 15 };
}

function saveScheduleReminderPrefs() {
  localStorage.setItem('azkaScheduleReminderPrefs', JSON.stringify(reminderPrefs));
}

function pruneSentScheduleReminders(nowMs = Date.now()) {
  const maxAgeMs = 36 * 60 * 60 * 1000;
  let pruned = false;
  const nextLog = {};
  const keys = Object.keys(sentScheduleReminders);
  for (let i = 0; i < keys.length; i += 1) {
    const key = keys[i];
    const ts = Number(sentScheduleReminders[key]);
    if (Number.isFinite(ts) && nowMs - ts < maxAgeMs) {
      nextLog[key] = ts;
    } else {
      pruned = true;
    }
  }
  sentScheduleReminders = nextLog;
  return pruned;
}

function loadSentScheduleReminders() {
  const raw = localStorage.getItem('azkaSentScheduleReminders');
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      sentScheduleReminders = parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      sentScheduleReminders = {};
    }
  } else {
    sentScheduleReminders = {};
  }
  if (pruneSentScheduleReminders()) {
    localStorage.setItem('azkaSentScheduleReminders', JSON.stringify(sentScheduleReminders));
  }
}

function markScheduleReminderSent(occurrenceKey, nowMs = Date.now()) {
  sentScheduleReminders[occurrenceKey] = nowMs;
  pruneSentScheduleReminders(nowMs);
  localStorage.setItem('azkaSentScheduleReminders', JSON.stringify(sentScheduleReminders));
}

function buildReminderOccurrenceKey(item, dateStr) {
  return `${item.id}|${dateStr}|${item.startTime}`;
}

function getScheduleStartTimestamp(date, timeStr) {
  const totalMinutes = parseTimeToMinutes(timeStr);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), hours, minutes, 0, 0).getTime();
}

function getUpcomingReminderCandidates(now = new Date(), daysAhead = 2) {
  const leadMs = reminderPrefs.leadMinutes * 60 * 1000;
  const candidates = [];

  for (let offset = 0; offset < daysAhead; offset += 1) {
    const dateObj = addDays(now, offset);
    const dateStr = localDateString(dateObj);
    const items = getEffectiveSchedulesForDate(dateObj);

    for (let i = 0; i < items.length; i += 1) {
      const item = items[i];
      if (item.status === 'cancelled') continue;
      const startMs = getScheduleStartTimestamp(dateObj, item.startTime);
      const triggerAtMs = startMs - leadMs;
      candidates.push({
        item,
        date: dateObj,
        dateStr,
        dayOffset: offset,
        startMs,
        triggerAtMs,
        occurrenceKey: buildReminderOccurrenceKey(item, dateStr)
      });
    }
  }

  return candidates.sort((a, b) => a.startMs - b.startMs);
}

function dismissScheduleReminderCard(card) {
  if (!card || !card.isConnected || card.classList.contains('is-leaving')) return;
  card.classList.add('is-leaving');
  const delay = prefersReducedMotion() ? 0 : 165;
  window.setTimeout(() => card.remove(), delay);
}

function showScheduleReminderCard(item, dateStr, minutesRemaining) {
  if (!scheduleReminderRegion) return;
  const subjectRec = resolveScheduleSubject(item);
  const subjectColor = item.subjectColor || subjectRec?.color || '#2563eb';
  const roomText = item.room || 'Ruangan belum diatur';
  const safeMins = Math.max(1, Math.round(minutesRemaining));
  const leadCopy = safeMins >= 58 && safeMins <= 62 ? '1 jam lagi' : `${safeMins} menit lagi`;

  const card = document.createElement('div');
  card.className = 'schedule-reminder-card';
  card.setAttribute('role', 'alert');
  card.style.setProperty('--subject-color', subjectColor);
  card.dataset.reminderKey = buildReminderOccurrenceKey(item, dateStr);

  const iconWrap = document.createElement('span');
  iconWrap.className = 'schedule-reminder-icon';
  iconWrap.appendChild(createIcon('bell-ring'));

  const copy = document.createElement('div');
  copy.className = 'schedule-reminder-copy';

  const eyebrow = document.createElement('p');
  eyebrow.className = 'schedule-reminder-eyebrow';
  eyebrow.textContent = `Pengingat Kuliah · ${leadCopy}`;

  const title = document.createElement('p');
  title.className = 'schedule-reminder-title';
  title.textContent = item.subject;

  const meta = document.createElement('p');
  meta.className = 'schedule-reminder-meta';
  meta.textContent = `${formatClock(item.startTime)} – ${formatClock(item.endTime)} · ${roomText}`;

  const actions = document.createElement('div');
  actions.className = 'schedule-reminder-actions';
  const link = document.createElement('a');
  link.className = 'schedule-reminder-link';
  link.href = '#/schedule';
  link.textContent = 'Lihat Jadwal';
  link.addEventListener('click', () => {
    selectedScheduleDate = dateStr;
    scheduleViewMode = 'daily';
    dismissScheduleReminderCard(card);
  });
  actions.appendChild(link);

  copy.append(eyebrow, title, meta, actions);

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'schedule-reminder-close';
  closeBtn.setAttribute('aria-label', 'Tutup pengingat kuliah');
  closeBtn.appendChild(createIcon('x'));
  closeBtn.addEventListener('click', () => dismissScheduleReminderCard(card));

  card.append(iconWrap, copy, closeBtn);
  scheduleReminderRegion.appendChild(card);

  window.setTimeout(() => dismissScheduleReminderCard(card), 12000);
}

function dispatchScheduleReminder(candidate, nowMs = Date.now()) {
  const { item, dateStr, startMs, occurrenceKey } = candidate;
  if (sentScheduleReminders[occurrenceKey]) return false;

  markScheduleReminderSent(occurrenceKey, nowMs);
  const minutesRemaining = Math.max(1, Math.round((startMs - nowMs) / 60000));
  const roomText = item.room || 'Ruangan belum diatur';
  const lecturerText = item.lecturer || resolveScheduleSubject(item)?.lecturer || '';

  showScheduleReminderCard(item, dateStr, minutesRemaining);
  triggerHaptic([12, 60, 12]);

  if (canUseNativeBrowserNotifications() && window.Notification.permission === 'granted') {
    try {
      const leadCopy = minutesRemaining >= 58 && minutesRemaining <= 62 ? '1 jam lagi' : `${minutesRemaining} menit lagi`;
      const bodyParts = [
        `${formatClock(item.startTime)} – ${formatClock(item.endTime)}`,
        roomText,
        lecturerText
      ].filter(Boolean);
      const nativeNotif = new window.Notification(`Kuliah ${leadCopy}: ${item.subject}`, {
        body: bodyParts.join(' · '),
        icon: './Image/favicon.png',
        tag: occurrenceKey
      });
      nativeNotif.onclick = () => {
        window.focus();
        selectedScheduleDate = dateStr;
        scheduleViewMode = 'daily';
        location.hash = '#/schedule';
        nativeNotif.close();
      };
    } catch {
      // Fallback already shown via in-app reminder card
    }
  }

  return true;
}

function checkAndDispatchClassReminders(now = new Date()) {
  if (!reminderPrefs.enabled) return [];
  const nowMs = now.getTime();
  const candidates = getUpcomingReminderCandidates(now, 2);
  const dispatched = [];

  for (let i = 0; i < candidates.length; i += 1) {
    const candidate = candidates[i];
    const minutesUntilStart = (candidate.startMs - nowMs) / 60000;
    if (minutesUntilStart > 0 && minutesUntilStart <= reminderPrefs.leadMinutes) {
      if (dispatchScheduleReminder(candidate, nowMs)) {
        dispatched.push(candidate);
      }
    }
  }
  return dispatched;
}

function updateReminderSettingsUI(now = new Date()) {
  if (!scheduleReminderToggle || !reminderLeadOptions || !reminderNextText) return;

  scheduleReminderToggle.checked = reminderPrefs.enabled;
  reminderSettingsBody.classList.toggle('is-disabled', !reminderPrefs.enabled);

  reminderLeadOptions.querySelectorAll('[data-reminder-lead]').forEach((btn) => {
    const isActive = Number(btn.dataset.reminderLead) === reminderPrefs.leadMinutes;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-checked', String(isActive));
    btn.disabled = !reminderPrefs.enabled;
  });

  if (!reminderPrefs.enabled) {
    reminderNextText.textContent = 'Pengingat jadwal perkuliahan sedang nonaktif.';
  } else {
    const nowMs = now.getTime();
    const candidates = getUpcomingReminderCandidates(now, 8);
    const nextCandidate = candidates.find((c) => c.startMs > nowMs && !sentScheduleReminders[c.occurrenceKey]);
    if (nextCandidate) {
      const triggerDate = new Date(nextCandidate.triggerAtMs);
      const triggerTimeStr = `${String(triggerDate.getHours()).padStart(2, '0')}.${String(triggerDate.getMinutes()).padStart(2, '0')}`;
      const triggerDayStr = localDateString(triggerDate);
      const todayStr = localDateString(now);
      const tomorrowStr = localDateString(addDays(now, 1));
      const dayText = triggerDayStr === todayStr
        ? 'Hari ini'
        : triggerDayStr === tomorrowStr
          ? 'Besok'
          : scheduleDayFullNames[getIsoDayOfWeek(triggerDate) - 1];
      reminderNextText.textContent =
        `Pengingat berikutnya: ${nextCandidate.item.subject} · ${dayText}, ${triggerTimeStr} (${formatReminderLeadLabel(reminderPrefs.leadMinutes)} sebelum mulai)`;
    } else {
      reminderNextText.textContent = 'Belum ada jadwal perkuliahan aktif untuk diingatkan.';
    }
  }

  if (canUseNativeBrowserNotifications()) {
    const perm = window.Notification.permission;
    if (perm === 'granted') {
      reminderPermissionTitle.textContent = 'Notifikasi browser aktif';
      reminderPermissionDesc.textContent = 'Pengingat akan tampil di browser dan di dalam aplikasi.';
      requestBrowserNotifBtn.hidden = true;
    } else if (perm === 'denied') {
      reminderPermissionTitle.textContent = 'Notifikasi browser diblokir';
      reminderPermissionDesc.textContent = 'Izinkan di pengaturan browser jika ingin notifikasi sistem. Pengingat dalam aplikasi tetap aktif.';
      requestBrowserNotifBtn.hidden = true;
    } else {
      reminderPermissionTitle.textContent = 'Notifikasi browser';
      reminderPermissionDesc.textContent = 'Aktifkan agar pengingat tetap muncul saat tab berada di latar belakang.';
      requestBrowserNotifBtn.hidden = false;
    }
  } else {
    reminderPermissionTitle.textContent = 'Notifikasi dalam aplikasi aktif';
    reminderPermissionDesc.textContent = 'Pengingat muncul otomatis di dalam aplikasi saat halaman terbuka.';
    requestBrowserNotifBtn.hidden = true;
  }
}

function rescheduleClassReminders(now = new Date()) {
  if (scheduleReminderTimer) {
    window.clearTimeout(scheduleReminderTimer);
    scheduleReminderTimer = 0;
  }

  if (!reminderPrefs.enabled) {
    updateReminderSettingsUI(now);
    return null;
  }

  checkAndDispatchClassReminders(now);

  const nowMs = now.getTime();
  const candidates = getUpcomingReminderCandidates(now, 2);
  let nextTrigger = null;

  for (let i = 0; i < candidates.length; i += 1) {
    const candidate = candidates[i];
    if (sentScheduleReminders[candidate.occurrenceKey]) continue;
    if (candidate.triggerAtMs > nowMs) {
      nextTrigger = candidate;
      break;
    }
  }

  if (nextTrigger) {
    const delayMs = Math.min(Math.max(500, nextTrigger.triggerAtMs - nowMs), 6 * 60 * 60 * 1000);
    scheduleReminderTimer = window.setTimeout(() => {
      scheduleReminderTimer = 0;
      rescheduleClassReminders(new Date());
    }, delayMs);
  }

  updateReminderSettingsUI(now);
  return nextTrigger;
}

function bindScheduleReminderEvents() {
  if (scheduleReminderToggle) {
    scheduleReminderToggle.addEventListener('change', () => {
      reminderPrefs.enabled = scheduleReminderToggle.checked;
      saveScheduleReminderPrefs();
      rescheduleClassReminders();
      showToast(
        reminderPrefs.enabled
          ? `Pengingat kuliah aktif (${formatReminderLeadLabel(reminderPrefs.leadMinutes)} sebelum kelas).`
          : 'Pengingat kuliah dinonaktifkan.',
        'info'
      );
    });
  }

  if (reminderLeadOptions) {
    reminderLeadOptions.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-reminder-lead]');
      if (!btn || !reminderPrefs.enabled) return;
      const nextLead = Number(btn.dataset.reminderLead);
      if (!VALID_REMINDER_LEADS.includes(nextLead) || reminderPrefs.leadMinutes === nextLead) return;
      reminderPrefs.leadMinutes = nextLead;
      saveScheduleReminderPrefs();
      rescheduleClassReminders();
      showToast(`Pengingat diatur ${formatReminderLeadLabel(nextLead)} sebelum kuliah.`, 'success');
    });
  }

  if (requestBrowserNotifBtn) {
    requestBrowserNotifBtn.addEventListener('click', async () => {
      if (!canUseNativeBrowserNotifications()) return;
      try {
        const result = await window.Notification.requestPermission();
        updateReminderSettingsUI();
        if (result === 'granted') {
          showToast('Notifikasi browser diaktifkan.', 'success');
        } else {
          showToast('Pengingat tetap aktif di dalam aplikasi.', 'info');
        }
      } catch {
        updateReminderSettingsUI();
      }
    });
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      rescheduleClassReminders(new Date());
    }
  });
}

function startScheduleReminderEngine() {
  scheduleReminderInitialized = true;
  rescheduleClassReminders(new Date());
  if (scheduleReminderInterval) window.clearInterval(scheduleReminderInterval);
  scheduleReminderInterval = window.setInterval(() => {
    rescheduleClassReminders(new Date());
  }, 30000);
}

/* Academic Semester Management Controller */
function getAllSemesterStatsMap() {
  const statsMap = new Map();
  for (let i = 0; i < semesters.length; i += 1) {
    statsMap.set(semesters[i].id, { subjects: 0, schedules: 0, tasks: 0 });
  }
  const bump = (semId, key) => {
    const id = semId || activeSemesterId;
    let entry = statsMap.get(id);
    if (!entry) {
      entry = { subjects: 0, schedules: 0, tasks: 0 };
      statsMap.set(id, entry);
    }
    entry[key] += 1;
  };
  for (let i = 0; i < subjects.length; i += 1) bump(subjects[i].semesterId, 'subjects');
  for (let i = 0; i < schedules.length; i += 1) bump(schedules[i].semesterId, 'schedules');
  for (let i = 0; i < tasks.length; i += 1) bump(tasks[i].semesterId, 'tasks');
  return statsMap;
}

function getSemesterStats(semesterId) {
  return getAllSemesterStatsMap().get(semesterId) || { subjects: 0, schedules: 0, tasks: 0 };
}

function renderSettingsSemesters() {
  if (!settingsSemesterList || !activeSemesterSummary || !settingsSemesterCount) return;
  settingsSemesterCount.textContent = `${semesters.length} semester`;

  const statsMap = getAllSemesterStatsMap();
  const activeSem = getActiveSemester();
  const activeStats = statsMap.get(activeSem.id) || { subjects: 0, schedules: 0, tasks: 0 };

  const summaryCopy = document.createElement('div');
  summaryCopy.className = 'semester-active-copy';
  const summaryEyebrow = document.createElement('p');
  summaryEyebrow.className = 'eyebrow';
  summaryEyebrow.textContent = activeSem.status === 'archived' ? 'Semester terpilih (Arsip)' : 'Semester aktif saat ini';
  const summaryTitle = document.createElement('p');
  summaryTitle.className = 'semester-active-title';
  summaryTitle.textContent = `${activeSem.name} · ${activeSem.term} ${activeSem.academicYear}`;
  const summaryMeta = document.createElement('p');
  summaryMeta.className = 'semester-active-meta';
  summaryMeta.textContent = `${activeStats.subjects} mata kuliah · ${activeStats.schedules} jadwal · ${activeStats.tasks} tugas`;
  summaryCopy.append(summaryEyebrow, summaryTitle, summaryMeta);

  const editYearBtn = document.createElement('button');
  editYearBtn.type = 'button';
  editYearBtn.className = 'secondary-button compact-button';
  editYearBtn.dataset.semesterAction = 'edit';
  editYearBtn.dataset.semesterId = activeSem.id;
  editYearBtn.textContent = 'Atur Tahun Akademik';

  activeSemesterSummary.replaceChildren(summaryCopy, editYearBtn);

  const viewSemId = getEffectiveViewingSemesterId();
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < semesters.length; i += 1) {
    const sem = semesters[i];
    const isActive = sem.id === activeSemesterId;
    const isArchived = sem.status === 'archived';
    const isViewing = sem.id === viewSemId;
    const stats = statsMap.get(sem.id) || { subjects: 0, schedules: 0, tasks: 0 };

    const row = document.createElement('div');
    row.className = `semester-manage-item${isActive ? ' is-active' : ''}${isArchived ? ' is-archived' : ''}${isViewing ? ' is-viewing' : ''}`;
    row.dataset.semesterId = sem.id;

    const copy = document.createElement('div');
    copy.className = 'semester-manage-copy';

    const top = document.createElement('div');
    top.className = 'semester-manage-top';

    const statusPill = document.createElement('span');
    const statusClass = isActive && !isArchived ? 'active' : isArchived ? 'archived' : 'inactive';
    statusPill.className = `semester-status-pill semester-status-pill--${statusClass}`;
    statusPill.textContent = isActive && !isArchived ? 'Aktif' : isArchived ? 'Arsip' : 'Siap dipakai';

    const yearPill = document.createElement('span');
    yearPill.className = 'semester-year-pill';
    yearPill.textContent = `${sem.term} · ${sem.academicYear}`;

    top.append(statusPill, yearPill);

    const nameEl = document.createElement('p');
    nameEl.className = 'subject-manage-name';
    nameEl.textContent = sem.name;

    const statsEl = document.createElement('p');
    statsEl.className = 'semester-manage-stats';
    statsEl.textContent = `${stats.subjects} MK · ${stats.schedules} jadwal · ${stats.tasks} tugas`;

    copy.append(top, nameEl, statsEl);

    const actions = document.createElement('div');
    actions.className = 'semester-manage-actions';

    const viewBtn = document.createElement('button');
    viewBtn.type = 'button';
    viewBtn.className = `semester-inline-btn${isViewing ? ' is-primary' : ''}`;
    viewBtn.dataset.semesterAction = 'view';
    viewBtn.dataset.semesterId = sem.id;
    viewBtn.textContent = isViewing ? 'Ditampilkan' : 'Lihat Data';
    actions.appendChild(viewBtn);

    if (!isActive || isArchived) {
      const activateBtn = document.createElement('button');
      activateBtn.type = 'button';
      activateBtn.className = 'semester-inline-btn is-primary';
      activateBtn.dataset.semesterAction = 'activate';
      activateBtn.dataset.semesterId = sem.id;
      activateBtn.textContent = 'Aktifkan';
      actions.appendChild(activateBtn);
    }

    if (!isArchived) {
      const archiveBtn = document.createElement('button');
      archiveBtn.type = 'button';
      archiveBtn.className = 'semester-inline-btn';
      archiveBtn.dataset.semesterAction = 'archive';
      archiveBtn.dataset.semesterId = sem.id;
      archiveBtn.textContent = 'Arsipkan';
      actions.appendChild(archiveBtn);
    }

    const editBtn = makeButton('subject-action-btn', `Edit ${sem.name}`, 'pencil');
    editBtn.dataset.semesterAction = 'edit';
    editBtn.dataset.semesterId = sem.id;
    actions.appendChild(editBtn);

    row.append(copy, actions);
    fragment.appendChild(row);
  }
  settingsSemesterList.replaceChildren(fragment);
}

function renderSemesterScopeBar() {
  if (!settingsSemesterScopeBar || !semesterScopeChips || !semesterScopeCaption) return;
  const viewSemId = getEffectiveViewingSemesterId();
  const viewSem = getSemesterById(viewSemId) || getActiveSemester();
  const isArchiveView = viewSem.status === 'archived' || viewSem.id !== activeSemesterId;
  const stats = getSemesterStats(viewSem.id);

  settingsSemesterScopeBar.classList.toggle('is-viewing-archive', isArchiveView);
  resetSemesterScopeBtn.hidden = viewSem.id === activeSemesterId;
  semesterScopeCaption.textContent = viewSem.status === 'archived'
    ? `Arsip ${viewSem.name} (${viewSem.academicYear}) · ${stats.tasks} tugas tetap tersimpan`
    : `Menampilkan ${viewSem.name} (${viewSem.academicYear}) · ${stats.subjects} MK & ${stats.schedules} jadwal`;

  const frag = document.createDocumentFragment();
  for (let i = 0; i < semesters.length; i += 1) {
    const sem = semesters[i];
    const isSelected = sem.id === viewSemId;
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = `filter-chip${isSelected ? ' is-active' : ''}`;
    chip.setAttribute('role', 'tab');
    chip.setAttribute('aria-selected', String(isSelected));
    chip.dataset.scopeSemesterId = sem.id;
    const tag = sem.id === activeSemesterId && sem.status !== 'archived'
      ? ' · Aktif'
      : sem.status === 'archived'
        ? ' · Arsip'
        : '';
    chip.textContent = `${sem.name} (${sem.academicYear})${tag}`;
    frag.appendChild(chip);
  }
  semesterScopeChips.replaceChildren(frag);
}

function setViewingSemester(semesterId, scrollToScope = false) {
  if (!getSemesterById(semesterId)) return;
  viewingSemesterId = semesterId;
  renderSettingsSemesters();
  renderSemesterScopeBar();
  renderSettingsSubjects();
  renderSettingsSchedules();
  if (scrollToScope && settingsSemesterScopeBar) {
    settingsSemesterScopeBar.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
  }
}

function activateSemester(semesterId) {
  const target = getSemesterById(semesterId);
  if (!target) return;

  for (let i = 0; i < semesters.length; i += 1) {
    if (semesters[i].id === semesterId) {
      semesters[i].status = 'active';
    } else if (semesters[i].status === 'active') {
      semesters[i].status = 'inactive';
    }
  }

  activeSemesterId = target.id;
  viewingSemesterId = target.id;
  selectedSubject = '';
  cachedTaskIndex = null;
  cachedTaskIndexSemester = '';
  rebuildSubjectMap();
  subjectsVersion += 1;
  saveSemesters();
  updateSubjectFilterUI();
  invalidatePages();
  renderSettingsSemesters();
  renderSemesterScopeBar();
  renderSettingsSubjects();
  renderSettingsSchedules();
  dirtyPages.delete('settings');
  rescheduleClassReminders();
  showToast(`Semester aktif: ${target.name} (${target.academicYear}).`, 'success');
}

function archiveSemester(semesterId) {
  const target = getSemesterById(semesterId);
  if (!target || target.status === 'archived') return;

  target.status = 'archived';

  if (activeSemesterId === semesterId) {
    const replacement = semesters.find((s) => s.id !== semesterId && s.status !== 'archived');
    if (replacement) {
      replacement.status = 'active';
      activeSemesterId = replacement.id;
      viewingSemesterId = replacement.id;
    }
  }

  selectedSubject = '';
  cachedTaskIndex = null;
  cachedTaskIndexSemester = '';
  rebuildSubjectMap();
  subjectsVersion += 1;
  saveSemesters();
  updateSubjectFilterUI();
  invalidatePages();
  renderSettingsSemesters();
  renderSemesterScopeBar();
  renderSettingsSubjects();
  renderSettingsSchedules();
  dirtyPages.delete('settings');
  rescheduleClassReminders();
  showToast(`${target.name} diarsipkan. Arsip tugas & jadwal tetap tersimpan.`, 'info');
}

function openSemesterForm(semester = null) {
  semesterForm.reset();
  semesterNameInput.classList.remove('is-invalid');
  semesterYearInput.classList.remove('is-invalid');
  semesterNameError.hidden = true;
  semesterYearError.hidden = true;

  const isEdit = Boolean(semester);
  editingSemesterId = isEdit ? semester.id : null;

  document.getElementById('semesterDialogEyebrow').textContent = isEdit ? 'Ubah semester' : 'Semester baru';
  document.getElementById('semesterDialogTitle').textContent = isEdit ? 'Edit Semester Akademik' : 'Buat Semester Baru';
  document.getElementById('saveSemesterBtn').querySelector('span').textContent = isEdit ? 'Simpan perubahan' : 'Buat semester';

  if (isEdit) {
    semesterNameInput.value = semester.name || '';
    semesterYearInput.value = semester.academicYear || '';
    const termRadio = semesterForm.querySelector(`input[name="semesterTerm"][value="${semester.term || 'Ganjil'}"]`);
    if (termRadio) termRadio.checked = true;
    semesterSetActiveToggle.checked = semester.id === activeSemesterId && semester.status !== 'archived';
    semesterArchivePrevRow.hidden = true;
  } else {
    const activeSem = getActiveSemester();
    const numMatch = String(activeSem?.name || '').match(/(\d+)/);
    const nextNum = numMatch ? Number(numMatch[1]) + 1 : semesters.length + 1;
    semesterNameInput.value = `Semester ${nextNum}`;
    semesterYearInput.value = activeSem?.academicYear || '2026/2027';
    const nextTerm = activeSem?.term === 'Ganjil' ? 'Genap' : 'Ganjil';
    const termRadio = semesterForm.querySelector(`input[name="semesterTerm"][value="${nextTerm}"]`);
    if (termRadio) termRadio.checked = true;
    semesterSetActiveToggle.checked = true;
    semesterArchivePrevToggle.checked = true;
    semesterArchivePrevRow.hidden = false;
  }

  openDialog(semesterFormDialog, null, () => {
    if (!isMobileViewport()) {
      semesterNameInput.focus({ preventScroll: true });
      semesterNameInput.select();
    }
  });
}

function resetSemesterForm() {
  semesterForm.reset();
  editingSemesterId = null;
  semesterNameInput.classList.remove('is-invalid');
  semesterYearInput.classList.remove('is-invalid');
  semesterNameError.hidden = true;
  semesterYearError.hidden = true;
}

function handleSemesterFormSubmit(event) {
  event.preventDefault();
  const name = semesterNameInput.value.trim();
  const academicYear = semesterYearInput.value.trim();
  const term = semesterForm.querySelector('input[name="semesterTerm"]:checked')?.value || 'Ganjil';

  if (!name) {
    semesterNameError.hidden = false;
    semesterNameInput.classList.remove('is-invalid');
    void semesterNameInput.offsetWidth;
    semesterNameInput.classList.add('is-invalid');
    semesterNameInput.focus();
    return;
  }
  if (!academicYear) {
    semesterYearError.hidden = false;
    semesterYearInput.classList.remove('is-invalid');
    void semesterYearInput.offsetWidth;
    semesterYearInput.classList.add('is-invalid');
    semesterYearInput.focus();
    return;
  }

  const makeActive = semesterSetActiveToggle.checked;

  if (editingSemesterId) {
    const target = getSemesterById(editingSemesterId);
    if (!target) {
      closeDialog(semesterFormDialog);
      return;
    }
    target.name = name;
    target.academicYear = academicYear;
    target.term = term;
    if (makeActive) {
      for (let i = 0; i < semesters.length; i += 1) {
        if (semesters[i].id === target.id) semesters[i].status = 'active';
        else if (semesters[i].status === 'active') semesters[i].status = 'inactive';
      }
      activeSemesterId = target.id;
      viewingSemesterId = target.id;
    }
    saveSemesters();
    cachedTaskIndex = null;
    cachedTaskIndexSemester = '';
    rebuildSubjectMap();
    subjectsVersion += 1;
    invalidatePages();
    closeDialog(semesterFormDialog, null, () => {
      renderSettingsSemesters();
      renderSemesterScopeBar();
      renderSettingsSubjects();
      renderSettingsSchedules();
      rescheduleClassReminders();
      showToast('Informasi semester diperbarui.', 'success');
    });
    return;
  }

  const shouldArchivePrev = makeActive && semesterArchivePrevToggle.checked;
  if (makeActive) {
    for (let i = 0; i < semesters.length; i += 1) {
      if (semesters[i].id === activeSemesterId) {
        semesters[i].status = shouldArchivePrev ? 'archived' : 'inactive';
      } else if (semesters[i].status === 'active') {
        semesters[i].status = 'inactive';
      }
    }
  }

  const newSemester = {
    id: `sem-${Date.now()}`,
    name,
    term,
    academicYear,
    status: makeActive ? 'active' : 'inactive',
    createdAt: new Date().toISOString()
  };
  semesters.unshift(newSemester);

  if (makeActive) {
    activeSemesterId = newSemester.id;
    viewingSemesterId = newSemester.id;
    selectedSubject = '';
  }

  saveSemesters();
  cachedTaskIndex = null;
  cachedTaskIndexSemester = '';
  rebuildSubjectMap();
  subjectsVersion += 1;
  updateSubjectFilterUI();
  invalidatePages();
  closeDialog(semesterFormDialog, null, () => {
    renderSettingsSemesters();
    renderSemesterScopeBar();
    renderSettingsSubjects();
    renderSettingsSchedules();
    rescheduleClassReminders();
    showToast(
      shouldArchivePrev
        ? `${name} aktif. Semester sebelumnya diarsipkan dengan aman.`
        : `${name} berhasil dibuat.`,
      'success'
    );
  });
}

function bindSemesterEvents() {
  document.getElementById('addSemesterBtn')?.addEventListener('click', () => openSemesterForm());
  document.getElementById('closeSemesterForm')?.addEventListener('click', () => closeDialog(semesterFormDialog));
  document.getElementById('cancelSemesterForm')?.addEventListener('click', () => closeDialog(semesterFormDialog));
  semesterForm?.addEventListener('submit', handleSemesterFormSubmit);
  registerDialogDismiss(semesterFormDialog, resetSemesterForm);

  semesterNameInput?.addEventListener('input', () => {
    if (semesterNameInput.value.trim()) {
      semesterNameInput.classList.remove('is-invalid');
      semesterNameError.hidden = true;
    }
  });
  semesterYearInput?.addEventListener('input', () => {
    if (semesterYearInput.value.trim()) {
      semesterYearInput.classList.remove('is-invalid');
      semesterYearError.hidden = true;
    }
  });
  semesterSetActiveToggle?.addEventListener('change', () => {
    if (!editingSemesterId) {
      semesterArchivePrevRow.hidden = !semesterSetActiveToggle.checked;
    }
  });

  semesterScopeChips?.addEventListener('click', (event) => {
    const chip = event.target.closest('[data-scope-semester-id]');
    if (!chip) return;
    setViewingSemester(chip.dataset.scopeSemesterId, false);
  });

  resetSemesterScopeBtn?.addEventListener('click', () => {
    setViewingSemester(activeSemesterId, false);
  });

  const handleSemesterActionClick = (event) => {
    const actionBtn = event.target.closest('[data-semester-action]');
    if (!actionBtn) return;
    const semId = actionBtn.dataset.semesterId;
    const action = actionBtn.dataset.semesterAction;
    if (!semId) return;
    if (action === 'view') setViewingSemester(semId, true);
    else if (action === 'activate') activateSemester(semId);
    else if (action === 'archive') archiveSemester(semId);
    else if (action === 'edit') {
      const target = getSemesterById(semId);
      if (target) openSemesterForm(target);
    }
  };
  activeSemesterSummary?.addEventListener('click', handleSemesterActionClick);
  settingsSemesterList?.addEventListener('click', handleSemesterActionClick);

  const settingsCategoryNav = document.getElementById('settingsCategoryNav');
  settingsCategoryNav?.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-settings-jump]');
    if (!btn) return;
    const targetId = btn.dataset.settingsJump;
    const targetEl = targetId ? document.getElementById(targetId) : null;
    settingsCategoryNav.querySelectorAll('[data-settings-jump]').forEach((item) => {
      const active = item === btn;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-current', active ? 'true' : 'false');
    });
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }
  });
}

initialize();
