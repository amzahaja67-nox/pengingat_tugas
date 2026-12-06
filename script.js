const defaultSubjects = [
  'Sosiologi Perdesaan',
  'Penulisan Karya Ilmiah dan Publikasi',
  'Analisis dan Perancangan Sistem Informasi',
  'Struktur Data dan Algoritma',
  'Sistem Operasi dan Infrastruktur TI',
  'Pemrograman Berorientasi Objek',
  'Sistem Pendukung Keputusan'
];

let subjects = [];

const priorityLabels = {
  low: 'Rendah',
  medium: 'Sedang',
  high: 'Tinggi',
  urgent: 'Mendesak'
};

const routeTitles = {
  home: 'Beranda',
  tasks: 'Tugas',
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
const deleteSubjectDialog = document.getElementById('deleteSubjectDialog');
const deleteSubjectHandling = document.getElementById('deleteSubjectHandling');
const reassignModeOption = document.getElementById('reassignModeOption');
const reassignSubjectList = document.getElementById('reassignSubjectList');
const settingsSubjectList = document.getElementById('settingsSubjectList');
const settingsSubjectCount = document.getElementById('settingsSubjectCount');
const taskContextMenu = document.getElementById('taskContextMenu');
const toastRegion = document.getElementById('toastRegion');
const calendarGrid = document.getElementById('calendarGrid');
const allDialogs = [
  taskDialog,
  subjectPickerDialog,
  subjectFilterDialog,
  datePickerDialog,
  timePickerDialog,
  deleteDialog,
  subjectFormDialog,
  deleteSubjectDialog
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

const dirtyPages = new Set(['home', 'tasks', 'calendar', 'progress', 'settings']);
let currentRoute = 'home';
let activeFilter = 'all';
let searchQuery = '';
let selectedSubject = '';
let editingTaskId = null;
let pendingDeleteId = null;
let editingSubjectIndex = null;
let pendingDeleteSubjectIndex = null;
let pendingDeleteSubjectRow = null;
let selectedReassignSubject = '';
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
let dpDayButtonsByDate = new Map();
let dpSelectedDateBtn = null;
let dpTodayDateBtn = null;
let subjectPickerRenderedKey = '';
let subjectPickerSelectedBtn = null;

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
function getTaskIndex() {
  const todayStr = localDateString();
  if (cachedTaskIndex && cachedTaskIndexVersion === tasksVersion && cachedTaskIndexDate === todayStr) {
    return cachedTaskIndex;
  }

  const byDate = new Map();
  const bySubject = new Map();
  const pendingWithDeadline = [];
  let completedCount = 0;
  let unassignedCount = 0;
  let unassignedCompletedCount = 0;

  for (let i = 0; i < tasks.length; i += 1) {
    const task = tasks[i];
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

    if (task.subject) {
      let stats = bySubject.get(task.subject);
      if (!stats) {
        stats = { total: 0, completed: 0 };
        bySubject.set(task.subject, stats);
      }
      stats.total += 1;
      if (task.completed) stats.completed += 1;
    } else {
      unassignedCount += 1;
      if (task.completed) unassignedCompletedCount += 1;
    }
  }

  const sortedPendingWithDeadline = sortByDeadline(pendingWithDeadline);
  cachedTaskIndex = {
    todayStr,
    byDate,
    bySubject,
    completedCount,
    pendingCount: tasks.length - completedCount,
    unassignedCount,
    unassignedCompletedCount,
    sortedPendingWithDeadline
  };
  cachedTaskIndexVersion = tasksVersion;
  cachedTaskIndexDate = todayStr;
  return cachedTaskIndex;
}

function saveTasks() {
  tasksVersion += 1;
  localStorage.setItem('azkaTasksVanilla', JSON.stringify(tasks));
}

function saveSubjects() {
  subjectsVersion += 1;
  localStorage.setItem('azkaSubjectsVanilla', JSON.stringify(subjects));
}

function loadSubjectsFromStorage({ persistDefaultIfMissing = false } = {}) {
  const savedSubjects = localStorage.getItem('azkaSubjectsVanilla');
  if (savedSubjects !== null) {
    try {
      const parsed = JSON.parse(savedSubjects);
      subjects = Array.isArray(parsed)
        ? parsed.filter((item) => typeof item === 'string' && item.trim())
        : [...defaultSubjects];
    } catch {
      subjects = [...defaultSubjects];
    }
    subjectsVersion += 1;
  } else {
    subjects = [...defaultSubjects];
    if (persistDefaultIfMissing) saveSubjects();
    else subjectsVersion += 1;
  }
}

function loadTasksFromStorage() {
  const savedTasks = localStorage.getItem('azkaTasksVanilla');
  if (savedTasks) {
    try {
      const parsedTasks = JSON.parse(savedTasks);
      if (Array.isArray(parsedTasks)) {
        tasks = parsedTasks.filter((task) => task && typeof task === 'object' && ![101, 102, 103].includes(task.id));
      } else {
        tasks = [];
      }
    } catch {
      tasks = [];
    }
  } else {
    tasks = [];
  }
  tasksVersion += 1;
  cachedTaskIndex = null;
  cachedTaskIndexVersion = -1;
  cachedTaskIndexDate = '';
}

function updateTodayLabel() {
  const todayEl = document.getElementById('todayLabel');
  if (todayEl) todayEl.textContent = todayLabelFormatter.format(new Date());
}

function refreshAppData() {
  closeTaskActions();
  closePopover(activePopover, true);

  loadSubjectsFromStorage({ persistDefaultIfMissing: false });
  loadTasksFromStorage();

  const index = getTaskIndex();
  updateTodayLabel();

  const savedTheme = localStorage.getItem('azkaThemePreference');
  const nextTheme = savedTheme === 'dark' ? 'dark' : 'light';
  if (document.body.dataset.theme !== nextTheme) {
    setTheme(nextTheme, false);
  }

  if (selectedSubject) {
    const isValidUnassigned = selectedSubject === '__unassigned__' && index.unassignedCount > 0;
    const isValidSubject = subjects.includes(selectedSubject);
    if (!isValidUnassigned && !isValidSubject) {
      selectedSubject = '';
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

function getSubjectPickerItems() {
  return subjects.map((subject) => ({ value: subject, label: subject }));
}

function getSubjectFilterItems() {
  const items = [{ value: '', label: 'Semua mata kuliah' }, ...getSubjectPickerItems()];
  if (getTaskIndex().unassignedCount > 0) {
    items.push({ value: '__unassigned__', label: 'Tanpa mata kuliah' });
  }
  return items;
}

function invalidatePages(...pages) {
  if (!pages.length) {
    dirtyPages.add('home');
    dirtyPages.add('tasks');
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
  else if (route === 'calendar') renderCalendar();
  else if (route === 'progress') renderProgress();
  else if (route === 'settings') renderSettingsSubjects();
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
    const label = document.createElement('span');
    label.className = 'picker-option-label';
    label.textContent = option.label;
    const indicator = document.createElement('span');
    indicator.className = 'picker-option-indicator';
    if (isSelected) indicator.appendChild(createIcon('check'));
    button.append(label, indicator);
    button.addEventListener('click', () => onSelect(option.value));
    fragment.appendChild(button);
  }
  container.replaceChildren(fragment);
}

/* Subject Picker (Task Form) */
function syncSubjectPickerSelection() {
  const selectedValue = subjectInput.value;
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
  const normalizedQuery = subjectPickerSearch.value.trim().toLocaleLowerCase('id-ID');
  const cacheKey = `${subjectsVersion}|${normalizedQuery}`;
  if (subjectPickerRenderedKey === cacheKey) {
    syncSubjectPickerSelection();
    return;
  }

  const pickerItems = getSubjectPickerItems();
  subjectPickerEmpty.textContent = pickerItems.length
    ? 'Mata kuliah tidak ditemukan.'
    : 'Belum ada mata kuliah. Tambahkan di Pengaturan.';

  const matchingOptions = normalizedQuery
    ? pickerItems.filter((option) => option.label.toLocaleLowerCase('id-ID').includes(normalizedQuery))
    : pickerItems;

  subjectPickerEmpty.hidden = matchingOptions.length > 0;
  subjectPickerSelectedBtn = null;
  const selectedValue = subjectInput.value;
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
    const label = document.createElement('span');
    label.className = 'picker-option-label';
    label.textContent = option.label;
    const indicator = document.createElement('span');
    indicator.className = 'picker-option-indicator';
    if (isSelected) {
      indicator.appendChild(createIcon('check'));
      subjectPickerSelectedBtn = button;
    }
    button.append(label, indicator);
    fragment.appendChild(button);
  }
  subjectPickerOptions.replaceChildren(fragment);
  subjectPickerRenderedKey = cacheKey;
}

function updateSubjectPickerValue() {
  const value = subjectInput.value;
  subjectPickerValue.textContent = value || 'Pilih Mata Kuliah';
  subjectPickerTrigger.classList.toggle('has-value', Boolean(value));
  subjectPickerTrigger.setAttribute('aria-label', value ? `Mata kuliah: ${value}` : 'Pilih Mata Kuliah');
}

function openSubjectPicker() {
  subjectPickerSearch.value = '';
  clearSubjectSearchBtn.hidden = true;
  renderSubjectPickerOptions();
  openDialog(subjectPickerDialog, subjectPickerTrigger);
}

function selectSubject(value) {
  subjectInput.value = value;
  subjectPickerError.hidden = true;
  subjectPickerTrigger.classList.remove('is-invalid');
  updateSubjectPickerValue();
  closeDialog(subjectPickerDialog, subjectPickerTrigger);
}

/* Custom Subject Filter (Tasks Page) */
function updateSubjectFilterUI() {
  const displayLabel = selectedSubject === '__unassigned__'
    ? 'Tanpa mata kuliah'
    : selectedSubject || 'Semua mata kuliah';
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
    const label = document.createElement('span');
    label.textContent = item.label;
    option.appendChild(label);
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

  const selectedValue = deadlineInput.value;
  const index = getTaskIndex();
  const todayValue = index.todayStr;
  const now = new Date();
  const tomorrowValue = localDateString(addDays(now, 1));
  const nextWeekValue = localDateString(addDays(now, 7));

  datePresetClear.hidden = !selectedValue;
  for (let i = 0; i < datePresetChips.length; i += 1) {
    const chip = datePresetChips[i];
    const preset = chip.dataset.datePreset;
    const target = preset === 'today' ? todayValue : preset === 'tomorrow' ? tomorrowValue : nextWeekValue;
    chip.classList.toggle('is-active', selectedValue === target);
  }

  if (dpRenderedMonthKey === monthKey && dpRenderedTasksVersion === tasksVersion) {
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
}

function openDatePicker() {
  const baseDate = deadlineInput.value ? parseLocalDate(deadlineInput.value) : new Date();
  dpMonth = new Date(baseDate.getFullYear(), baseDate.getMonth(), 1);
  renderDatePicker();
  openDialog(datePickerDialog, deadlinePickerTrigger);
}

function setDeadlineDate(value) {
  deadlineInput.value = value;
  updateDeadlineTriggerUI();
  closeDialog(datePickerDialog, deadlinePickerTrigger);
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

function openTimePicker() {
  const current = deadlineTimeInput.value || '23:59';
  const [hh = '23', mm = '59'] = current.split(':');
  pendingHour = hh.padStart(2, '0');
  pendingMinute = mm.padStart(2, '0');
  document.getElementById('clearTimeInPicker').hidden = !deadlineTimeInput.value;
  syncTimeWheelSelection();
  isSyncingTimeWheels = true;
  openDialog(timePickerDialog, deadlineTimeTrigger, () => {
    isSyncingTimeWheels = false;
  });
  hourWheel.scrollTop = (Number.parseInt(pendingHour, 10) || 0) * WHEEL_ITEM_HEIGHT;
  minuteWheel.scrollTop = (Number.parseInt(pendingMinute, 10) || 0) * WHEEL_ITEM_HEIGHT;
}

function setDeadlineTime(value) {
  deadlineTimeInput.value = value;
  updateDeadlineTimeUI();
  closeDialog(timePickerDialog, deadlineTimeTrigger);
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
function renderSettingsSubjects(animateMode = null, targetName = null) {
  settingsSubjectCount.textContent = `${subjects.length} mata kuliah`;

  if (!subjects.length) {
    settingsSubjectList.replaceChildren(
      createEmptyState('Belum ada mata kuliah', 'Tambahkan mata kuliah untuk mulai mengelompokkan tugas.', 'book-open')
    );
    return;
  }

  const indexStats = getTaskIndex().bySubject;
  const fragment = document.createDocumentFragment();

  for (let index = 0; index < subjects.length; index += 1) {
    const subject = subjects[index];
    const item = document.createElement('div');
    item.className = 'subject-manage-item';
    if (animateMode === 'add' && subject === targetName) item.classList.add('is-entering');
    else if (animateMode === 'edit' && subject === targetName) item.classList.add('is-updated');

    const copy = document.createElement('div');
    copy.className = 'subject-manage-copy';
    const nameEl = document.createElement('p');
    nameEl.className = 'subject-manage-name';
    nameEl.textContent = subject;

    const linkedCount = indexStats.get(subject)?.total || 0;
    const metaEl = document.createElement('span');
    metaEl.className = 'subject-manage-meta';
    metaEl.textContent = linkedCount ? `${linkedCount} tugas` : 'Belum ada tugas';
    copy.append(nameEl, metaEl);

    const actions = document.createElement('div');
    actions.className = 'subject-manage-actions';

    const editBtn = makeButton('subject-action-btn', `Edit mata kuliah ${subject}`, 'pencil');
    editBtn.addEventListener('click', () => openSubjectForm(index));

    const deleteBtn = makeButton('subject-action-btn is-danger', `Hapus mata kuliah ${subject}`, 'trash-2');
    deleteBtn.addEventListener('click', () => requestDeleteSubject(index, item));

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

  const isEdit = index !== null && subjects[index] !== undefined;
  document.getElementById('subjectDialogEyebrow').textContent = isEdit ? 'Ubah mata kuliah' : 'Daftar baru';
  document.getElementById('subjectDialogTitle').textContent = isEdit ? 'Edit Mata Kuliah' : 'Tambah Mata Kuliah';
  document.getElementById('saveSubjectBtn').querySelector('span').textContent = isEdit ? 'Simpan perubahan' : 'Simpan';
  subjectNameInput.value = isEdit ? subjects[index] : '';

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

  const normalized = name.toLocaleLowerCase('id-ID');
  const duplicateIndex = subjects.findIndex(
    (item, idx) => idx !== editingSubjectIndex && item.toLocaleLowerCase('id-ID') === normalized
  );
  if (duplicateIndex !== -1) {
    showSubjectNameError('Mata kuliah ini sudah ada.');
    return;
  }

  if (editingSubjectIndex !== null && subjects[editingSubjectIndex] !== undefined) {
    const oldName = subjects[editingSubjectIndex];
    if (oldName === name) {
      closeDialog(subjectFormDialog);
      return;
    }

    subjects[editingSubjectIndex] = name;
    let updatedTasksCount = 0;
    for (let i = 0; i < tasks.length; i += 1) {
      if (tasks[i].subject === oldName) {
        tasks[i].subject = name;
        updatedTasksCount += 1;
      }
    }

    if (selectedSubject === oldName) {
      selectedSubject = name;
      updateSubjectFilterUI();
    }
    if (subjectInput.value === oldName) {
      subjectInput.value = name;
      updateSubjectPickerValue();
    }

    saveSubjects();
    if (updatedTasksCount > 0) saveTasks();
    closeDialog(subjectFormDialog);
    invalidatePages();
    renderSettingsSubjects('edit', name);
    dirtyPages.delete('settings');
    showToast(
      updatedTasksCount
        ? `Mata kuliah & ${updatedTasksCount} tugas diperbarui.`
        : 'Mata kuliah diperbarui.',
      'success'
    );
    return;
  }

  subjects.push(name);
  saveSubjects();
  closeDialog(subjectFormDialog);
  invalidatePages('tasks', 'progress');
  renderSettingsSubjects('add', name);
  dirtyPages.delete('settings');
  showToast('Mata kuliah ditambahkan.', 'success');
}

function renderReassignSubjectList(otherSubjects) {
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < otherSubjects.length; i += 1) {
    const subject = otherSubjects[i];
    const isSelected = subject === selectedReassignSubject;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `reassign-item${isSelected ? ' is-selected' : ''}`;
    btn.setAttribute('role', 'option');
    btn.setAttribute('aria-selected', String(isSelected));
    const label = document.createElement('span');
    label.textContent = subject;
    btn.appendChild(label);
    if (isSelected) btn.appendChild(createIcon('check'));
    btn.addEventListener('click', () => {
      selectedReassignSubject = subject;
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

  const linkedCount = getTaskIndex().bySubject.get(subject)?.total || 0;
  const otherSubjects = subjects.filter((_, idx) => idx !== index);

  document.getElementById('deleteSubjectName').textContent = subject;
  const unassignRadio = deleteSubjectDialog.querySelector('input[name="deleteSubjectMode"][value="unassign"]');
  unassignRadio.checked = true;
  reassignSubjectList.hidden = true;

  if (linkedCount > 0) {
    document.getElementById('deleteSubjectHint').textContent =
      `Ada ${linkedCount} tugas yang memakai mata kuliah ini. Tugas tidak akan dihapus.`;
    deleteSubjectHandling.hidden = false;
    if (otherSubjects.length > 0) {
      reassignModeOption.hidden = false;
      selectedReassignSubject = otherSubjects[0];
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

  const mode = deleteSubjectDialog.querySelector('input[name="deleteSubjectMode"]:checked')?.value || 'unassign';
  const targetSubject = mode === 'reassign' && selectedReassignSubject ? selectedReassignSubject : '';

  let affectedCount = 0;
  for (let i = 0; i < tasks.length; i += 1) {
    if (tasks[i].subject === subject) {
      tasks[i].subject = targetSubject;
      affectedCount += 1;
    }
  }

  if (selectedSubject === subject) {
    selectedSubject = targetSubject || '';
    updateSubjectFilterUI();
  }
  if (subjectInput.value === subject) {
    subjectInput.value = targetSubject || '';
    updateSubjectPickerValue();
  }

  subjects.splice(index, 1);
  saveSubjects();
  if (affectedCount > 0) saveTasks();
  closeDialog(deleteSubjectDialog);
  triggerHaptic(10);

  const finalize = () => {
    invalidatePages();
    renderSettingsSubjects();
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

  loadSubjectsFromStorage({ persistDefaultIfMissing: true });
  loadTasksFromStorage();

  buildTimeWheels();
  updateSubjectFilterUI();
  updateDeadlineTriggerUI();
  updateDeadlineTimeUI();
  updateTodayLabel();

  const savedTheme = localStorage.getItem('azkaThemePreference');
  setTheme(savedTheme === 'dark' ? 'dark' : 'light', false);
  currentRoute = getRouteFromHash() || 'home';
  bindEvents();
  bindPullToRefresh();
  initializeRoute();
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
  subjectPickerTrigger.addEventListener('click', openSubjectPicker);
  document.getElementById('closeSubjectPicker').addEventListener('click', () => closeDialog(subjectPickerDialog, subjectPickerTrigger));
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
  }, subjectPickerTrigger);

  /* Subject Filter (Select replacement) */
  subjectFilterTrigger.addEventListener('click', openSubjectFilter);
  document.getElementById('closeSubjectFilterSheet').addEventListener('click', () => closeDialog(subjectFilterDialog, subjectFilterTrigger));
  registerDialogDismiss(subjectFilterDialog, null, subjectFilterTrigger);

  /* Date Picker */
  deadlinePickerTrigger.addEventListener('click', openDatePicker);
  clearDeadlineBtn.addEventListener('click', () => {
    deadlineInput.value = '';
    updateDeadlineTriggerUI();
  });
  document.getElementById('closeDatePicker').addEventListener('click', () => closeDialog(datePickerDialog, deadlinePickerTrigger));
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
  registerDialogDismiss(datePickerDialog, null, deadlinePickerTrigger);

  /* Time Picker */
  deadlineTimeTrigger.addEventListener('click', openTimePicker);
  clearDeadlineTimeBtn.addEventListener('click', () => {
    deadlineTimeInput.value = '';
    updateDeadlineTimeUI();
  });
  document.getElementById('closeTimePicker').addEventListener('click', () => closeDialog(timePickerDialog, deadlineTimeTrigger));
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

  /* Calendar Page */
  document.getElementById('previousMonth').addEventListener('click', () => changeCalendarMonth(-1));
  document.getElementById('nextMonth').addEventListener('click', () => changeCalendarMonth(1));
  calendarGrid.addEventListener('click', handleCalendarDateClick);

  /* Theme Settings */
  document.querySelectorAll('[data-theme-option]').forEach((button) => {
    button.addEventListener('click', () => setTheme(button.dataset.themeOption));
  });

  /* Subject Management Settings */
  document.getElementById('addSubjectBtn').addEventListener('click', () => openSubjectForm());
  document.getElementById('closeSubjectForm').addEventListener('click', () => closeDialog(subjectFormDialog));
  document.getElementById('cancelSubjectForm').addEventListener('click', () => closeDialog(subjectFormDialog));
  subjectForm.addEventListener('submit', handleSubjectFormSubmit);
  subjectNameInput.addEventListener('input', () => {
    if (subjectNameInput.value.trim()) {
      subjectNameInput.classList.remove('is-invalid');
      subjectNameError.hidden = true;
    }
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
    invalidatePages('home', 'tasks', 'calendar');
  }
  if (dirtyPages.has(route)) {
    renderPage(route);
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
    taskInput.value = task.text || '';
    descriptionInput.value = task.description || '';
    subjectInput.value = task.subject || '';
    deadlineInput.value = task.deadline || '';
    deadlineTimeInput.value = task.deadlineTime || '';
    const priority = taskForm.querySelector(`input[name="priority"][value="${task.priority || 'medium'}"]`);
    if (priority) priority.checked = true;
    taskStatusRow.hidden = false;
    taskCompletedToggle.checked = Boolean(task.completed);
    taskStatusHint.textContent = task.completed ? 'Tugas ditandai selesai' : 'Tugas masih aktif dikerjakan';
  } else {
    taskForm.querySelector('input[name="priority"][value="medium"]').checked = true;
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

  const subject = subjectInput.value;
  if (!subject) {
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
    subject,
    priority,
    deadline: deadlineInput.value,
    deadlineTime: deadlineTimeInput.value
  };

  if (editingTaskId !== null) {
    const task = findTaskById(editingTaskId);
    if (!task) {
      closeDialog(taskDialog);
      showToast('Tugas tidak ditemukan.', 'danger');
      return;
    }
    Object.assign(task, taskData, { completed: taskCompletedToggle.checked });
    saveTasks();
    invalidatePages();
    closeDialog(taskDialog, null, () => {
      syncActivePage();
      showToast('Perubahan tugas disimpan.', 'success');
    });
    return;
  }

  tasks.unshift({
    id: Date.now(),
    ...taskData,
    completed: false,
    createdAt: new Date().toISOString()
  });
  saveTasks();
  invalidatePages();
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
  closeDialog(deleteDialog);
  deleteTask(taskId);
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
  const allComplete = tasks.length > 0 && getTaskIndex().pendingCount === 0;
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
  const total = tasks.length;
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
    const detail = nearestTask.deadline === today ? nearestTask.subject : '';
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
}

function renderTasksPage() {
  const index = getTaskIndex();
  const today = index.todayStr;
  const query = searchQuery;

  const filtered = [];
  for (let i = 0; i < tasks.length; i += 1) {
    const task = tasks[i];
    if (query) {
      const matchesText =
        String(task.text || '').toLocaleLowerCase('id-ID').includes(query) ||
        String(task.subject || '').toLocaleLowerCase('id-ID').includes(query) ||
        String(task.description || '').toLocaleLowerCase('id-ID').includes(query);
      if (!matchesText) continue;
    }

    if (selectedSubject) {
      const matchesSubject = selectedSubject === '__unassigned__' ? !task.subject : task.subject === selectedSubject;
      if (!matchesSubject) continue;
    }

    if (activeFilter === 'completed') {
      if (!task.completed) continue;
    } else if (task.completed) {
      if (activeFilter !== 'all') continue;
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
    const groupCount = document.createElement('small');
    title.textContent = group.label;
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
  subject.textContent = task.subject || 'Tanpa mata kuliah';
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
  document.getElementById('calendarMonthLabel').textContent = monthYearFormatter.format(calendarMonth);

  const gridFrag = document.createDocumentFragment();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;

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
    if (dateString === today) button.classList.add('is-today');
    if (dateString === selectedCalendarDate) button.classList.add('is-selected');
    const number = document.createElement('span');
    number.textContent = String(day);
    button.appendChild(number);
    if (dayTasks?.length) {
      const dot = document.createElement('span');
      dot.className = 'calendar-dot';
      dot.setAttribute('aria-hidden', 'true');
      button.appendChild(dot);
    }
    gridFrag.appendChild(button);
  }
  calendarGrid.replaceChildren(gridFrag);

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

function renderProgress() {
  const index = getTaskIndex();
  const total = tasks.length;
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
  for (let i = 0; i < subjects.length; i += 1) {
    const subject = subjects[i];
    const entry = index.bySubject.get(subject);
    if (entry && entry.total > 0) {
      stats.push({ subject, total: entry.total, completed: entry.completed });
    }
  }
  if (index.unassignedCount > 0) {
    stats.push({
      subject: 'Tanpa mata kuliah',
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
    name.textContent = stat.subject;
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
  invalidatePages();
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

initialize();
