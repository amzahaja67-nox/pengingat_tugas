const subjects = [
  'Sosiologi Perdesaan',
  'Penulisan Karya Ilmiah dan Publikasi',
  'Analisis dan Perancangan Sistem Informasi',
  'Struktur Data dan Algoritma',
  'Sistem Operasi dan Infrastruktur TI',
  'Pemrograman Berorientasi Objek',
  'Sistem Pendukung Keputusan'
];
const subjectPickerItems = subjects.map((subject) => ({ value: subject, label: subject }));
const subjectFilterItems = [{ value: '', label: 'Semua mata kuliah' }, ...subjectPickerItems];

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
const taskContextMenu = document.getElementById('taskContextMenu');
const toastRegion = document.getElementById('toastRegion');
const calendarGrid = document.getElementById('calendarGrid');
const taskContainers = [
  document.getElementById('homeTodayTasks'),
  document.getElementById('taskListContainer'),
  document.getElementById('calendarTasks')
];

let tasks = [];
let currentRoute = 'home';
let activeFilter = 'all';
let searchQuery = '';
let selectedSubject = '';
let editingTaskId = null;
let pendingDeleteId = null;
let completionAnimationTaskId = null;
let hasStaggeredTaskList = false;
let selectedCalendarDate = localDateString();
let calendarMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
let dpMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
let pendingHour = '23';
let pendingMinute = '59';
let toastTimeout;
let touchStart = null;
let openSwipeElement = null;
let activePopover = null;
let activePopoverTrigger = null;

const countAnimations = new WeakMap();
const dialogCloseTimers = new WeakMap();
const popoverCloseTimers = new WeakMap();
const wheelScrollTimers = new WeakMap();

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isMobileViewport() {
  return window.matchMedia('(max-width: 680px)').matches;
}

function localDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function addDays(date, days) {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
  return next;
}

function parseLocalDate(value) {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function createIcon(name, className) {
  const icon = document.createElement('i');
  icon.setAttribute('data-lucide', name);
  if (className) icon.className = className;
  return icon;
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

/* Unified Dialog / Bottom Sheet Controller */
function openDialog(dialog, triggerEl = null) {
  const pendingTimer = dialogCloseTimers.get(dialog);
  if (pendingTimer) {
    window.clearTimeout(pendingTimer);
    dialogCloseTimers.delete(dialog);
  }
  dialog.classList.remove('is-closing');
  if (!dialog.open) dialog.showModal();
  if (triggerEl) triggerEl.setAttribute('aria-expanded', 'true');
}

function closeDialog(dialog, triggerEl = null) {
  if (!dialog.open || dialog.classList.contains('is-closing')) return;
  dialog.classList.add('is-closing');
  if (triggerEl) triggerEl.setAttribute('aria-expanded', 'false');
  const delay = prefersReducedMotion() ? 0 : 200;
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
    const pendingTimer = dialogCloseTimers.get(dialog);
    if (pendingTimer) {
      window.clearTimeout(pendingTimer);
      dialogCloseTimers.delete(dialog);
    }
    dialog.classList.remove('is-closing');
    if (triggerEl) triggerEl.setAttribute('aria-expanded', 'false');
    if (onClosed) onClosed();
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
  }, 145);
  popoverCloseTimers.set(popover, closeTimer);
}

/* Reusable Choice Sheet Renderer */
function renderChoiceSheetOptions(container, emptyState, options, query, selectedValue, onSelect) {
  const normalizedQuery = query.trim().toLocaleLowerCase('id-ID');
  const matchingOptions = options.filter((option) => option.label.toLocaleLowerCase('id-ID').includes(normalizedQuery));
  container.replaceChildren();
  if (emptyState) emptyState.hidden = matchingOptions.length > 0;

  matchingOptions.forEach((option) => {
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
    container.appendChild(button);
  });
  lucide.createIcons();
}

/* Subject Picker (Task Form) */
function renderSubjectPickerOptions() {
  renderChoiceSheetOptions(
    subjectPickerOptions,
    subjectPickerEmpty,
    subjectPickerItems,
    subjectPickerSearch.value,
    subjectInput.value,
    selectSubject
  );
}

