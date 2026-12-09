/* Subject Management (Settings Page) */
function buildSubjectColorSwatches() {
  if (!subjectColorSwatches) return;
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < SUBJECT_COLOR_PALETTE.length; i += 1) {
    const swatch = SUBJECT_COLOR_PALETTE[i];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'subject-color-swatch';
    btn.dataset.subjectColor = swatch.value;
    btn.style.setProperty('--swatch-color', swatch.value);
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-checked', 'false');
    btn.setAttribute('aria-label', `Warna ${swatch.label}`);
    btn.setAttribute('title', swatch.label);
    btn.appendChild(createIcon('check'));
    fragment.appendChild(btn);
  }
  subjectColorSwatches.replaceChildren(fragment);
}

function setSubjectFormColor(color) {
  const normalized = normalizeHexColor(color);
  subjectColorInput.value = normalized;
  subjectColorSwatches.querySelectorAll('.subject-color-swatch').forEach((btn) => {
    const isSelected = btn.dataset.subjectColor === normalized;
    btn.classList.toggle('is-selected', isSelected);
    btn.setAttribute('aria-checked', String(isSelected));
  });
  updateSubjectFormPreview();
}

function updateSubjectFormPreview() {
  const color = normalizeHexColor(subjectColorInput.value);
  const code = subjectCodeInput.value.trim().toUpperCase();
  const name = subjectNameInput.value.trim();

  subjectPreviewBar.style.setProperty('--subject-color', color);
  subjectPreviewCode.textContent = code || 'MK';
  subjectPreviewCode.hidden = !code;
  subjectPreviewName.textContent = name || 'Pratinjau mata kuliah';
}

