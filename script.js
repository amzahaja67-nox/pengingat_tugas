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

const subjectInput = document.getElementById('subjectInput');
const subjectFilter = document.getElementById('taskSubjectFilter');
const subjectPickerDialog = document.getElementById('subjectPickerDialog');
const subjectPickerTrigger = document.getElementById('subjectPickerTrigger');
const subjectPickerValue = document.getElementById('subjectPickerValue');
const subjectPickerError = document.getElementById('subjectPickerError');
const subjectPickerOptions = document.getElementById('subjectPickerOptions');
const subjectPickerEmpty = document.getElementById('subjectPickerEmpty');
const subjectPickerSearch = document.getElementById('subjectSearch');
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const descriptionInput = document.getElementById('descriptionInput');
const deadlineInput = document.getElementById('deadlineInput');
const deadlineTimeInput = document.getElementById('deadlineTimeInput');
const taskDialog = document.getElementById('taskDialog');
const deleteDialog = document.getElementById('deleteDialog');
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
let toastTimeout;
let pickerCloseTimeout;
let touchStart = null;
let openSwipeElement = null;
const countAnimations = new WeakMap();

function localDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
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
  button.title = label;
  if (action) button.dataset.taskAction = action;
  if (taskId !== undefined) button.dataset.taskId = String(taskId);
  if (iconName) button.appendChild(createIcon(iconName));
  return button;
}

function renderChoiceSheetOptions(container, emptyState, options, query, selectedValue, onSelect) {
  const normalizedQuery = query.trim().toLocaleLowerCase('id-ID');
  const matchingOptions = options.filter((option) => option.label.toLocaleLowerCase('id-ID').includes(normalizedQuery));
  container.replaceChildren();
  emptyState.hidden = matchingOptions.length > 0;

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
  const selectedSubject = subjectInput.value;
  subjectPickerValue.textContent = selectedSubject || 'Pilih Mata Kuliah';
  subjectPickerTrigger.classList.toggle('has-value', Boolean(selectedSubject));
  subjectPickerTrigger.setAttribute('aria-label', selectedSubject ? `Mata kuliah: ${selectedSubject}` : 'Pilih Mata Kuliah');
  renderSubjectPickerOptions();
}

function openSubjectPicker() {
  window.clearTimeout(pickerCloseTimeout);
  subjectPickerDialog.classList.remove('is-closing');
  subjectPickerSearch.value = '';
  renderSubjectPickerOptions();
  if (!subjectPickerDialog.open) subjectPickerDialog.showModal();
  subjectPickerTrigger.setAttribute('aria-expanded', 'true');
}

function closeSubjectPicker() {
  if (!subjectPickerDialog.open || subjectPickerDialog.classList.contains('is-closing')) return;
  subjectPickerDialog.classList.add('is-closing');
  subjectPickerTrigger.setAttribute('aria-expanded', 'false');
  const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 210;
  pickerCloseTimeout = window.setTimeout(() => {
    if (subjectPickerDialog.open) subjectPickerDialog.close();
  }, delay);
}

function selectSubject(value) {
  subjectInput.value = value;
  subjectPickerError.hidden = true;
  updateSubjectPickerValue();
  closeSubjectPicker();
}

