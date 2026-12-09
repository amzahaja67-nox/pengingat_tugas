/* Academic Semester Management Controller */
function getAllSemesterStatsMap() {
  const statsMap = new Map();
  for (let i = 0; i < semesters.length; i += 1) {
    statsMap.set(semesters[i].id, { subjects: 0, schedules: 0, tasks: 0 });
  }
  const bump = (semId, key) => {
    const id = semId || activeSemesterId;
    let entry = statsMap.get(id);
    if (!entry) {
      entry = { subjects: 0, schedules: 0, tasks: 0 };
      statsMap.set(id, entry);
    }
    entry[key] += 1;
  };
  for (let i = 0; i < subjects.length; i += 1) bump(subjects[i].semesterId, 'subjects');
  for (let i = 0; i < schedules.length; i += 1) bump(schedules[i].semesterId, 'schedules');
  for (let i = 0; i < tasks.length; i += 1) bump(tasks[i].semesterId, 'tasks');
  return statsMap;
}

function getSemesterStats(semesterId) {
  return getAllSemesterStatsMap().get(semesterId) || { subjects: 0, schedules: 0, tasks: 0 };
}

function renderSettingsSemesters() {
  if (!settingsSemesterList || !activeSemesterSummary || !settingsSemesterCount) return;
  settingsSemesterCount.textContent = `${semesters.length} semester`;

  const statsMap = getAllSemesterStatsMap();
  const activeSem = getActiveSemester();
  const activeStats = statsMap.get(activeSem.id) || { subjects: 0, schedules: 0, tasks: 0 };

  const menuSemBadge = document.getElementById('settingsMenuSemesterBadge');
  const menuSemDesc = document.getElementById('settingsMenuSemesterDesc');
  if (menuSemBadge) menuSemBadge.textContent = `${semesters.length} semester`;
  if (menuSemDesc) menuSemDesc.textContent = `${activeSem.name} · ${activeSem.term} ${activeSem.academicYear}`;

  const summaryCopy = document.createElement('div');
  summaryCopy.className = 'semester-active-copy';
  const summaryEyebrow = document.createElement('p');
  summaryEyebrow.className = 'eyebrow';
  summaryEyebrow.textContent = activeSem.status === 'archived' ? 'Semester terpilih (Arsip)' : 'Semester aktif saat ini';
  const summaryTitle = document.createElement('p');
  summaryTitle.className = 'semester-active-title';
  summaryTitle.textContent = `${activeSem.name} · ${activeSem.term} ${activeSem.academicYear}`;
  const summaryMeta = document.createElement('p');
  summaryMeta.className = 'semester-active-meta';
  summaryMeta.textContent = `${activeStats.subjects} mata kuliah · ${activeStats.schedules} jadwal · ${activeStats.tasks} tugas`;
  summaryCopy.append(summaryEyebrow, summaryTitle, summaryMeta);

  const editYearBtn = document.createElement('button');
  editYearBtn.type = 'button';
  editYearBtn.className = 'secondary-button compact-button';
  editYearBtn.dataset.semesterAction = 'edit';
  editYearBtn.dataset.semesterId = activeSem.id;
  editYearBtn.textContent = 'Atur Tahun Akademik';

  activeSemesterSummary.replaceChildren(summaryCopy, editYearBtn);

  const viewSemId = getEffectiveViewingSemesterId();
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < semesters.length; i += 1) {
    const sem = semesters[i];
    const isActive = sem.id === activeSemesterId;
    const isArchived = sem.status === 'archived';
    const isViewing = sem.id === viewSemId;
    const stats = statsMap.get(sem.id) || { subjects: 0, schedules: 0, tasks: 0 };

    const row = document.createElement('div');
    row.className = `semester-manage-item${isActive ? ' is-active' : ''}${isArchived ? ' is-archived' : ''}${isViewing ? ' is-viewing' : ''}`;
    row.dataset.semesterId = sem.id;

    const copy = document.createElement('div');
    copy.className = 'semester-manage-copy';

    const top = document.createElement('div');
    top.className = 'semester-manage-top';

    const statusPill = document.createElement('span');
    const statusClass = isActive && !isArchived ? 'active' : isArchived ? 'archived' : 'inactive';
    statusPill.className = `semester-status-pill semester-status-pill--${statusClass}`;
    statusPill.textContent = isActive && !isArchived ? 'Aktif' : isArchived ? 'Arsip' : 'Siap dipakai';

    const yearPill = document.createElement('span');
    yearPill.className = 'semester-year-pill';
    yearPill.textContent = `${sem.term} · ${sem.academicYear}`;

    top.append(statusPill, yearPill);

    const nameEl = document.createElement('p');
    nameEl.className = 'subject-manage-name';
    nameEl.textContent = sem.name;

    const statsEl = document.createElement('p');
    statsEl.className = 'semester-manage-stats';
    statsEl.textContent = `${stats.subjects} MK · ${stats.schedules} jadwal · ${stats.tasks} tugas`;

    copy.append(top, nameEl, statsEl);

    const actions = document.createElement('div');
    actions.className = 'semester-manage-actions';

    const viewBtn = document.createElement('button');
    viewBtn.type = 'button';
    viewBtn.className = `semester-inline-btn${isViewing ? ' is-primary' : ''}`;
    viewBtn.dataset.semesterAction = 'view';
    viewBtn.dataset.semesterId = sem.id;
    viewBtn.textContent = isViewing ? 'Ditampilkan' : 'Lihat Data';
    actions.appendChild(viewBtn);

    if (!isActive || isArchived) {
      const activateBtn = document.createElement('button');
      activateBtn.type = 'button';
      activateBtn.className = 'semester-inline-btn is-primary';
      activateBtn.dataset.semesterAction = 'activate';
      activateBtn.dataset.semesterId = sem.id;
      activateBtn.textContent = 'Aktifkan';
      actions.appendChild(activateBtn);
    }

    if (!isArchived) {
      const archiveBtn = document.createElement('button');
      archiveBtn.type = 'button';
      archiveBtn.className = 'semester-inline-btn';
      archiveBtn.dataset.semesterAction = 'archive';
      archiveBtn.dataset.semesterId = sem.id;
      archiveBtn.textContent = 'Arsipkan';
      actions.appendChild(archiveBtn);
    }

    const editBtn = makeButton('subject-action-btn', `Edit ${sem.name}`, 'pencil');
    editBtn.dataset.semesterAction = 'edit';
    editBtn.dataset.semesterId = sem.id;
    actions.appendChild(editBtn);

    row.append(copy, actions);
    fragment.appendChild(row);
  }
  settingsSemesterList.replaceChildren(fragment);
}