function renderSettingsSubjects(animateMode = null, targetName = null) {
  const scopeSemId = getEffectiveViewingSemesterId();
  const scopedSubjects = [];
  for (let index = 0; index < subjects.length; index += 1) {
    if ((subjects[index].semesterId || activeSemesterId) === scopeSemId) {
      scopedSubjects.push({ subject: subjects[index], index });
    }
  }

  settingsSubjectCount.textContent = `${scopedSubjects.length} mata kuliah`;
  const menuSubjectBadge = document.getElementById('settingsMenuSubjectBadge');
  if (menuSubjectBadge) menuSubjectBadge.textContent = `${scopedSubjects.length} mata kuliah`;

  if (!scopedSubjects.length) {
    settingsSubjectList.replaceChildren(
      createEmptyState('Belum ada mata kuliah di semester ini', 'Tambahkan mata kuliah untuk mulai mengelompokkan tugas & jadwal.', 'book-open')
    );
    return;
  }

  const query = settingsSubjectQuery;
  const matched = [];
  for (let i = 0; i < scopedSubjects.length; i += 1) {
    const { subject, index } = scopedSubjects[i];
    if (query) {
      const hit =
        subject.name.toLocaleLowerCase('id-ID').includes(query) ||
        String(subject.code || '').toLocaleLowerCase('id-ID').includes(query) ||
        String(subject.lecturer || '').toLocaleLowerCase('id-ID').includes(query);
      if (!hit) continue;
    }
    matched.push({ subject, index });
  }

  if (!matched.length) {
    settingsSubjectList.replaceChildren(
      createEmptyState('Mata kuliah tidak ditemukan', 'Coba kata kunci nama, kode, atau dosen lain.', 'search')
    );
    return;
  }

  const indexStats = getTaskIndex(scopeSemId).bySubjectId;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < matched.length; i += 1) {
    const { subject, index } = matched[i];
    const item = document.createElement('div');
    item.className = 'subject-manage-item';
    item.style.setProperty('--subject-color', subject.color);
    if (animateMode === 'add' && subject.name === targetName) item.classList.add('is-entering');
    else if (animateMode === 'edit' && subject.name === targetName) item.classList.add('is-updated');

    const copy = document.createElement('div');
    copy.className = 'subject-manage-copy';

    const topRow = document.createElement('div');
    topRow.className = 'subject-manage-top';
    if (subject.code) {
      const codeBadge = document.createElement('span');
      codeBadge.className = 'subject-code-badge';
      codeBadge.textContent = subject.code;
      topRow.appendChild(codeBadge);
    }

    const linkedCount = indexStats.get(subject.id)?.total || 0;
    const taskPill = document.createElement('span');
    taskPill.className = 'subject-manage-tasks-pill';
    taskPill.textContent = linkedCount ? `${linkedCount} tugas` : 'Belum ada tugas';
    topRow.appendChild(taskPill);

    const nameEl = document.createElement('p');
    nameEl.className = 'subject-manage-name';
    nameEl.textContent = subject.name;

    const lecturerEl = document.createElement('span');
    lecturerEl.className = 'subject-manage-lecturer';
    lecturerEl.append(
      createIcon('user'),
      document.createTextNode(subject.lecturer || 'Dosen belum diatur')
    );

    copy.append(topRow, nameEl, lecturerEl);

    const actions = document.createElement('div');
    actions.className = 'subject-manage-actions';

    const editBtn = makeButton('subject-action-btn', `Edit mata kuliah ${subject.name}`, 'pencil');
    editBtn.dataset.subjectAction = 'edit';
    editBtn.dataset.subjectIndex = String(index);

    const deleteBtn = makeButton('subject-action-btn is-danger', `Hapus mata kuliah ${subject.name}`, 'trash-2');
    deleteBtn.dataset.subjectAction = 'delete';
    deleteBtn.dataset.subjectIndex = String(index);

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

  const existing = index !== null ? subjects[index] : undefined;
  const isEdit = existing !== undefined;
  document.getElementById('subjectDialogEyebrow').textContent = isEdit ? 'Ubah mata kuliah' : 'Manajemen mata kuliah';
  document.getElementById('subjectDialogTitle').textContent = isEdit ? 'Edit Mata Kuliah' : 'Tambah Mata Kuliah';
  document.getElementById('saveSubjectBtn').querySelector('span').textContent = isEdit ? 'Simpan perubahan' : 'Simpan';

  subjectNameInput.value = isEdit ? existing.name : '';
  subjectCodeInput.value = isEdit ? (existing.code || '') : '';
  subjectLecturerInput.value = isEdit ? (existing.lecturer || '') : '';
  setSubjectFormColor(isEdit ? existing.color : pickNextSubjectColor());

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
  setSubjectFormColor(SUBJECT_COLOR_PALETTE[0].value);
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

  const code = subjectCodeInput.value.trim().toUpperCase().slice(0, 20);
  const lecturer = subjectLecturerInput.value.trim().slice(0, 120);
  const color = normalizeHexColor(subjectColorInput.value);

  const targetSemId = editingSubjectIndex !== null && subjects[editingSubjectIndex]
    ? (subjects[editingSubjectIndex].semesterId || activeSemesterId)
    : getEffectiveViewingSemesterId();
  const normalized = name.toLocaleLowerCase('id-ID');
  const duplicateIndex = subjects.findIndex(
    (item, idx) => idx !== editingSubjectIndex && (item.semesterId || activeSemesterId) === targetSemId && item.name.toLocaleLowerCase('id-ID') === normalized
  );
  if (duplicateIndex !== -1) {
    showSubjectNameError('Mata kuliah ini sudah ada di semester ini.');
    return;
  }

  if (editingSubjectIndex !== null && subjects[editingSubjectIndex] !== undefined) {
    const existing = subjects[editingSubjectIndex];
    const oldName = existing.name;
    const isUnchanged =
      oldName === name &&
      (existing.code || '') === code &&
      (existing.lecturer || '') === lecturer &&
      existing.color === color;

    if (isUnchanged) {
      closeDialog(subjectFormDialog);
      return;
    }

    subjects[editingSubjectIndex] = {
      ...existing,
      name,
      code,
      lecturer,
      color
    };

    let updatedTasksCount = 0;
    for (let i = 0; i < tasks.length; i += 1) {
      if (tasks[i].subjectId === existing.id || tasks[i].subject === oldName) {
        tasks[i].subjectId = existing.id;
        tasks[i].subject = name;
        updatedTasksCount += 1;
      }
    }
    if (selectedSubject === existing.id || selectedSubject === oldName) {
      selectedSubject = existing.id;
      updateSubjectFilterUI();
    }
    if (subjectIdInput.value === existing.id || subjectInput.value === oldName) {
      subjectIdInput.value = existing.id;
      subjectInput.value = name;
      updateSubjectPickerValue();
    }

    let updatedSchedulesCount = 0;
    for (let i = 0; i < schedules.length; i += 1) {
      if (schedules[i].subjectId === existing.id || schedules[i].subject === oldName) {
        schedules[i].subjectId = existing.id;
        schedules[i].subject = name;
        schedules[i].code = code;
        schedules[i].lecturer = lecturer;
        updatedSchedulesCount += 1;
      }
    }

    saveSubjects();
    if (updatedTasksCount > 0) saveTasks();
    if (updatedSchedulesCount > 0) saveSchedules();
    closeDialog(subjectFormDialog);
    invalidatePages();
    renderSettingsSemesters();
    renderSettingsSubjects('edit', name);
    renderSettingsSchedules();
    dirtyPages.delete('settings');
    showToast(
      updatedTasksCount
        ? `Mata kuliah & ${updatedTasksCount} tugas diperbarui.`
        : 'Mata kuliah diperbarui.',
      'success'
    );
    return;
  }

  subjects.push({
    id: `sub-${Date.now()}`,
    semesterId: targetSemId,
    name,
    code,
    lecturer,
    color
  });
  saveSubjects();
  closeDialog(subjectFormDialog);
  invalidatePages('tasks', 'progress', 'schedule');
  renderSettingsSemesters();
  renderSettingsSubjects('add', name);
  renderSettingsSchedules();
  dirtyPages.delete('settings');
  showToast('Mata kuliah ditambahkan.', 'success');
}

