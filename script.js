const subjects = [
  'Sosiologi Perdesaan',
  'Penulisan Karya Ilmiah dan Publikasi',
  'Analisis dan Perancangan Sistem Informasi',
  'Struktur Data dan Algoritma',
  'Sistem Operasi dan Infrastruktur TI',
  'Pemrograman Berorientasi Objek',
  'Sistem Pendukung Keputusan'
];

const priorityLabels = {
  low: 'Rendah',
  medium: 'Sedang',
  high: 'Tinggi',
  urgent: 'Mendesak'
};

const subjectSelect = document.getElementById('subjectInput');
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const descriptionInput = document.getElementById('descriptionInput');
const deadlineInput = document.getElementById('deadlineInput');
const deadlineTimeInput = document.getElementById('deadlineTimeInput');
const taskListContainer = document.getElementById('taskListContainer');
const gardenContainer = document.getElementById('gardenContainer');
const taskDialog = document.getElementById('taskDialog');
const toastRegion = document.getElementById('toastRegion');
const themeToggle = document.getElementById('themeToggle');
const navThemeButton = document.querySelector('.nav-theme');

let tasks = [];
let activeFilter = 'all';
let editingTaskId = null;
let toastTimeout;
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

function makeButton(className, label, iconName) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.setAttribute('aria-label', label);
  button.title = label;
  if (iconName) button.appendChild(createIcon(iconName));
  return button;
}

function initialize() {
  subjects.forEach((subject) => {
    const option = document.createElement('option');
    option.value = subject;
    option.textContent = subject;
    subjectSelect.appendChild(option);
  });

  const savedTasks = localStorage.getItem('azkaTasksVanilla');
  if (savedTasks) {
    const parsedTasks = JSON.parse(savedTasks);
    tasks = parsedTasks.filter((task) => ![101, 102, 103].includes(task.id));
  }

  const dateLabel = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date());
  document.getElementById('todayLabel').textContent = dateLabel;

  setTheme('light');
  bindEvents();
  render();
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

  taskDialog.addEventListener('close', () => {
    taskForm.reset();
    editingTaskId = null;
    document.getElementById('dialogTitle').textContent = 'Tugas baru';
    taskForm.querySelector('.save-button span').textContent = 'Simpan tugas';
  });

  taskForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = taskInput.value.trim();
    const subject = subjectSelect.value;
    if (!text || !subject) {
      taskInput.setCustomValidity(text ? '' : 'Nama tugas tidak boleh kosong.');
      taskInput.reportValidity();
      return;
    }

    taskInput.setCustomValidity('');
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
      const task = tasks.find((item) => item.id === editingTaskId);
      if (!task) return;
      Object.assign(task, taskData);
      taskDialog.close();
      render();
      showToast('Perubahan tugas berhasil disimpan.');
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
    updateFilterButtons();
    render();
    showToast('Tugas baru berhasil ditambahkan.');
  });

  document.querySelectorAll('.filter-chip').forEach((button) => {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.filter;
      closeSwipeActions();
      updateFilterButtons();
      renderTasks();
    });
  });

  taskListContainer.addEventListener('click', handleTaskListClick);
  taskListContainer.addEventListener('touchstart', handleTouchStart, { passive: true });
  taskListContainer.addEventListener('touchend', handleTouchEnd, { passive: true });

  themeToggle.addEventListener('click', toggleTheme);
  navThemeButton.addEventListener('click', toggleTheme);

  document.querySelectorAll('.nav-item[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      document.querySelectorAll('.nav-item[data-nav]').forEach((item) => item.classList.remove('is-active'));
      link.classList.add('is-active');
    });
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const navItem = document.querySelector(`[data-nav="${entry.target.id}"]`);
        if (!navItem) return;
        document.querySelectorAll('.nav-item[data-nav]').forEach((item) => item.classList.remove('is-active'));
        navItem.classList.add('is-active');
      });
    }, { rootMargin: '-25% 0px -60% 0px' });
    document.querySelectorAll('#overview, #tasks, #progress').forEach((section) => observer.observe(section));
  }
}