function renderSemesterScopeBar() {
  if (!settingsSemesterScopeBar || !semesterScopeChips || !semesterScopeCaption) return;
  const viewSemId = getEffectiveViewingSemesterId();
  const viewSem = getSemesterById(viewSemId) || getActiveSemester();
  const isArchiveView = viewSem.status === 'archived' || viewSem.id !== activeSemesterId;
  const stats = getSemesterStats(viewSem.id);

  settingsSemesterScopeBar.classList.toggle('is-viewing-archive', isArchiveView);
  resetSemesterScopeBtn.hidden = viewSem.id === activeSemesterId;
  semesterScopeCaption.textContent = viewSem.status === 'archived'
    ? `Arsip ${viewSem.name} (${viewSem.academicYear}) · ${stats.tasks} tugas tetap tersimpan`
    : `Menampilkan ${viewSem.name} (${viewSem.academicYear}) · ${stats.subjects} MK & ${stats.schedules} jadwal`;

  const frag = document.createDocumentFragment();
  for (let i = 0; i < semesters.length; i += 1) {
    const sem = semesters[i];
    const isSelected = sem.id === viewSemId;
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = `filter-chip${isSelected ? ' is-active' : ''}`;
    chip.setAttribute('role', 'tab');
    chip.setAttribute('aria-selected', String(isSelected));
    chip.dataset.scopeSemesterId = sem.id;
    const tag = sem.id === activeSemesterId && sem.status !== 'archived'
      ? ' · Aktif'
      : sem.status === 'archived'
        ? ' · Arsip'
        : '';
    chip.textContent = `${sem.name} (${sem.academicYear})${tag}`;
    frag.appendChild(chip);
  }
  semesterScopeChips.replaceChildren(frag);
}

