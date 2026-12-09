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
  if (typeof bindBackupEvents === 'function') bindBackupEvents();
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
  document.querySelectorAll('.filter-chip[data-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.filter;
      updateFilterButtons();
      renderTasksPage();
    });
  });

  /* Dedicated Archive Page Controls */
  const archiveSearchInput = document.getElementById('archiveSearch');
  const clearArchiveSearchBtn = document.getElementById('clearArchiveSearch');
  archiveSearchInput?.addEventListener('input', (event) => {
    const raw = event.target.value;
    if (clearArchiveSearchBtn) clearArchiveSearchBtn.hidden = !raw;
    const nextQuery = raw.trim().toLocaleLowerCase('id-ID');
    window.clearTimeout(archiveSearchDebounceTimeout);
    archiveSearchDebounceTimeout = window.setTimeout(() => {
      archiveSearchQuery = nextQuery;
      renderArchivePage();
    }, SEARCH_DEBOUNCE_MS);
  });
  clearArchiveSearchBtn?.addEventListener('click', () => {
    window.clearTimeout(archiveSearchDebounceTimeout);
    if (archiveSearchInput) archiveSearchInput.value = '';
    clearArchiveSearchBtn.hidden = true;
    archiveSearchQuery = '';
    renderArchivePage();
    archiveSearchInput?.focus();
  });
  document.getElementById('archiveFilterChips')?.addEventListener('click', (event) => {
    const chip = event.target.closest('[data-archive-filter]');
    if (!chip) return;
    archiveFilter = chip.dataset.archiveFilter || 'all';
    updateArchiveFilterButtons();
    renderArchivePage();
  });

  /* Dedicated Priority Page Controls */
  document.getElementById('prioritySummaryGrid')?.addEventListener('click', (event) => {
    const card = event.target.closest('[data-priority-level]');
    if (!card) return;
    const level = card.dataset.priorityLevel;
    priorityPageFilter = priorityPageFilter === level ? 'all' : level;
    renderPriorityPage();
  });
  document.getElementById('priorityFilterChips')?.addEventListener('click', (event) => {
    const chip = event.target.closest('[data-priority-filter]');
    if (!chip) return;
    priorityPageFilter = chip.dataset.priorityFilter || 'all';
    renderPriorityPage();
  });

  /* Dedicated Subjects Showcase Page Controls */
  const subjectsPageSearchInput = document.getElementById('subjectsPageSearch');
  const clearSubjectsPageSearchBtn = document.getElementById('clearSubjectsPageSearch');
  subjectsPageSearchInput?.addEventListener('input', (event) => {
    const raw = event.target.value;
    if (clearSubjectsPageSearchBtn) clearSubjectsPageSearchBtn.hidden = !raw;
    const nextQuery = raw.trim().toLocaleLowerCase('id-ID');
    window.clearTimeout(subjectsSearchDebounceTimeout);
    subjectsSearchDebounceTimeout = window.setTimeout(() => {
      subjectsPageQuery = nextQuery;
      renderSubjectsPage();
    }, SEARCH_DEBOUNCE_MS);
  });
  clearSubjectsPageSearchBtn?.addEventListener('click', () => {
    window.clearTimeout(subjectsSearchDebounceTimeout);
    if (subjectsPageSearchInput) subjectsPageSearchInput.value = '';
    clearSubjectsPageSearchBtn.hidden = true;
    subjectsPageQuery = '';
    renderSubjectsPage();
    subjectsPageSearchInput?.focus();
  });
  document.getElementById('subjectsCardGrid')?.addEventListener('click', (event) => {
    const card = event.target.closest('.subject-showcase-card');
    if (!card || !card.dataset.subjectId) return;
    selectedSubject = card.dataset.subjectId;
    activeFilter = 'all';
    searchQuery = '';
    if (taskSearchInput) taskSearchInput.value = '';
    if (clearTaskSearchBtn) clearTaskSearchBtn.hidden = true;
    updateSubjectFilterUI();
    updateFilterButtons();
    dirtyPages.add('tasks');
    navigateToTarget('#/tasks');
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

  /* Quick Access & More Navigation Menu (Unified Route Delegation) */
  document.getElementById('homeQuickAccessGrid')?.addEventListener('click', (event) => {
    const targetBtn = event.target.closest('[data-nav-target]');
    if (!targetBtn) return;
    navigateToTarget(targetBtn.dataset.navTarget);
  });

  moreMenuTrigger?.addEventListener('click', () => {
    if (!moreMenuDialog) return;
    syncNavigationState(currentRoute, currentSubpage);
    openDialog(moreMenuDialog, moreMenuTrigger);
  });
  document.getElementById('closeMoreMenu')?.addEventListener('click', () => {
    closeDialog(moreMenuDialog, moreMenuTrigger);
  });
  document.getElementById('moreMenuList')?.addEventListener('click', (event) => {
    const item = event.target.closest('[data-nav-target]');
    if (!item) return;
    const target = item.dataset.navTarget;
    closeDialog(moreMenuDialog, moreMenuTrigger);
    navigateToTarget(target);
  });
  if (moreMenuDialog) {
    registerDialogDismiss(moreMenuDialog, null, moreMenuTrigger);
  }

  /* Bottom Navigation Click Micro-Interaction */
  document.querySelector('.bottom-nav')?.addEventListener('click', (event) => {
    if (prefersReducedMotion()) return;
    const btn = event.target.closest('.nav-item, .nav-fab');
    if (!btn) return;
    btn.classList.remove('is-popping');
    void btn.offsetWidth;
    btn.classList.add('is-popping');
    window.setTimeout(() => btn.classList.remove('is-popping'), 280);
  });

  window.addEventListener('hashchange', renderRoute);
}

function initializeRoute() {
  if (!parseHashRoute()) {
    history.replaceState(null, '', '#/home');
  }
  renderRoute();
}

function parseHashRoute() {
  const raw = location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return null;
  const parts = raw.split('/').filter(Boolean);
  let route = parts[0] || '';
  let subpage = parts[1] || null;
  if (route === 'tasks' && (subpage === 'archive' || subpage === 'priority')) {
    route = subpage;
    subpage = null;
  }
  if (!Object.prototype.hasOwnProperty.call(routeTitles, route)) return null;
  if (route === 'settings' && subpage && (typeof SETTINGS_SUBPAGE_META === 'undefined' || !Object.prototype.hasOwnProperty.call(SETTINGS_SUBPAGE_META, subpage))) {
    subpage = null;
  } else if (route !== 'settings') {
    subpage = null;
  }
  return { route, subpage };
}

function getRouteFromHash() {
  return parseHashRoute()?.route || null;
}

function navigateToTarget(targetHash) {
  if (!targetHash) return;
  if (location.hash === targetHash) {
    renderRoute();
    return;
  }
  location.hash = targetHash;
}

function getActiveMoreMenuKey(route, subpage) {
  if (route === 'settings') {
    return subpage === 'subjects' ? 'subjects' : 'settings';
  }
  if (route === 'progress') return 'progress';
  if (route === 'tasks' && subpage === 'archive') return 'archive';
  return null;
}

function syncNavigationState(route, subpage) {
  document.querySelectorAll('.nav-item[data-route]').forEach((item) => {
    const isActive = item.dataset.route === route;
    item.classList.toggle('is-active', isActive);
    if (isActive) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  });

  let pageTitle = routeTitles[route] || 'Beranda';
  if (route === 'settings' && subpage && typeof SETTINGS_SUBPAGE_META !== 'undefined' && SETTINGS_SUBPAGE_META[subpage]) {
    pageTitle = SETTINGS_SUBPAGE_META[subpage].crumb;
  }
  document.title = `${pageTitle} · Pengingat Tugas`;
}

function renderRoute() {
  const parsed = parseHashRoute();
  if (!parsed) {
    history.replaceState(null, '', '#/home');
    return renderRoute();
  }

  const { route, subpage } = parsed;
  const prevRoute = currentRoute;
  const targetPageEl = document.querySelector(`.page-view[data-page="${route}"]`);
  const isPageSwitch = prevRoute !== route || (targetPageEl ? targetPageEl.hidden : true);

  currentRoute = route;
  currentSubpage = subpage;

  if (moreMenuDialog && moreMenuDialog.open) {
    closeDialog(moreMenuDialog, moreMenuTrigger);
  }
  closeTaskActions();
  closePopover(activePopover, true);

  if (cachedTaskIndexDate && cachedTaskIndexDate !== localDateString()) {
    invalidatePages('home', 'tasks', 'schedule', 'calendar');
  }

  if (route === 'schedule' || dirtyPages.has(route)) {
    renderPage(route);
  } else if (route === 'home' && isPageSwitch) {
    renderHomeSchedules();
  }

  if (route === 'settings') {
    if (subpage && typeof openSettingsSubpage === 'function') {
      if (activeSettingsSubpage !== subpage) {
        openSettingsSubpage(subpage, { syncHash: false });
      }
    } else if (!subpage && typeof closeSettingsSubpage === 'function' && activeSettingsSubpage) {
      closeSettingsSubpage({ animate: !isPageSwitch, syncHash: false });
    }
  } else if (typeof closeSettingsSubpage === 'function' && activeSettingsSubpage) {
    closeSettingsSubpage({ animate: false, syncHash: false });
  }

  if (isPageSwitch) {
    document.querySelectorAll('.page-view').forEach((page) => {
      const isActive = page.dataset.page === route;
      page.hidden = !isActive;
      page.classList.remove('page-enter');
      if (isActive) {
        void page.offsetWidth;
        page.classList.add('page-enter');
      }
    });
    if (window.scrollY > 0) window.scrollTo(0, 0);
  }

  syncNavigationState(route, subpage);
}



initialize();
