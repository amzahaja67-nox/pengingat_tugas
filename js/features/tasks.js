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
