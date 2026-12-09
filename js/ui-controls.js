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
    dialog.scrollTop = 0;
    dialog.scrollLeft = 0;
    const surface = dialog.querySelector('.ui-sheet-surface');
    if (surface) surface.scrollTop = 0;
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
      ? 200
      : 185;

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