function updateSubjectPickerValue() {
  const value = subjectInput.value;
  subjectPickerValue.textContent = value || 'Pilih Mata Kuliah';
  subjectPickerTrigger.classList.toggle('has-value', Boolean(value));
  subjectPickerTrigger.setAttribute('aria-label', value ? `Mata kuliah: ${value}` : 'Pilih Mata Kuliah');
  renderSubjectPickerOptions();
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
  subjectFilterLabel.textContent = selectedSubject || 'Semua mata kuliah';
  subjectFilterTrigger.classList.toggle('has-value', Boolean(selectedSubject));
  subjectFilterTrigger.setAttribute('aria-label', selectedSubject ? `Filter mata kuliah: ${selectedSubject}` : 'Filter mata kuliah');
}

function selectSubjectFilter(value) {
  selectedSubject = value;
  updateSubjectFilterUI();
  closePopover(subjectFilterPopover);
  closeDialog(subjectFilterDialog, subjectFilterTrigger);
  renderTasksPage();
}

function openSubjectFilter() {
  if (isMobileViewport()) {
    renderChoiceSheetOptions(
      subjectFilterSheetOptions,
      null,
      subjectFilterItems,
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

  subjectFilterPopover.replaceChildren();
  subjectFilterItems.forEach((item) => {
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
    subjectFilterPopover.appendChild(option);
  });
  lucide.createIcons();
  openPopover(subjectFilterPopover, subjectFilterTrigger, subjectFilterTrigger, 'start');
}

/* Custom Date Picker */
function updateDeadlineTriggerUI() {
  const value = deadlineInput.value;
  if (value) {
    const date = parseLocalDate(value);
    deadlinePickerValue.textContent = new Intl.DateTimeFormat('id-ID', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }).format(date);
  } else {
    deadlinePickerValue.textContent = 'Pilih tanggal';
  }
  deadlinePickerTrigger.classList.toggle('has-value', Boolean(value));
  deadlinePickerField.classList.toggle('has-value', Boolean(value));
  clearDeadlineBtn.hidden = !value;
}

function renderDatePicker() {
  const year = dpMonth.getFullYear();
  const month = dpMonth.getMonth();
  dpMonthLabel.textContent = new Intl.DateTimeFormat('id-ID', {
    month: 'long',
    year: 'numeric'
  }).format(dpMonth);

  const selectedValue = deadlineInput.value;
  const todayValue = localDateString();
  const tomorrowValue = localDateString(addDays(new Date(), 1));
  const nextWeekValue = localDateString(addDays(new Date(), 7));

  datePresetClear.hidden = !selectedValue;
  datePickerDialog.querySelectorAll('[data-date-preset]').forEach((chip) => {
    const preset = chip.dataset.datePreset;
    const target = preset === 'today' ? todayValue : preset === 'tomorrow' ? tomorrowValue : nextWeekValue;
    chip.classList.toggle('is-active', selectedValue === target);
  });

  dpCalendarGrid.replaceChildren();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;

  for (let blank = 0; blank < firstWeekday; blank += 1) {
    const blankEl = document.createElement('span');
    blankEl.className = 'calendar-day is-outside';
    blankEl.setAttribute('aria-hidden', 'true');
    dpCalendarGrid.appendChild(blankEl);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(year, month, day);
    const dateStr = localDateString(date);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'calendar-day';
    button.dataset.dpDate = dateStr;
    button.setAttribute('aria-label', new Intl.DateTimeFormat('id-ID', { dateStyle: 'full' }).format(date));
    button.setAttribute('aria-pressed', String(dateStr === selectedValue));
    if (dateStr === todayValue) button.classList.add('is-today');
    if (dateStr === selectedValue) button.classList.add('is-selected');
    const number = document.createElement('span');
    number.textContent = String(day);
    button.appendChild(number);
    if (tasks.some((task) => task.deadline === dateStr && !task.completed)) {
      const dot = document.createElement('span');
      dot.className = 'calendar-dot';
      dot.setAttribute('aria-hidden', 'true');
      button.appendChild(dot);
    }
    dpCalendarGrid.appendChild(button);
  }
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
  hourWheel.replaceChildren();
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
    hourWheel.appendChild(btn);
  }

  minuteWheel.replaceChildren();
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
    minuteWheel.appendChild(btn);
  }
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

  hourWheel.querySelectorAll('.time-wheel-item').forEach((item) => {
    const selected = item.dataset.wheelValue === pendingHour;
    item.classList.toggle('is-selected', selected);
    item.setAttribute('aria-selected', String(selected));
  });
  minuteWheel.querySelectorAll('.time-wheel-item').forEach((item) => {
    const selected = item.dataset.wheelValue === pendingMinute;
    item.classList.toggle('is-selected', selected);
    item.setAttribute('aria-selected', String(selected));
  });

  const currentVal = `${pendingHour}:${pendingMinute}`;
  timePickerDialog.querySelectorAll('[data-time-preset]').forEach((chip) => {
    chip.classList.toggle('is-active', chip.dataset.timePreset === currentVal);
  });
}

