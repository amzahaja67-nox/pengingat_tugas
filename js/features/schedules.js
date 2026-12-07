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
  const menuScheduleBadge = document.getElementById('settingsMenuScheduleBadge');
  if (menuScheduleBadge) menuScheduleBadge.textContent = `${scopedSchedules.length} jadwal`;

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
