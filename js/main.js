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
  if (route !== 'settings' && typeof closeSettingsSubpage === 'function' && activeSettingsSubpage) {
    closeSettingsSubpage({ animate: false });
  }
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



initialize();