function handleWheelScroll(wheel, isHour) {
  const existing = wheelScrollTimers.get(wheel);
  if (existing) window.cancelAnimationFrame(existing);
  const frame = window.requestAnimationFrame(() => {
    const maxIndex = isHour ? 23 : 59;
    const index = Math.max(0, Math.min(maxIndex, Math.round(wheel.scrollTop / WHEEL_ITEM_HEIGHT)));
    const formatted = String(index).padStart(2, '0');
    if (isHour) pendingHour = formatted;
    else pendingMinute = formatted;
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
  openDialog(timePickerDialog, deadlineTimeTrigger);
  window.requestAnimationFrame(() => {
    scrollWheelToValue(hourWheel, Number.parseInt(pendingHour, 10) || 0, false);
    scrollWheelToValue(minuteWheel, Number.parseInt(pendingMinute, 10) || 0, false);
  });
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
  taskContextMenu.replaceChildren();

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

  taskContextMenu.append(toggleItem, editItem, divider, deleteItem);
  lucide.createIcons();

  const wrapper = document.querySelector(`.task-swipe[data-task-id="${CSS.escape(String(task.id))}"]`);
  if (wrapper) {
    const card = wrapper.querySelector('.task-card');
    if (card) card.classList.add('is-context-open');
  }

  openPopover(taskContextMenu, anchorOrPoint, triggerEl, 'end');
}

function initialize() {
  buildTimeWheels();
  renderSubjectPickerOptions();
  updateSubjectFilterUI();
  updateDeadlineTriggerUI();
  updateDeadlineTimeUI();

  const savedTasks = localStorage.getItem('azkaTasksVanilla');
  if (savedTasks) {
    const parsedTasks = JSON.parse(savedTasks);
    tasks = parsedTasks.filter((task) => ![101, 102, 103].includes(task.id));
  }

  const todayLabel = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date());
  document.getElementById('todayLabel').textContent = todayLabel;

  const savedTheme = localStorage.getItem('azkaThemePreference');
  setTheme(savedTheme === 'dark' ? 'dark' : 'light', false);
  currentRoute = getRouteFromHash() || 'home';
  bindEvents();
  render();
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
    renderSubjectPickerOptions();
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
  registerDialogDismiss(timePickerDialog, null, deadlineTimeTrigger);

  /* Filter Chips & Task Search */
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
    searchQuery = raw.trim().toLocaleLowerCase('id-ID');
    renderTasksPage();
  });
  clearTaskSearchBtn.addEventListener('click', () => {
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

  window.addEventListener('resize', () => closePopover(activePopover, true));
  window.addEventListener('scroll', () => {
    if (activePopover && !activePopover.hidden) closePopover(activePopover);
  }, { passive: true });

  document.addEventListener('pointerdown', handleButtonRipple, { passive: true });

  /* Calendar Page */
  document.getElementById('previousMonth').addEventListener('click', () => changeCalendarMonth(-1));
  document.getElementById('nextMonth').addEventListener('click', () => changeCalendarMonth(1));
  calendarGrid.addEventListener('click', handleCalendarDateClick);

  /* Theme Settings */
  document.querySelectorAll('[data-theme-option]').forEach((button) => {
    button.addEventListener('click', () => setTheme(button.dataset.themeOption));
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
  if (!hasStaggeredTaskList) {
    if (route === 'home') renderHome();
    else if (route === 'tasks') renderTasksPage();
    else if (route === 'calendar') renderCalendar();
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
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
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
  openDialog(taskDialog);
  window.requestAnimationFrame(() => taskInput.focus({ preventScroll: true }));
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
    closeDialog(taskDialog);
    render();
    showToast('Perubahan tugas disimpan.', 'success');
    return;
  }

  tasks.unshift({
    id: Date.now(),
    ...taskData,
    completed: false,
    createdAt: new Date().toISOString()
  });
  closeDialog(taskDialog);
  activeFilter = 'all';
  searchQuery = '';
  selectedSubject = '';
  taskSearchInput.value = '';
  clearTaskSearchBtn.hidden = true;
  updateSubjectFilterUI();
  updateFilterButtons();
  render();
  showToast('Tugas ditambahkan.', 'success');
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
  openSwipeElement = wrapper;
}

function closeTaskActions() {
  document.querySelectorAll('.task-swipe.is-edit-open, .task-swipe.is-delete-open').forEach((wrapper) => {
    wrapper.classList.remove('is-edit-open', 'is-delete-open');
  });
  openSwipeElement = null;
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
  const allComplete = tasks.length > 0 && tasks.every((item) => item.completed);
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
  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;
  const percent = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
  animateCount(document.getElementById('homeTotal'), tasks.length);
  animateCount(document.getElementById('homePending'), pending);
  animateCount(document.getElementById('homeCompleted'), completed);
  animateCount(document.getElementById('homePercent'), percent, '%');
  document.getElementById('homeProgressFill').style.width = `${percent}%`;
  document.getElementById('homeProgressBar').setAttribute('aria-valuenow', String(percent));

  const today = localDateString();
  const pendingTasks = sortByDeadline(tasks.filter((task) => !task.completed && task.deadline));
  const nearestTask = pendingTasks[0];
  const todayTasks = sortByDeadline(tasks.filter((task) => !task.completed && task.deadline === today));
  const homeTodayTasks = document.getElementById('homeTodayTasks');
  homeTodayTasks.replaceChildren();

  if (todayTasks.length) {
    const shouldStagger = currentRoute === 'home' && !hasStaggeredTaskList;
    todayTasks.slice(0, 3).forEach((task, index) => {
      homeTodayTasks.appendChild(createTaskElement(task, true, shouldStagger ? index : null));
    });
    if (shouldStagger) hasStaggeredTaskList = true;
  } else {
    homeTodayTasks.appendChild(createEmptyState('Tidak ada tugas hari ini', 'Tugas dengan deadline hari ini akan muncul di sini.', 'sun'));
  }

  const nearestContainer = document.getElementById('nearestDeadline');
  nearestContainer.replaceChildren();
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
    nearestContainer.appendChild(item);
  } else {
    const empty = document.createElement('div');
    empty.className = 'nearest-empty';
    empty.textContent = 'Belum ada deadline aktif.';
    nearestContainer.appendChild(empty);
  }
  lucide.createIcons();
}

function renderTasksPage() {
  const query = searchQuery;
  const filtered = tasks.filter((task) => {
    const matchesText = !query || [task.text, task.subject, task.description]
      .some((value) => String(value || '').toLocaleLowerCase('id-ID').includes(query));
    const matchesSubject = !selectedSubject || task.subject === selectedSubject;
    if (!matchesText || !matchesSubject) return false;
    if (activeFilter === 'completed') return Boolean(task.completed);
    if (task.completed) return activeFilter === 'all';
    if (activeFilter === 'today') return Boolean(task.deadline && task.deadline <= localDateString());
    if (activeFilter === 'upcoming') return Boolean(task.deadline && task.deadline > localDateString());
    return true;
  });

  const groups = groupTasks(filtered, activeFilter);
  const list = document.getElementById('taskListContainer');
  list.replaceChildren();
  const count = groups.reduce((sum, group) => sum + group.tasks.length, 0);
  document.getElementById('visibleTaskCount').textContent = `${count} tugas`;

  if (!groups.length) {
    const message = searchQuery || selectedSubject
      ? 'Coba ubah kata kunci atau filter.'
      : activeFilter === 'completed' ? 'Tugas selesai akan muncul di sini.' : 'Tambahkan tugas untuk mulai mengatur rencana.';
    list.appendChild(createEmptyState('Tidak ada tugas', message, 'notebook-pen'));
  } else {
    const shouldStagger = currentRoute === 'tasks' && !hasStaggeredTaskList;
    let staggerIndex = 0;
    groups.forEach((group) => {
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
      group.tasks.forEach((task) => {
        const index = staggerIndex++;
        section.appendChild(createTaskElement(task, false, shouldStagger ? index : null));
      });
      list.appendChild(section);
    });
    if (shouldStagger) hasStaggeredTaskList = true;
  }
  lucide.createIcons();
}

function groupTasks(taskList, filter) {
  const pending = taskList.filter((task) => !task.completed);
  const completed = taskList.filter((task) => task.completed);
  const today = localDateString();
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

function createTaskElement(task, compact = false, staggerIndex = null) {
  const wrapper = document.createElement('div');
  wrapper.className = 'task-swipe';
  wrapper.dataset.taskId = String(task.id);
  if (staggerIndex !== null) {
    wrapper.classList.add('task-appear');
    wrapper.style.setProperty('--stagger-delay', `${Math.min(staggerIndex, 6) * 32}ms`);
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
  const completionClass = taskWasJustToggled ? task.completed ? ' is-completing' : ' is-unchecking' : '';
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
    if (task.deadline && task.deadline < localDateString()) deadline.classList.add('is-overdue');
    else if (task.deadline === localDateString()) deadline.classList.add('is-today');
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
  const year = calendarMonth.getFullYear();
  const month = calendarMonth.getMonth();
  document.getElementById('calendarMonthLabel').textContent = new Intl.DateTimeFormat('id-ID', {
    month: 'long',
    year: 'numeric'
  }).format(calendarMonth);
  calendarGrid.replaceChildren();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
  for (let blank = 0; blank < firstWeekday; blank += 1) {
    const emptyDay = document.createElement('span');
    emptyDay.className = 'calendar-day is-outside';
    emptyDay.setAttribute('aria-hidden', 'true');
    calendarGrid.appendChild(emptyDay);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(year, month, day);
    const dateString = localDateString(date);
    const dayTasks = tasks.filter((task) => task.deadline === dateString);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'calendar-day';
    button.dataset.calendarDate = dateString;
    button.setAttribute('aria-pressed', String(dateString === selectedCalendarDate));
    button.setAttribute('aria-label', `${new Intl.DateTimeFormat('id-ID', { dateStyle: 'full' }).format(date)}${dayTasks.length ? `, ${dayTasks.length} tugas` : ''}`);
    if (dateString === localDateString()) button.classList.add('is-today');
    if (dateString === selectedCalendarDate) button.classList.add('is-selected');
    const number = document.createElement('span');
    number.textContent = String(day);
    button.appendChild(number);
    if (dayTasks.length) {
      const dot = document.createElement('span');
      dot.className = 'calendar-dot';
      dot.setAttribute('aria-hidden', 'true');
      button.appendChild(dot);
    }
    calendarGrid.appendChild(button);
  }

  const selectedDate = parseLocalDate(selectedCalendarDate);
  document.getElementById('selectedDateTitle').textContent = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  }).format(selectedDate);
  const selectedTasks = sortByDeadline(tasks.filter((task) => task.deadline === selectedCalendarDate));
  document.getElementById('calendarTaskCount').textContent = `${selectedTasks.length} tugas`;
  const selectedTaskList = document.getElementById('calendarTasks');
  selectedTaskList.replaceChildren();
  if (selectedTasks.length) {
    const shouldStagger = currentRoute === 'calendar' && !hasStaggeredTaskList;
    selectedTasks.forEach((task, index) => {
      selectedTaskList.appendChild(createTaskElement(task, false, shouldStagger ? index : null));
    });
    if (shouldStagger) hasStaggeredTaskList = true;
  } else {
    selectedTaskList.appendChild(createEmptyState('Tidak ada tugas', 'Tidak ada deadline pada tanggal ini.', 'calendar-days'));
  }
  lucide.createIcons();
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
  const completedTasks = tasks.filter((task) => task.completed);
  const total = tasks.length;
  const pending = total - completedTasks.length;
  const percent = total ? Math.round((completedTasks.length / total) * 100) : 0;
  const ring = document.getElementById('progressRing');
  animateCount(document.getElementById('ringPercent'), percent, '%');
  ring.style.setProperty('--progress', `${percent}%`);
  ring.setAttribute('aria-label', `${percent}% tugas selesai`);
  animateCount(document.getElementById('progressTotal'), total);
  animateCount(document.getElementById('progressPending'), pending);
  animateCount(document.getElementById('progressCompleted'), completedTasks.length);

  const summary = document.getElementById('progressSummary');
  const detail = document.getElementById('progressDetail');
  if (!total) {
    summary.textContent = 'Belum ada tugas selesai';
    detail.textContent = 'Progress akan terlihat setelah tugas ditambahkan.';
  } else {
    summary.textContent = `${completedTasks.length} dari ${total} tugas selesai`;
    detail.textContent = pending ? `${pending} tugas masih perlu dikerjakan.` : 'Semua tugas sudah selesai.';
  }

  const subjectStats = document.getElementById('subjectStats');
  subjectStats.replaceChildren();
  const stats = subjects.map((subject) => {
    const subjectTasks = tasks.filter((task) => task.subject === subject);
    return {
      subject,
      total: subjectTasks.length,
      completed: subjectTasks.filter((task) => task.completed).length
    };
  }).filter((stat) => stat.total);

  if (!stats.length) {
    subjectStats.appendChild(createEmptyState('Belum ada data', 'Progress per mata kuliah akan tampil setelah ada tugas.', 'chart-no-axes-column-increasing'));
    lucide.createIcons();
    return;
  }

  stats.forEach((stat) => {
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
    subjectStats.appendChild(row);
  });
}

function animateCount(element, value, suffix = '') {
  const previousFrame = countAnimations.get(element);
  if (previousFrame) window.cancelAnimationFrame(previousFrame);
  const startValue = Number.parseInt(element.textContent, 10) || 0;
  if (prefersReducedMotion() || startValue === value) {
    countAnimations.delete(element);
    element.textContent = `${value}${suffix}`;
    return;
  }

  const startTime = performance.now();
  const duration = 300;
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
    const date = parseLocalDate(dateString);
    parts.push(new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' }).format(date));
  }
  if (timeString) parts.push(timeString.replace(':', '.'));
  return parts.join(' · ');
}

function render() {
  renderHome();
  renderTasksPage();
  renderCalendar();
  renderProgress();
  completionAnimationTaskId = null;
  localStorage.setItem('azkaTasksVanilla', JSON.stringify(tasks));
}

function setTheme(theme, persist = true) {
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
    window.setTimeout(() => toast.remove(), 180);
  });

  toastRegion.appendChild(toast);
  lucide.createIcons();
  toastTimeout = window.setTimeout(() => {
    toast.classList.add('toast-out');
    window.setTimeout(() => toast.remove(), 180);
  }, 2400);
}

function handleButtonRipple(event) {
  const button = event.target.closest('button');
  if (!button || button.disabled || prefersReducedMotion()) return;
  if (button.classList.contains('time-wheel-item')) return;
  const bounds = button.getBoundingClientRect();
  const diameter = Math.max(bounds.width, bounds.height) * 2;
  const ripple = document.createElement('span');
  ripple.className = 'button-ripple';
  ripple.style.width = `${diameter}px`;
  ripple.style.height = `${diameter}px`;
  ripple.style.left = `${event.clientX - bounds.left - diameter / 2}px`;
  ripple.style.top = `${event.clientY - bounds.top - diameter / 2}px`;
  button.appendChild(ripple);
  window.setTimeout(() => ripple.remove(), 440);
}

function triggerHaptic(duration) {
  if (typeof navigator.vibrate === 'function') navigator.vibrate(duration);
}

initialize();