function setViewingSemester(semesterId, openAcademicView = false) {
  if (!getSemesterById(semesterId)) return;
  viewingSemesterId = semesterId;
  renderSettingsSemesters();
  renderSemesterScopeBar();
  renderSettingsSubjects();
  renderSettingsSchedules();
  if (openAcademicView) {
    openSettingsSubpage('subjects');
  }
}

function activateSemester(semesterId) {
  const target = getSemesterById(semesterId);
  if (!target) return;

  for (let i = 0; i < semesters.length; i += 1) {
    if (semesters[i].id === semesterId) {
      semesters[i].status = 'active';
    } else if (semesters[i].status === 'active') {
      semesters[i].status = 'inactive';
    }
  }

  activeSemesterId = target.id;
  viewingSemesterId = target.id;
  selectedSubject = '';
  cachedTaskIndex = null;
  cachedTaskIndexSemester = '';
  rebuildSubjectMap();
  subjectsVersion += 1;
  saveSemesters();
  updateSubjectFilterUI();
  invalidatePages();
  renderSettingsSemesters();
  renderSemesterScopeBar();
  renderSettingsSubjects();
  renderSettingsSchedules();
  dirtyPages.delete('settings');
  rescheduleClassReminders();
  showToast(`Semester aktif: ${target.name} (${target.academicYear}).`, 'success');
}

function archiveSemester(semesterId) {
  const target = getSemesterById(semesterId);
  if (!target || target.status === 'archived') return;

  target.status = 'archived';

  if (activeSemesterId === semesterId) {
    const replacement = semesters.find((s) => s.id !== semesterId && s.status !== 'archived');
    if (replacement) {
      replacement.status = 'active';
      activeSemesterId = replacement.id;
      viewingSemesterId = replacement.id;
    }
  }

  selectedSubject = '';
  cachedTaskIndex = null;
  cachedTaskIndexSemester = '';
  rebuildSubjectMap();
  subjectsVersion += 1;
  saveSemesters();
  updateSubjectFilterUI();
  invalidatePages();
  renderSettingsSemesters();
  renderSemesterScopeBar();
  renderSettingsSubjects();
  renderSettingsSchedules();
  dirtyPages.delete('settings');
  rescheduleClassReminders();
  showToast(`${target.name} diarsipkan. Arsip tugas & jadwal tetap tersimpan.`, 'info');
}

