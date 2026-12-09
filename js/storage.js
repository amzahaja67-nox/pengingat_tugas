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
    dirtyPages.add('archive');
    dirtyPages.add('priority');
    dirtyPages.add('subjects');
    dirtyPages.add('schedule');
    dirtyPages.add('calendar');
    dirtyPages.add('progress');
    dirtyPages.add('settings');
    return;
  }
  pages.forEach((page) => {
    dirtyPages.add(page);
    if (page === 'tasks') {
      dirtyPages.add('archive');
      dirtyPages.add('priority');
      dirtyPages.add('subjects');
    } else if (page === 'schedule') {
      dirtyPages.add('subjects');
    }
  });
}

function renderPage(route) {
  if (route === 'home') renderHome();
  else if (route === 'tasks') renderTasksPage();
  else if (route === 'archive') renderArchivePage();
  else if (route === 'priority') renderPriorityPage();
  else if (route === 'subjects') renderSubjectsPage();
  else if (route === 'schedule') renderSchedulePage();
  else if (route === 'calendar') renderCalendar();
  else if (route === 'progress') renderProgress();
  else if (route === 'settings') {
    renderSettingsSemesters();
    renderSemesterScopeBar();
    renderSettingsSubjects();
    renderSettingsSchedules();
    updateReminderSettingsUI();
    if (typeof renderBackupSummaryUI === 'function') renderBackupSummaryUI();
  }
  dirtyPages.delete(route);
}

function syncActivePage() {
  renderPage(currentRoute);
  completionAnimationTaskId = null;
}


function render() {
  saveTasks();
  invalidatePages('home', 'tasks', 'calendar', 'progress', 'settings');
  syncActivePage();
}