function initialize() {
  subjects.forEach((subject) => {
    const filterOption = document.createElement('option');
    filterOption.value = subject;
    filterOption.textContent = subject;
    subjectFilter.appendChild(filterOption);
  });
  renderSubjectPickerOptions();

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
    button.addEventListener('click', () => taskDialog.close());
  });

  taskDialog.addEventListener('click', (event) => {
    if (event.target === taskDialog) taskDialog.close();
  });
  taskDialog.addEventListener('close', resetTaskForm);

  taskForm.addEventListener('submit', handleTaskSubmit);
  subjectPickerTrigger.addEventListener('click', openSubjectPicker);
  document.getElementById('closeSubjectPicker').addEventListener('click', closeSubjectPicker);
  subjectPickerSearch.addEventListener('input', renderSubjectPickerOptions);
  subjectPickerDialog.addEventListener('click', (event) => {
    if (event.target === subjectPickerDialog) closeSubjectPicker();
  });
  subjectPickerDialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeSubjectPicker();
  });
  subjectPickerDialog.addEventListener('close', () => {
    window.clearTimeout(pickerCloseTimeout);
    pickerCloseTimeout = undefined;
    subjectPickerDialog.classList.remove('is-closing');
    subjectPickerTrigger.setAttribute('aria-expanded', 'false');
    subjectPickerSearch.value = '';
    renderSubjectPickerOptions();
  });

  document.querySelectorAll('.filter-chip').forEach((button) => {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.filter;
      updateFilterButtons();
      renderTasksPage();
    });
  });

  document.getElementById('taskSearch').addEventListener('input', (event) => {
    searchQuery = event.target.value.trim().toLocaleLowerCase('id-ID');
    renderTasksPage();
  });
  subjectFilter.addEventListener('change', () => {
    selectedSubject = subjectFilter.value;
    renderTasksPage();
  });

  taskContainers.forEach((container) => {
    container.addEventListener('click', handleTaskListClick);
    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchend', handleTouchEnd, { passive: true });
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.task-swipe')) closeTaskActions();
  });
  document.addEventListener('pointerdown', handleButtonRipple, { passive: true });

  document.getElementById('previousMonth').addEventListener('click', () => changeCalendarMonth(-1));
  document.getElementById('nextMonth').addEventListener('click', () => changeCalendarMonth(1));
  calendarGrid.addEventListener('click', handleCalendarDateClick);

  document.querySelectorAll('[data-theme-option]').forEach((button) => {
    button.addEventListener('click', () => setTheme(button.dataset.themeOption));
  });

  document.getElementById('cancelDelete').addEventListener('click', () => deleteDialog.close());
  document.getElementById('confirmDelete').addEventListener('click', confirmTaskDelete);
  deleteDialog.addEventListener('click', (event) => {
    if (event.target === deleteDialog) deleteDialog.close();
  });
  deleteDialog.addEventListener('close', () => {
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
  window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

function openTaskForm(task = null) {
  taskForm.reset();
  subjectPickerError.hidden = true;
  editingTaskId = task ? task.id : null;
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
  } else {
    taskForm.querySelector('input[name="priority"][value="medium"]').checked = true;
    deadlineInput.value = currentRoute === 'calendar' ? selectedCalendarDate : '';
  }

  updateSubjectPickerValue();
  if (!taskDialog.open) taskDialog.showModal();
  window.requestAnimationFrame(() => taskInput.focus({ preventScroll: true }));
}

function resetTaskForm() {
  taskForm.reset();
  subjectPickerError.hidden = true;
  updateSubjectPickerValue();
  editingTaskId = null;
  document.getElementById('dialogTitle').textContent = 'Tugas baru';
  taskForm.querySelector('.save-button span').textContent = 'Simpan tugas';
}

function handleTaskSubmit(event) {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) {
    taskInput.setCustomValidity('Nama tugas tidak boleh kosong.');
    taskInput.reportValidity();
    return;
  }

  taskInput.setCustomValidity('');
  const subject = subjectInput.value;
  if (!subject) {
    subjectPickerError.hidden = false;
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
      taskDialog.close();
      showToast('Tugas tidak ditemukan.');
      return;
    }
    Object.assign(task, taskData);
    taskDialog.close();
    render();
    showToast('Perubahan tugas disimpan.');
    return;
  }

  tasks.unshift({
    id: Date.now(),
    ...taskData,
    completed: false,
    createdAt: new Date().toISOString()
  });
  taskDialog.close();
  activeFilter = 'all';
  searchQuery = '';
  selectedSubject = '';
  document.getElementById('taskSearch').value = '';
  subjectFilter.value = '';
  updateFilterButtons();
  render();
  showToast('Tugas ditambahkan.');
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
    const wasOpen = wrapper.classList.contains('is-menu-open');
    closeTaskActions();
    if (!wasOpen) {
      wrapper.classList.add('is-menu-open');
      actionButton.setAttribute('aria-expanded', 'true');
      openSwipeElement = wrapper;
    }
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
  wrapper.classList.add(deltaX > 0 ? 'is-edit-open' : 'is-delete-open');
  openSwipeElement = wrapper;
}

function closeTaskActions() {
  document.querySelectorAll('.task-swipe.is-menu-open, .task-swipe.is-edit-open, .task-swipe.is-delete-open').forEach((wrapper) => {
    wrapper.classList.remove('is-menu-open', 'is-edit-open', 'is-delete-open');
    const menuButton = wrapper.querySelector('.task-more');
    if (menuButton) menuButton.setAttribute('aria-expanded', 'false');
  });
  openSwipeElement = null;
}

function requestDelete(taskId) {
  const task = findTaskById(taskId);
  if (!task) return;
  pendingDeleteId = task.id;
  document.getElementById('deleteTaskName').textContent = task.text;
  if (!deleteDialog.open) deleteDialog.showModal();
}

function confirmTaskDelete() {
  if (pendingDeleteId === null) return;
  const taskId = pendingDeleteId;
  deleteDialog.close();
  deleteTask(taskId);
}

function deleteTask(taskId) {
  const originalCount = tasks.length;
  tasks = tasks.filter((task) => String(task.id) !== String(taskId));
  if (tasks.length === originalCount) return;
  triggerHaptic(10);
  render();
  showToast('Tugas dihapus.');
}

function toggleComplete(taskId) {
  const task = findTaskById(taskId);
  if (!task) return;
  task.completed = !task.completed;
  completionAnimationTaskId = task.id;
  triggerHaptic(8);
  render();
  const allComplete = tasks.length > 0 && tasks.every((item) => item.completed);
  showToast(task.completed
    ? allComplete ? 'Semua tugas selesai.' : 'Tugas selesai.'
    : 'Tugas dikembalikan.');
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
  document.getElementById('visibleTaskCount').textContent = `${count} ${count === 1 ? 'tugas' : 'tugas'}`;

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
  const menu = document.createElement('div');
  menu.className = 'task-menu';
  menu.setAttribute('role', 'menu');
  const menuEdit = makeButton('menu-edit', 'Edit tugas', 'pencil', 'edit', task.id);
  menuEdit.setAttribute('role', 'menuitem');
  menuEdit.appendChild(document.createTextNode('Edit'));
  const menuDelete = makeButton('menu-delete', 'Hapus tugas', 'trash-2', 'delete', task.id);
  menuDelete.setAttribute('role', 'menuitem');
  menuDelete.appendChild(document.createTextNode('Hapus'));
  menu.append(menuEdit, menuDelete);

  card.append(checkbox, copy, menuButton, menu);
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

function parseLocalDate(value) {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day);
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
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || startValue === value) {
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

function showToast(message) {
  window.clearTimeout(toastTimeout);
  toastRegion.replaceChildren();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.appendChild(createIcon('circle-check'));
  const text = document.createElement('span');
  text.textContent = message;
  toast.appendChild(text);
  toastRegion.appendChild(toast);
  lucide.createIcons();
  toastTimeout = window.setTimeout(() => {
    toast.classList.add('toast-out');
    window.setTimeout(() => toast.remove(), 180);
  }, 2300);
}

function handleButtonRipple(event) {
  const button = event.target.closest('button');
  if (!button || button.disabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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