function renderReassignSubjectList(otherSubjects) {
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < otherSubjects.length; i += 1) {
    const subject = otherSubjects[i];
    const isSelected = subject.name === selectedReassignSubject;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `reassign-item${isSelected ? ' is-selected' : ''}`;
    btn.setAttribute('role', 'option');
    btn.setAttribute('aria-selected', String(isSelected));
    const label = document.createElement('span');
    label.textContent = subject.name;
    btn.appendChild(label);
    if (isSelected) btn.appendChild(createIcon('check'));
    btn.addEventListener('click', () => {
      selectedReassignSubject = subject.name;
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

  const subjectSemId = subject.semesterId || activeSemesterId;
  const linkedCount = getTaskIndex(subjectSemId).bySubjectId.get(subject.id)?.total || 0;
  const otherSubjects = subjects.filter((item, idx) => idx !== index && (item.semesterId || activeSemesterId) === subjectSemId);

  document.getElementById('deleteSubjectName').textContent = subject.code
    ? `${subject.code} · ${subject.name}`
    : subject.name;
  const unassignRadio = deleteSubjectDialog.querySelector('input[name="deleteSubjectMode"][value="unassign"]');
  unassignRadio.checked = true;
  reassignSubjectList.hidden = true;

  if (linkedCount > 0) {
    document.getElementById('deleteSubjectHint').textContent =
      `Ada ${linkedCount} tugas yang memakai mata kuliah ini. Tugas tidak akan dihapus.`;
    deleteSubjectHandling.hidden = false;
    if (otherSubjects.length > 0) {
      reassignModeOption.hidden = false;
      selectedReassignSubject = otherSubjects[0].name;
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

  const subjectId = subject.id;
  const subjectName = subject.name;
  const mode = deleteSubjectDialog.querySelector('input[name="deleteSubjectMode"]:checked')?.value || 'unassign';
  const targetSubject = mode === 'reassign' && selectedReassignSubject ? selectedReassignSubject : '';
  const targetSubjectRecord = targetSubject ? getSubjectByName(targetSubject) : null;

  let affectedCount = 0;
  for (let i = 0; i < tasks.length; i += 1) {
    if (tasks[i].subjectId === subjectId || tasks[i].subject === subjectName) {
      tasks[i].subjectId = targetSubjectRecord ? targetSubjectRecord.id : '';
      tasks[i].subject = targetSubjectRecord ? targetSubjectRecord.name : '';
      affectedCount += 1;
    }
  }

  let affectedSchedules = 0;
  for (let i = 0; i < schedules.length; i += 1) {
    if (schedules[i].subjectId === subjectId || schedules[i].subject === subjectName) {
      if (targetSubjectRecord) {
        schedules[i].subjectId = targetSubjectRecord.id;
        schedules[i].subject = targetSubjectRecord.name;
        schedules[i].code = targetSubjectRecord.code || '';
        schedules[i].lecturer = targetSubjectRecord.lecturer || '';
      } else {
        schedules[i].subjectId = '';
      }
      affectedSchedules += 1;
    }
  }

  if (selectedSubject === subjectId || selectedSubject === subjectName) {
    selectedSubject = targetSubjectRecord ? targetSubjectRecord.id : '';
    updateSubjectFilterUI();
  }
  if (subjectIdInput.value === subjectId || subjectInput.value === subjectName) {
    subjectIdInput.value = targetSubjectRecord ? targetSubjectRecord.id : '';
    subjectInput.value = targetSubjectRecord ? targetSubjectRecord.name : '';
    updateSubjectPickerValue();
  }

  subjects.splice(index, 1);
  saveSubjects();
  if (affectedCount > 0) saveTasks();
  if (affectedSchedules > 0) saveSchedules();
  closeDialog(deleteSubjectDialog);
  triggerHaptic(10);

  const finalize = () => {
    invalidatePages();
    renderSettingsSemesters();
    renderSettingsSubjects();
    renderSettingsSchedules();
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

/* Dedicated Subjects Showcase Page (#page-subjects) */
function buildSubjectScheduleSummaryMap(semesterId = activeSemesterId) {
  const map = new Map();
  for (let i = 0; i < schedules.length; i += 1) {
    const sch = schedules[i];
    if ((sch.semesterId || activeSemesterId) !== semesterId) continue;
    const subRec = resolveScheduleSubject(sch);
    const subId = subRec ? subRec.id : sch.subjectId;
    if (!subId) continue;
    let list = map.get(subId);
    if (!list) {
      list = [];
      map.set(subId, list);
    }
    list.push(sch);
  }
  return map;
}

function formatSubjectScheduleLine(subjectSchedules) {
  if (!subjectSchedules || !subjectSchedules.length) return 'Belum terjadwal';
  const sorted = [...subjectSchedules].sort((a, b) => {
    const dayDiff = (Number(a.dayOfWeek) || 1) - (Number(b.dayOfWeek) || 1);
    if (dayDiff !== 0) return dayDiff;
    return parseTimeToMinutes(a.startTime) - parseTimeToMinutes(b.startTime);
  });
  if (sorted.length === 1) {
    const first = sorted[0];
    const dayName = scheduleDayFullNames[(Number(first.dayOfWeek) || 1) - 1] || 'Senin';
    const timeRange = `${formatClock(first.startTime)}–${formatClock(first.endTime)}`;
    return `${dayName}, ${timeRange}`;
  }
  const dayNames = [];
  for (let i = 0; i < sorted.length; i += 1) {
    const dayName = scheduleDayFullNames[(Number(sorted[i].dayOfWeek) || 1) - 1];
    if (dayName && !dayNames.includes(dayName)) dayNames.push(dayName);
  }
  return `${dayNames.join(', ')} · ${sorted.length} sesi`;
}

function renderSubjectsPage() {
  const grid = document.getElementById('subjectsCardGrid');
  if (!grid) return;

  const activeSem = getActiveSemester();
  const semLabelEl = document.getElementById('subjectsSemesterLabel');
  if (semLabelEl && activeSem) {
    semLabelEl.textContent = `${activeSem.name} · ${activeSem.term} ${activeSem.academicYear}`;
  }

  const scopedSubjects = getSubjectsForSemester(activeSemesterId)
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name, 'id-ID'));

  const totalBadge = document.getElementById('subjectsTotalBadge');
  if (totalBadge) totalBadge.textContent = `${scopedSubjects.length} mata kuliah`;

  if (!scopedSubjects.length) {
    grid.replaceChildren(
      createEmptyState(
        'Belum ada mata kuliah',
        'Tambahkan mata kuliah melalui menu Setelan agar tampil rapi di sini.',
        'book-open'
      )
    );
    return;
  }

  const query = subjectsPageQuery;
  const matched = query
    ? scopedSubjects.filter((subject) => (
      subject.name.toLocaleLowerCase('id-ID').includes(query)
      || String(subject.code || '').toLocaleLowerCase('id-ID').includes(query)
      || String(subject.lecturer || '').toLocaleLowerCase('id-ID').includes(query)
    ))
    : scopedSubjects;

  if (!matched.length) {
    grid.replaceChildren(
      createEmptyState(
        'Mata kuliah tidak ditemukan',
        'Coba kata kunci nama mata kuliah, kode, atau dosen lain.',
        'search'
      )
    );
    return;
  }

  const taskStatsMap = getTaskIndex(activeSemesterId).bySubjectId;
  const scheduleMap = buildSubjectScheduleSummaryMap(activeSemesterId);
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < matched.length; i += 1) {
    const subject = matched[i];
    const stats = taskStatsMap.get(subject.id) || { total: 0, completed: 0 };
    const pendingCount = Math.max(0, stats.total - stats.completed);
    const percent = stats.total ? Math.round((stats.completed / stats.total) * 100) : 0;
    const scheduleLine = formatSubjectScheduleLine(scheduleMap.get(subject.id));

    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'subject-showcase-card';
    card.dataset.subjectId = subject.id;
    card.style.setProperty('--subject-color', subject.color || '#4f46e5');
    card.setAttribute('aria-label', `Lihat tugas untuk ${subject.name}`);

    const head = document.createElement('div');
    head.className = 'subject-showcase-head';

    const avatar = document.createElement('span');
    avatar.className = 'subject-showcase-avatar';
    avatar.setAttribute('aria-hidden', 'true');
    avatar.appendChild(createIcon('book-open'));

    const headBody = document.createElement('div');
    headBody.className = 'subject-showcase-head-body';

    const topRow = document.createElement('div');
    topRow.className = 'subject-showcase-top';

    const codeBadge = document.createElement('span');
    codeBadge.className = 'subject-showcase-code';
    codeBadge.textContent = subject.code || 'Mata Kuliah';

    const taskPill = document.createElement('span');
    taskPill.className = 'subject-showcase-pill';
    if (stats.total === 0) {
      taskPill.textContent = '0 tugas';
    } else if (pendingCount === 0) {
      taskPill.classList.add('is-done');
      taskPill.textContent = 'Semua selesai';
    } else {
      taskPill.classList.add('has-active');
      taskPill.textContent = `${pendingCount} aktif`;
    }

    topRow.append(codeBadge, taskPill);

    const nameEl = document.createElement('h2');
    nameEl.className = 'subject-showcase-name';
    nameEl.textContent = subject.name;

    headBody.append(topRow, nameEl);
    head.append(avatar, headBody);

    const meta = document.createElement('div');
    meta.className = 'subject-showcase-meta';

    const lecturerRow = document.createElement('div');
    lecturerRow.className = 'subject-showcase-meta-row';
    const lecturerText = document.createElement('span');
    lecturerText.textContent = subject.lecturer || 'Dosen belum diatur';
    lecturerRow.append(createIcon('user'), lecturerText);

    const scheduleRow = document.createElement('div');
    scheduleRow.className = 'subject-showcase-meta-row';
    const scheduleText = document.createElement('span');
    scheduleText.textContent = scheduleLine;
    scheduleRow.append(createIcon('calendar-clock'), scheduleText);

    meta.append(lecturerRow, scheduleRow);

    card.append(head, meta);

    if (stats.total > 0) {
      const footer = document.createElement('div');
      footer.className = 'subject-showcase-footer';

      const track = document.createElement('div');
      track.className = 'subject-showcase-track';
      const fill = document.createElement('span');
      fill.style.width = `${percent}%`;
      track.appendChild(fill);

      const ratio = document.createElement('span');
      ratio.className = 'subject-showcase-ratio';
      ratio.textContent = `${stats.completed}/${stats.total} selesai`;

      footer.append(track, ratio);
      card.appendChild(footer);
    }

    fragment.appendChild(card);
  }

  grid.replaceChildren(fragment);
}