function openSemesterForm(semester = null) {
  semesterForm.reset();
  semesterNameInput.classList.remove('is-invalid');
  semesterYearInput.classList.remove('is-invalid');
  semesterNameError.hidden = true;
  semesterYearError.hidden = true;

  const isEdit = Boolean(semester);
  editingSemesterId = isEdit ? semester.id : null;

  document.getElementById('semesterDialogEyebrow').textContent = isEdit ? 'Ubah semester' : 'Semester baru';
  document.getElementById('semesterDialogTitle').textContent = isEdit ? 'Edit Semester Akademik' : 'Buat Semester Baru';
  document.getElementById('saveSemesterBtn').querySelector('span').textContent = isEdit ? 'Simpan perubahan' : 'Buat semester';

  if (isEdit) {
    semesterNameInput.value = semester.name || '';
    semesterYearInput.value = semester.academicYear || '';
    const termRadio = semesterForm.querySelector(`input[name="semesterTerm"][value="${semester.term || 'Ganjil'}"]`);
    if (termRadio) termRadio.checked = true;
    semesterSetActiveToggle.checked = semester.id === activeSemesterId && semester.status !== 'archived';
    semesterArchivePrevRow.hidden = true;
  } else {
    const activeSem = getActiveSemester();
    const numMatch = String(activeSem?.name || '').match(/(\d+)/);
    const nextNum = numMatch ? Number(numMatch[1]) + 1 : semesters.length + 1;
    semesterNameInput.value = `Semester ${nextNum}`;
    semesterYearInput.value = activeSem?.academicYear || '2026/2027';
    const nextTerm = activeSem?.term === 'Ganjil' ? 'Genap' : 'Ganjil';
    const termRadio = semesterForm.querySelector(`input[name="semesterTerm"][value="${nextTerm}"]`);
    if (termRadio) termRadio.checked = true;
    semesterSetActiveToggle.checked = true;
    semesterArchivePrevToggle.checked = true;
    semesterArchivePrevRow.hidden = false;
  }

  openDialog(semesterFormDialog, null, () => {
    if (!isMobileViewport()) {
      semesterNameInput.focus({ preventScroll: true });
      semesterNameInput.select();
    }
  });
}

function resetSemesterForm() {
  semesterForm.reset();
  editingSemesterId = null;
  semesterNameInput.classList.remove('is-invalid');
  semesterYearInput.classList.remove('is-invalid');
  semesterNameError.hidden = true;
  semesterYearError.hidden = true;
}

function handleSemesterFormSubmit(event) {
  event.preventDefault();
  const name = semesterNameInput.value.trim();
  const academicYear = semesterYearInput.value.trim();
  const term = semesterForm.querySelector('input[name="semesterTerm"]:checked')?.value || 'Ganjil';

  if (!name) {
    semesterNameError.hidden = false;
    semesterNameInput.classList.remove('is-invalid');
    void semesterNameInput.offsetWidth;
    semesterNameInput.classList.add('is-invalid');
    semesterNameInput.focus();
    return;
  }
  if (!academicYear) {
    semesterYearError.hidden = false;
    semesterYearInput.classList.remove('is-invalid');
    void semesterYearInput.offsetWidth;
    semesterYearInput.classList.add('is-invalid');
    semesterYearInput.focus();
    return;
  }

  const makeActive = semesterSetActiveToggle.checked;

  if (editingSemesterId) {
    const target = getSemesterById(editingSemesterId);
    if (!target) {
      closeDialog(semesterFormDialog);
      return;
    }
    target.name = name;
    target.academicYear = academicYear;
    target.term = term;
    if (makeActive) {
      for (let i = 0; i < semesters.length; i += 1) {
        if (semesters[i].id === target.id) semesters[i].status = 'active';
        else if (semesters[i].status === 'active') semesters[i].status = 'inactive';
      }
      activeSemesterId = target.id;
      viewingSemesterId = target.id;
    }
    saveSemesters();
    cachedTaskIndex = null;
    cachedTaskIndexSemester = '';
    rebuildSubjectMap();
    subjectsVersion += 1;
    invalidatePages();
    closeDialog(semesterFormDialog, null, () => {
      renderSettingsSemesters();
      renderSemesterScopeBar();
      renderSettingsSubjects();
      renderSettingsSchedules();
      rescheduleClassReminders();
      showToast('Informasi semester diperbarui.', 'success');
    });
    return;
  }

  const shouldArchivePrev = makeActive && semesterArchivePrevToggle.checked;
  if (makeActive) {
    for (let i = 0; i < semesters.length; i += 1) {
      if (semesters[i].id === activeSemesterId) {
        semesters[i].status = shouldArchivePrev ? 'archived' : 'inactive';
      } else if (semesters[i].status === 'active') {
        semesters[i].status = 'inactive';
      }
    }
  }

  const newSemester = {
    id: `sem-${Date.now()}`,
    name,
    term,
    academicYear,
    status: makeActive ? 'active' : 'inactive',
    createdAt: new Date().toISOString()
  };
  semesters.unshift(newSemester);

  if (makeActive) {
    activeSemesterId = newSemester.id;
    viewingSemesterId = newSemester.id;
    selectedSubject = '';
  }

  saveSemesters();
  cachedTaskIndex = null;
  cachedTaskIndexSemester = '';
  rebuildSubjectMap();
  subjectsVersion += 1;
  updateSubjectFilterUI();
  invalidatePages();
  closeDialog(semesterFormDialog, null, () => {
    renderSettingsSemesters();
    renderSemesterScopeBar();
    renderSettingsSubjects();
    renderSettingsSchedules();
    rescheduleClassReminders();
    showToast(
      shouldArchivePrev
        ? `${name} aktif. Semester sebelumnya diarsipkan dengan aman.`
        : `${name} berhasil dibuat.`,
      'success'
    );
  });
}