function openTaskForm(task = null) {
  taskForm.reset();
  editingTaskId = task ? task.id : null;
  document.getElementById('dialogTitle').textContent = task ? 'Edit tugas' : 'Tugas baru';
  taskForm.querySelector('.save-button span').textContent = task ? 'Simpan perubahan' : 'Simpan tugas';

  if (task) {
    taskInput.value = task.text || '';
    descriptionInput.value = task.description || '';
    subjectSelect.value = task.subject || '';
    deadlineInput.value = task.deadline || '';
    deadlineTimeInput.value = task.deadlineTime || '';
    const priority = taskForm.querySelector(`input[name="priority"][value="${task.priority || 'medium'}"]`);
    if (priority) priority.checked = true;
  } else {
    taskForm.querySelector('input[name="priority"][value="medium"]').checked = true;
  }

  if (!taskDialog.open) taskDialog.showModal();
  window.requestAnimationFrame(() => taskInput.focus({ preventScroll: true }));
}

function handleTaskListClick(event) {
  const actionButton = event.target.closest('[data-task-action]');
  const swipeElement = event.target.closest('.task-swipe');
  if (!swipeElement) {
    closeSwipeActions();
    return;
  }

  if (actionButton) {
    const taskId = Number(actionButton.dataset.taskId);
    const action = actionButton.dataset.taskAction;
    if (action === 'complete') toggleComplete(taskId);
    if (action === 'edit') {
      const task = tasks.find((item) => item.id === taskId);
      if (task) openTaskForm(task);
    }
    if (action === 'delete') deleteTask(taskId);
    if (action === 'menu') {
      swipeElement.classList.toggle('is-menu-open');
      swipeElement.classList.remove('is-edit-open', 'is-delete-open');
      openSwipeElement = swipeElement.classList.contains('is-menu-open') ? swipeElement : null;
    }
    return;
  }

  if (openSwipeElement) closeSwipeActions();
}

function handleTouchStart(event) {
  const card = event.target.closest('.task-swipe');
  if (!card || event.touches.length !== 1) {
    touchStart = null;
    return;
  }
  touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY, card };
}

function handleTouchEnd(event) {
  if (!touchStart || !event.changedTouches.length) return;
  const deltaX = event.changedTouches[0].clientX - touchStart.x;
  const deltaY = event.changedTouches[0].clientY - touchStart.y;
  const card = touchStart.card;
  touchStart = null;
  if (Math.abs(deltaX) < 48 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) return;

  closeSwipeActions();
  if (deltaX > 0) card.classList.add('is-edit-open');
  else card.classList.add('is-delete-open');
  openSwipeElement = card;
}

function closeSwipeActions() {
  if (!openSwipeElement) return;
  openSwipeElement.classList.remove('is-edit-open', 'is-delete-open', 'is-menu-open');
  openSwipeElement = null;
}