function bindSemesterEvents() {
  document.getElementById('addSemesterBtn')?.addEventListener('click', () => openSemesterForm());
  document.getElementById('closeSemesterForm')?.addEventListener('click', () => closeDialog(semesterFormDialog));
  document.getElementById('cancelSemesterForm')?.addEventListener('click', () => closeDialog(semesterFormDialog));
  semesterForm?.addEventListener('submit', handleSemesterFormSubmit);
  registerDialogDismiss(semesterFormDialog, resetSemesterForm);

  semesterNameInput?.addEventListener('input', () => {
    if (semesterNameInput.value.trim()) {
      semesterNameInput.classList.remove('is-invalid');
      semesterNameError.hidden = true;
    }
  });
  semesterYearInput?.addEventListener('input', () => {
    if (semesterYearInput.value.trim()) {
      semesterYearInput.classList.remove('is-invalid');
      semesterYearError.hidden = true;
    }
  });
  semesterSetActiveToggle?.addEventListener('change', () => {
    if (!editingSemesterId) {
      semesterArchivePrevRow.hidden = !semesterSetActiveToggle.checked;
    }
  });

  semesterScopeChips?.addEventListener('click', (event) => {
    const chip = event.target.closest('[data-scope-semester-id]');
    if (!chip) return;
    setViewingSemester(chip.dataset.scopeSemesterId, false);
  });

  resetSemesterScopeBtn?.addEventListener('click', () => {
    setViewingSemester(activeSemesterId, false);
  });

  const handleSemesterActionClick = (event) => {
    const actionBtn = event.target.closest('[data-semester-action]');
    if (!actionBtn) return;
    const semId = actionBtn.dataset.semesterId;
    const action = actionBtn.dataset.semesterAction;
    if (!semId) return;
    if (action === 'view') setViewingSemester(semId, true);
    else if (action === 'activate') activateSemester(semId);
    else if (action === 'archive') archiveSemester(semId);
    else if (action === 'edit') {
      const target = getSemesterById(semId);
      if (target) openSemesterForm(target);
    }
  };
  activeSemesterSummary?.addEventListener('click', handleSemesterActionClick);
  settingsSemesterList?.addEventListener('click', handleSemesterActionClick);

  bindSettingsSubpageNavigation();
}

const SETTINGS_SUBPAGE_META = {
  semesters: {
    crumb: 'Semester Akademik',
    title: 'Manajemen Semester Akademik',
    desc: 'Atur semester aktif, tahun akademik, buat semester baru, dan arsipkan periode sebelumnya dengan aman.',
    showScopeBar: false
  },
  subjects: {
    crumb: 'Mata Kuliah',
    title: 'Manajemen Mata Kuliah',
    desc: 'Kelola daftar mata kuliah, kode, dosen pengampu, dan warna identitas untuk tugas serta jadwal.',
    showScopeBar: true
  },
  schedules: {
    crumb: 'Jadwal Perkuliahan',
    title: 'Manajemen Jadwal Perkuliahan',
    desc: 'Kelola jadwal kuliah mingguan atau sekali jalan, duplikasi slot, deteksi bentrok, dan jadwal sementara.',
    showScopeBar: true
  },
  backup: {
    crumb: 'Cadangan & Data',
    title: 'Cadangan & Pulihkan Data',
    desc: 'Simpan cadangan seluruh data Anda atau pulihkan dengan aman saat berpindah perangkat.',
    showScopeBar: false
  }
};