function updateFilterButtons() {
  document.querySelectorAll('.filter-chip').forEach((button) => {
    const isActive = button.dataset.filter === activeFilter;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
}

function getTaskGroups() {
  const today = localDateString();
  const pending = tasks.filter((task) => !task.completed);
  const completed = tasks.filter((task) => task.completed);
  const todayTasks = pending.filter((task) => task.deadline && task.deadline <= today);
  const upcomingTasks = pending.filter((task) => task.deadline && task.deadline > today);
  const unscheduledTasks = pending.filter((task) => !task.deadline);

  if (activeFilter === 'today') return [{ label: 'Hari ini', tasks: todayTasks }];
  if (activeFilter === 'upcoming') return [{ label: 'Mendatang', tasks: upcomingTasks }];
  if (activeFilter === 'completed') return [{ label: 'Selesai', tasks: completed }];
  return [
    { label: 'Perlu perhatian', tasks: todayTasks },
    { label: 'Mendatang', tasks: upcomingTasks },
    { label: 'Tanpa deadline', tasks: unscheduledTasks },
    { label: 'Selesai', tasks: completed }
  ];
}

function renderTasks() {
  taskListContainer.replaceChildren();
  const groups = getTaskGroups().filter((group) => group.tasks.length);
  const visibleCount = groups.reduce((count, group) => count + group.tasks.length, 0);
  document.getElementById('visibleTaskCount').textContent = `${visibleCount} tugas`;

  if (!groups.length) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    const visual = document.createElement('span');
    visual.className = 'empty-visual';
    visual.appendChild(createIcon(activeFilter === 'completed' ? 'check-check' : 'notebook-pen'));
    const title = document.createElement('strong');
    const message = document.createElement('p');
    if (activeFilter === 'completed') {
      title.textContent = 'Belum ada yang selesai';
      message.textContent = 'Tugas yang kamu selesaikan akan muncul di sini.';
    } else if (activeFilter === 'upcoming') {
      title.textContent = 'Belum ada deadline mendatang';
      message.textContent = 'Tugas dengan tanggal di hari berikutnya akan muncul di sini.';
    } else if (activeFilter === 'today') {
      title.textContent = 'Hari ini masih lapang';
      message.textContent = 'Tidak ada tugas yang jatuh tempo hari ini.';
    } else {
      title.textContent = 'Mulai dengan satu tugas';
      message.textContent = 'Tambahkan target kecil agar lebih mudah mulai bergerak.';
    }
    empty.append(visual, title, message);
    taskListContainer.appendChild(empty);
    lucide.createIcons();
    return;
  }

  groups.forEach((group) => {
    const section = document.createElement('section');
    section.className = 'task-group';
    const heading = document.createElement('h3');
    heading.className = 'group-heading';
    const title = document.createElement('span');
    const count = document.createElement('small');
    title.textContent = group.label;
    count.textContent = String(group.tasks.length);
    heading.append(title, count);
    section.appendChild(heading);
    group.tasks.forEach((task) => section.appendChild(createTaskElement(task)));
    taskListContainer.appendChild(section);
  });
  lucide.createIcons();
}

function createTaskElement(task) {
  const wrapper = document.createElement('div');
  wrapper.className = 'task-swipe';
  wrapper.dataset.taskId = String(task.id);

  const actions = document.createElement('div');
  actions.className = 'swipe-actions';
  const editAction = makeButton('swipe-edit', 'Edit tugas', 'pencil');
  editAction.dataset.taskAction = 'edit';
  const deleteAction = makeButton('swipe-delete', 'Hapus tugas', 'trash-2');
  deleteAction.dataset.taskAction = 'delete';
  [editAction, deleteAction].forEach((button) => {
    button.dataset.taskId = String(task.id);
    actions.appendChild(button);
  });

  const card = document.createElement('article');
  card.className = `task-card${task.completed ? ' is-completed' : ''}`;
  const checkButton = makeButton('task-check', task.completed ? 'Tandai belum selesai' : 'Tandai selesai', 'check');
  checkButton.dataset.taskAction = 'complete';
  checkButton.dataset.taskId = String(task.id);

  const copy = document.createElement('div');
  copy.className = 'task-copy';
  const titleRow = document.createElement('div');
  titleRow.className = 'task-title-row';
  const title = document.createElement('p');
  title.className = 'task-title';
  title.textContent = task.text || '';
  titleRow.appendChild(title);
  copy.appendChild(titleRow);

  if (task.description) {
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

  const status = document.createElement('span');
  status.className = `task-tag status-tag ${task.completed ? 'status-complete' : 'status-pending'}`;
  status.textContent = task.completed ? 'Selesai' : 'Berjalan';
  meta.appendChild(status);

  const priorityKey = Object.prototype.hasOwnProperty.call(priorityLabels, task.priority) ? task.priority : 'medium';
  const priority = document.createElement('span');
  priority.className = `task-tag priority-tag priority-${priorityKey}`;
  priority.textContent = priorityLabels[priorityKey];

  if (task.deadline || task.deadlineTime) {
    const deadline = document.createElement('span');
    deadline.className = 'task-tag task-deadline';
    deadline.appendChild(createIcon('calendar-clock'));
    deadline.appendChild(document.createTextNode(formatDeadline(task.deadline, task.deadlineTime)));
    if (task.deadline && task.deadline < localDateString()) deadline.classList.add('is-overdue');
    else if (task.deadline === localDateString()) deadline.classList.add('is-today');
    meta.appendChild(deadline);
  }
  meta.appendChild(priority);
  copy.appendChild(meta);

  const menuButton = makeButton('task-more', 'Buka tindakan tugas', 'ellipsis');
  menuButton.dataset.taskAction = 'menu';
  menuButton.dataset.taskId = String(task.id);

  const inlineActions = document.createElement('div');
  inlineActions.className = 'task-inline-actions';
  const inlineEdit = makeButton('inline-action', 'Edit tugas', 'pencil');
  inlineEdit.dataset.taskAction = 'edit';
  const inlineDelete = makeButton('inline-action inline-delete', 'Hapus tugas', 'trash-2');
  inlineDelete.dataset.taskAction = 'delete';
  [inlineEdit, inlineDelete].forEach((button) => {
    button.dataset.taskId = String(task.id);
    inlineActions.appendChild(button);
  });

  card.append(checkButton, copy, menuButton, inlineActions);
  wrapper.append(actions, card);
  return wrapper;
}

function renderProgress() {
  const completedTasks = tasks.filter((task) => task.completed);
  const total = tasks.length;
  const percent = total ? Math.round((completedTasks.length / total) * 100) : 0;
  animateCount(document.getElementById('totalCount'), total);
  animateCount(document.getElementById('pendingCount'), total - completedTasks.length);
  animateCount(document.getElementById('completedCount'), completedTasks.length);
  animateCount(document.getElementById('progressPercent'), percent, '%');
  animateCount(document.getElementById('ringPercent'), percent, '%');
  document.getElementById('progressFill').style.width = `${percent}%`;
  document.getElementById('progressBar').setAttribute('aria-valuenow', String(percent));
  document.getElementById('progressRing').style.setProperty('--progress', `${percent}%`);
  document.getElementById('progressRing').setAttribute('aria-label', `${percent}% tugas selesai`);

  gardenContainer.replaceChildren();
  if (!completedTasks.length) {
    const empty = document.createElement('p');
    empty.className = 'completed-empty';
    empty.textContent = 'Tugas yang selesai akan tersimpan di sini.';
    gardenContainer.appendChild(empty);
    return;
  }

  completedTasks.forEach((task, index) => {
    const item = document.createElement('div');
    item.className = 'completed-item';
    item.style.animationDelay = `${Math.min(index, 8) * 35}ms`;
    const check = document.createElement('span');
    check.className = 'completed-check';
    check.appendChild(createIcon('check'));
    const copy = document.createElement('div');
    copy.className = 'completed-copy';
    const subject = document.createElement('div');
    subject.className = 'completed-subject';
    subject.textContent = task.subject || 'Tanpa mata kuliah';
    const title = document.createElement('p');
    title.className = 'completed-title';
    title.textContent = task.text || '';
    copy.append(subject, title);
    item.append(check, copy);
    gardenContainer.appendChild(item);
  });
  lucide.createIcons();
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
  const duration = 320;
  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = `${Math.round(startValue + (value - startValue) * eased)}${suffix}`;
    if (progress < 1) countAnimations.set(element, window.requestAnimationFrame(update));
    else countAnimations.delete(element);
  }
  countAnimations.set(element, window.requestAnimationFrame(update));
}

function render() {
  renderTasks();
  renderProgress();
  localStorage.setItem('azkaTasksVanilla', JSON.stringify(tasks));
}

function toggleComplete(taskId) {
  const task = tasks.find((item) => item.id === taskId);
  if (!task) return;
  task.completed = !task.completed;
  closeSwipeActions();
  render();
  showToast(task.completed ? 'Tugas ditandai selesai.' : 'Tugas dikembalikan ke daftar.');
}

function deleteTask(taskId) {
  tasks = tasks.filter((task) => task.id !== taskId);
  closeSwipeActions();
  render();
  showToast('Tugas berhasil dihapus.');
}

function formatDeadline(dateString, timeString) {
  const parts = [];
  if (dateString) {
    const [year, month, day] = dateString.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    parts.push(new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' }).format(date));
  }
  if (timeString) parts.push(timeString.replace(':', '.'));
  return parts.join(' · ');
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
    window.setTimeout(() => toast.remove(), 190);
  }, 2500);
}

function setTheme(theme) {
  document.body.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').setAttribute('content', theme === 'dark' ? '#0b1120' : '#f7f9fc');
  const iconName = theme === 'dark' ? 'sun' : 'moon';
  const label = theme === 'dark' ? 'Aktifkan tema terang' : 'Aktifkan tema gelap';
  themeToggle.replaceChildren(createIcon(iconName));
  themeToggle.setAttribute('aria-label', label);
  navThemeButton.replaceChildren(createIcon(iconName));
  const themeLabel = document.createElement('span');
  themeLabel.textContent = 'Tema';
  navThemeButton.appendChild(themeLabel);
  lucide.createIcons();
}

function toggleTheme() {
  setTheme(document.body.dataset.theme === 'dark' ? 'light' : 'dark');
}

initialize();