let activeSettingsSubpage = null;

function openSettingsSubpage(subpageId, { syncHash = true } = {}) {
  const meta = SETTINGS_SUBPAGE_META[subpageId];
  const overview = document.getElementById('settingsOverview');
  const shell = document.getElementById('settingsSubpageShell');
  if (!meta || !overview || !shell) return;

  activeSettingsSubpage = subpageId;
  overview.hidden = true;
  shell.hidden = false;

  const crumbEl = document.getElementById('settingsSubpageCrumb');
  const titleEl = document.getElementById('settingsSubpageTitle');
  const descEl = document.getElementById('settingsSubpageDesc');
  if (crumbEl) crumbEl.textContent = meta.crumb;
  if (titleEl) titleEl.textContent = meta.title;
  if (descEl) descEl.textContent = meta.desc;

  if (settingsSemesterScopeBar) {
    settingsSemesterScopeBar.hidden = !meta.showScopeBar;
  }

  shell.querySelectorAll('[data-settings-panel]').forEach((panel) => {
    panel.hidden = panel.dataset.settingsPanel !== subpageId;
  });

  if (subpageId === 'backup' && typeof renderBackupSummaryUI === 'function') {
    renderBackupSummaryUI();
  }

  shell.classList.remove('settings-subpage-enter');
  void shell.offsetWidth;
  shell.classList.add('settings-subpage-enter');

  if (syncHash && currentRoute === 'settings') {
    currentSubpage = subpageId;
    const targetHash = `#/settings/${subpageId}`;
    if (location.hash !== targetHash) {
      history.replaceState(null, '', targetHash);
    }
    if (typeof syncNavigationState === 'function') {
      syncNavigationState('settings', subpageId);
    }
  }

  if (window.scrollY > 0) window.scrollTo(0, 0);
}

function closeSettingsSubpage({ animate = true, syncHash = true } = {}) {
  const overview = document.getElementById('settingsOverview');
  const shell = document.getElementById('settingsSubpageShell');
  if (!overview || !shell) return;

  activeSettingsSubpage = null;
  shell.hidden = true;
  overview.hidden = false;

  if (animate) {
    overview.classList.remove('settings-subpage-enter');
    void overview.offsetWidth;
    overview.classList.add('settings-subpage-enter');
  }

  if (syncHash && currentRoute === 'settings') {
    currentSubpage = null;
    if (location.hash !== '#/settings') {
      history.replaceState(null, '', '#/settings');
    }
    if (typeof syncNavigationState === 'function') {
      syncNavigationState('settings', null);
    }
  }

  if (window.scrollY > 0) window.scrollTo(0, 0);
}

function bindSettingsSubpageNavigation() {
  const overview = document.getElementById('settingsOverview');
  const backBtn = document.getElementById('settingsBackBtn');
  const settingsNavTab = document.querySelector('.nav-item[data-route="settings"]');

  overview?.addEventListener('click', (event) => {
    const item = event.target.closest('[data-settings-subpage]');
    if (!item) return;
    openSettingsSubpage(item.dataset.settingsSubpage);
  });

  backBtn?.addEventListener('click', () => {
    closeSettingsSubpage();
  });

  settingsNavTab?.addEventListener('click', () => {
    if (currentRoute === 'settings' && activeSettingsSubpage) {
      closeSettingsSubpage();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (
      event.key === 'Escape' &&
      currentRoute === 'settings' &&
      activeSettingsSubpage &&
      !hasOpenDialog() &&
      !activePopover
    ) {
      closeSettingsSubpage();
    }
  });
}
