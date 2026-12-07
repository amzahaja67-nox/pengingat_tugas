/* Backup & Restore Engine (Export/Import .json, Clipboard, Share, Replace & Merge) */
const BACKUP_SCHEMA_VERSION = 1;
const LAST_BACKUP_STORAGE_KEY = 'azkaLastBackupMeta';

let pendingBackupRestore = null;

function readLastBackupMeta() {
  try {
    const raw = localStorage.getItem(LAST_BACKUP_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.exportedAt !== 'string') return null;
    return parsed;
  } catch {
    return null;
  }
}

function saveLastBackupMeta(exportedAt, counts) {
  try {
    localStorage.setItem(LAST_BACKUP_STORAGE_KEY, JSON.stringify({
      exportedAt,
      counts
    }));
  } catch {
    // Ignore quota errors on metadata
  }
}

function formatBackupTimestamp(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  const datePart = pickerDateFormatter.format(date);
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return `${datePart}, ${hh}.${mm}`;
}

function formatBackupShortDate(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return shortDateFormatter.format(date);
}

function buildBackupPayload() {
  const exportedAt = new Date().toISOString();
  const currentTheme = document.body.dataset.theme === 'dark' ? 'dark' : 'light';
  return {
    app: 'Taskly',
    schemaVersion: BACKUP_SCHEMA_VERSION,
    exportedAt,
    data: {
      semesters: {
        activeSemesterId,
        items: semesters.map((sem) => ({ ...sem }))
      },
      subjects: subjects.map((sub) => ({ ...sub })),
      schedules: schedules.map((sch) => ({
        ...sch,
        temporaryChange: sch.temporaryChange ? { ...sch.temporaryChange } : null
      })),
      tasks: tasks.map((task) => ({ ...task })),
      theme: currentTheme,
      reminderPrefs: {
        enabled: Boolean(reminderPrefs.enabled),
        leadMinutes: VALID_REMINDER_LEADS.includes(Number(reminderPrefs.leadMinutes))
          ? Number(reminderPrefs.leadMinutes)
          : 15
      }
    }
  };
}

function getCurrentDataCounts() {
  return {
    semesters: semesters.length,
    subjects: subjects.length,
    schedules: schedules.length,
    tasks: tasks.length
  };
}

function formatBackupCountsText(counts) {
  return `${counts.semesters} semester · ${counts.subjects} mata kuliah · ${counts.schedules} jadwal · ${counts.tasks} tugas`;
}

function renderBackupSummaryUI() {
  const counts = getCurrentDataCounts();
  const lastMeta = readLastBackupMeta();

  const menuBadge = document.getElementById('settingsMenuBackupBadge');
  const menuDesc = document.getElementById('settingsMenuBackupDesc');
  const currentStatsEl = document.getElementById('backupCurrentStats');
  const lastSavedEl = document.getElementById('backupLastSavedText');
  const shareBtn = document.getElementById('backupShareBtn');

  if (menuBadge) {
    menuBadge.textContent = lastMeta ? formatBackupShortDate(lastMeta.exportedAt) : 'Belum backup';
  }
  if (menuDesc) {
    menuDesc.textContent = lastMeta
      ? `Backup terakhir ${formatBackupTimestamp(lastMeta.exportedAt)}`
      : 'Ekspor, salin, atau pulihkan data saat pindah perangkat';
  }
  if (currentStatsEl) {
    currentStatsEl.textContent = formatBackupCountsText(counts);
  }
  if (lastSavedEl) {
    lastSavedEl.textContent = lastMeta
      ? `Terakhir dicadangkan: ${formatBackupTimestamp(lastMeta.exportedAt)}`
      : 'Belum pernah dicadangkan di perangkat ini.';
  }
  if (shareBtn) {
    shareBtn.hidden = typeof navigator.share !== 'function';
  }
}

function recordSuccessfulBackup(payload) {
  saveLastBackupMeta(payload.exportedAt, {
    semesters: payload.data.semesters.items.length,
    subjects: payload.data.subjects.length,
    schedules: payload.data.schedules.length,
    tasks: payload.data.tasks.length
  });
  renderBackupSummaryUI();
}

function downloadBackupFile() {
  const payload = buildBackupPayload();
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const fileName = `taskly-backup-${localDateString()}.json`;

  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);

  recordSuccessfulBackup(payload);
  showToast(`File ${fileName} berhasil diunduh.`, 'success');
}

async function copyBackupCode() {
  const payload = buildBackupPayload();
  const json = JSON.stringify(payload);
  let copied = false;

  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(json);
      copied = true;
    } catch {
      copied = false;
    }
  }

  if (!copied) {
    const tempArea = document.createElement('textarea');
    tempArea.value = json;
    tempArea.setAttribute('readonly', '');
    tempArea.style.position = 'fixed';
    tempArea.style.opacity = '0';
    tempArea.style.pointerEvents = 'none';
    document.body.appendChild(tempArea);
    tempArea.select();
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    }
    tempArea.remove();
  }

  if (copied) {
    recordSuccessfulBackup(payload);
    showToast('Kode backup disalin. Tempel di HP baru untuk memulihkan.', 'success');
  } else {
    showToast('Gagal menyalin otomatis. Gunakan tombol Unduh File.', 'warning');
  }
}

async function shareBackupData() {
  if (typeof navigator.share !== 'function') {
    downloadBackupFile();
    return;
  }

  const payload = buildBackupPayload();
  const json = JSON.stringify(payload, null, 2);
  const fileName = `taskly-backup-${localDateString()}.json`;

  try {
    const file = new File([json], fileName, { type: 'application/json' });
    if (typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
      await navigator.share({
        title: 'Backup Data Taskly',
        text: `Cadangan data Taskly (${formatBackupCountsText(getCurrentDataCounts())})`,
        files: [file]
      });
    } else {
      await navigator.share({
        title: 'Backup Data Taskly',
        text: JSON.stringify(payload)
      });
    }
    recordSuccessfulBackup(payload);
    showToast('Backup berhasil dibagikan.', 'success');
  } catch (error) {
    if (error && error.name === 'AbortError') return;
    showToast('Gagal membagikan backup. Gunakan Unduh File atau Salin Kode.', 'warning');
  }
}

function normalizeImportedSemester(raw, index = 0) {
  if (!raw || typeof raw !== 'object') return null;
  const name = String(raw.name || '').trim();
  if (!name) return null;
  const validTerms = ['Ganjil', 'Genap', 'Pendek'];
  const term = validTerms.includes(raw.term) ? raw.term : 'Ganjil';
  const academicYear = String(raw.academicYear || '2026/2027').trim() || '2026/2027';
  const status = raw.status === 'archived' ? 'archived' : raw.status === 'inactive' ? 'inactive' : 'active';
  return {
    id: String(raw.id || `sem-imp-${index + 1}`),
    name,
    term,
    academicYear,
    status,
    createdAt: raw.createdAt || new Date().toISOString()
  };
}

function parseAndValidateBackup(rawText) {
  const trimmed = String(rawText || '').trim();
  if (!trimmed) {
    return { ok: false, error: 'File atau kode backup masih kosong.' };
  }

  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return { ok: false, error: 'Format JSON tidak valid. Pastikan file atau kode backup utuh.' };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { ok: false, error: 'Struktur backup tidak dikenali.' };
  }

  const data = parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
  const hasKnownKey =
    'semesters' in data ||
    'subjects' in data ||
    'schedules' in data ||
    'tasks' in data;

  if (parsed.app && parsed.app !== 'Taskly' && parsed.app !== 'Pengingat Tugas') {
    return { ok: false, error: 'File ini bukan cadangan resmi dari aplikasi Taskly.' };
  }
  if (!hasKnownKey) {
    return { ok: false, error: 'Data semester, mata kuliah, jadwal, atau tugas tidak ditemukan di file ini.' };
  }

  const rawSemItems = Array.isArray(data.semesters)
    ? data.semesters
    : Array.isArray(data.semesters?.items)
      ? data.semesters.items
      : [];
  const normSemesters = rawSemItems
    .map((item, idx) => normalizeImportedSemester(item, idx))
    .filter(Boolean);

  if (!normSemesters.length) {
    normSemesters.push({ ...defaultSemesterRecord });
  }

  const semIds = new Set(normSemesters.map((s) => s.id));
  const importedActiveSemId =
    data.semesters && typeof data.semesters.activeSemesterId === 'string' && semIds.has(data.semesters.activeSemesterId)
      ? data.semesters.activeSemesterId
      : (normSemesters.find((s) => s.status === 'active') || normSemesters[0]).id;

  const fallbackSemId = importedActiveSemId;

  const rawSubjects = Array.isArray(data.subjects) ? data.subjects : [];
  const normSubjects = rawSubjects
    .map((raw, idx) => {
      const rec = normalizeSubjectRecord(raw, idx);
      if (!rec) return null;
      if (!semIds.has(rec.semesterId)) rec.semesterId = fallbackSemId;
      return rec;
    })
    .filter(Boolean);

  const rawSchedules = Array.isArray(data.schedules) ? data.schedules : [];
  const normSchedules = rawSchedules
    .map((raw, idx) => {
      const rec = normalizeScheduleRecord(raw, idx);
      if (!rec) return null;
      if (!semIds.has(rec.semesterId)) rec.semesterId = fallbackSemId;
      return rec;
    })
    .filter(Boolean);

  const rawTasks = Array.isArray(data.tasks) ? data.tasks : [];
  const normTasks = rawTasks
    .map((raw) => {
      if (!raw || typeof raw !== 'object') return null;
      const res = normalizeTaskRecord(raw);
      if (!res || !res.record) return null;
      const rec = res.record;
      if (!semIds.has(rec.semesterId)) rec.semesterId = fallbackSemId;
      return rec;
    })
    .filter(Boolean);

  const importedTheme = data.theme === 'dark' ? 'dark' : data.theme === 'light' ? 'light' : null;
  const importedReminderPrefs =
    data.reminderPrefs && typeof data.reminderPrefs === 'object'
      ? {
          enabled: typeof data.reminderPrefs.enabled === 'boolean' ? data.reminderPrefs.enabled : true,
          leadMinutes: VALID_REMINDER_LEADS.includes(Number(data.reminderPrefs.leadMinutes))
            ? Number(data.reminderPrefs.leadMinutes)
            : 15
        }
      : null;

  return {
    ok: true,
    exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : null,
    payload: {
      activeSemesterId: importedActiveSemId,
      semesters: normSemesters,
      subjects: normSubjects,
      schedules: normSchedules,
      tasks: normTasks,
      theme: importedTheme,
      reminderPrefs: importedReminderPrefs
    },
    counts: {
      semesters: normSemesters.length,
      subjects: normSubjects.length,
      schedules: normSchedules.length,
      tasks: normTasks.length
    }
  };
}

function showBackupError(message) {
  const errEl = document.getElementById('backupErrorAlert');
  const errText = document.getElementById('backupErrorText');
  if (!errEl || !errText) return;
  errText.textContent = message;
  errEl.hidden = false;
}

function clearBackupError() {
  const errEl = document.getElementById('backupErrorAlert');
  if (errEl) errEl.hidden = true;
}

function hideBackupPreview() {
  pendingBackupRestore = null;
  const previewBox = document.getElementById('backupPreviewBox');
  if (previewBox) previewBox.hidden = true;
  const fileInput = document.getElementById('backupFileInput');
  if (fileInput) fileInput.value = '';
}

function previewBackupText(rawText, sourceLabel = 'File backup') {
  clearBackupError();
  const result = parseAndValidateBackup(rawText);
  if (!result.ok) {
    hideBackupPreview();
    showBackupError(result.error);
    return false;
  }

  pendingBackupRestore = result;
  const previewBox = document.getElementById('backupPreviewBox');
  const previewSource = document.getElementById('backupPreviewSource');
  const previewDate = document.getElementById('backupPreviewDate');
  const previewStats = document.getElementById('backupPreviewStats');

  if (previewSource) previewSource.textContent = sourceLabel;
  if (previewDate) {
    previewDate.textContent = result.exportedAt
      ? `Dibuat pada ${formatBackupTimestamp(result.exportedAt)}`
      : 'Tanggal pembuatan tidak tercatat';
  }
  if (previewStats) {
    previewStats.textContent = formatBackupCountsText(result.counts);
  }
  if (previewBox) {
    previewBox.hidden = false;
    previewBox.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
  }
  return true;
}

function applyBackupRestore(parsedResult, mode = 'replace') {
  if (!parsedResult || !parsedResult.ok) return null;
  const imp = parsedResult.payload;

  if (mode === 'replace') {
    semesters = imp.semesters.map((s) => ({ ...s }));
    activeSemesterId = imp.activeSemesterId;
    viewingSemesterId = activeSemesterId;
    subjects = imp.subjects.map((s) => ({ ...s }));
    rebuildSubjectMap();
    schedules = imp.schedules.map((s) => ({
      ...s,
      temporaryChange: s.temporaryChange ? { ...s.temporaryChange } : null
    }));
    tasks = imp.tasks.map((t) => ({ ...t }));

    saveSemesters();
    saveSubjects();
    saveSchedules();
    saveTasks();

    if (imp.reminderPrefs) {
      reminderPrefs = { ...imp.reminderPrefs };
      saveScheduleReminderPrefs();
    }
    sentScheduleReminders = {};
    try {
      localStorage.setItem('azkaSentScheduleReminders', JSON.stringify({}));
    } catch {
      // Ignore storage error
    }
    if (imp.theme) {
      setTheme(imp.theme, true);
    }

    selectedSubject = '';
    updateSubjectFilterUI();
    invalidatePages();
    syncActivePage();
    rescheduleClassReminders();

    return {
      mode: 'replace',
      added: { ...parsedResult.counts }
    };
  }

  // Merge mode: add records that do not yet exist without overwriting existing items
  const added = { semesters: 0, subjects: 0, schedules: 0, tasks: 0 };

  const existingSemIds = new Set(semesters.map((s) => s.id));
  for (let i = 0; i < imp.semesters.length; i += 1) {
    const sem = imp.semesters[i];
    if (!existingSemIds.has(sem.id)) {
      semesters.push({ ...sem, status: sem.status === 'active' ? 'inactive' : sem.status });
      existingSemIds.add(sem.id);
      added.semesters += 1;
    }
  }

  const subjectIdRemap = new Map();
  const existingSubjectIds = new Set(subjects.map((s) => s.id));
  const existingSubjectKey = new Map(
    subjects.map((s) => [`${s.semesterId || activeSemesterId}|${s.name.toLocaleLowerCase('id-ID')}`, s.id])
  );

  for (let i = 0; i < imp.subjects.length; i += 1) {
    const sub = imp.subjects[i];
    const key = `${sub.semesterId || activeSemesterId}|${sub.name.toLocaleLowerCase('id-ID')}`;
    if (existingSubjectIds.has(sub.id)) {
      subjectIdRemap.set(sub.id, sub.id);
      continue;
    }
    if (existingSubjectKey.has(key)) {
      subjectIdRemap.set(sub.id, existingSubjectKey.get(key));
      continue;
    }
    subjects.push({ ...sub });
    existingSubjectIds.add(sub.id);
    existingSubjectKey.set(key, sub.id);
    subjectIdRemap.set(sub.id, sub.id);
    added.subjects += 1;
  }
  rebuildSubjectMap();

  const existingScheduleIds = new Set(schedules.map((s) => s.id));
  const existingScheduleSigs = new Set(
    schedules.map((s) => `${s.semesterId}|${s.subjectId}|${s.dayOfWeek}|${s.startTime}|${s.endTime}|${s.specificDate || ''}`)
  );

  for (let i = 0; i < imp.schedules.length; i += 1) {
    const sch = imp.schedules[i];
    const mappedSubjectId = subjectIdRemap.get(sch.subjectId) || sch.subjectId;
    const sig = `${sch.semesterId}|${mappedSubjectId}|${sch.dayOfWeek}|${sch.startTime}|${sch.endTime}|${sch.specificDate || ''}`;
    if (existingScheduleIds.has(sch.id) || existingScheduleSigs.has(sig)) continue;
    schedules.push({
      ...sch,
      subjectId: mappedSubjectId,
      temporaryChange: sch.temporaryChange ? { ...sch.temporaryChange } : null
    });
    existingScheduleIds.add(sch.id);
    existingScheduleSigs.add(sig);
    added.schedules += 1;
  }

  const existingTaskIds = new Set(tasks.map((t) => t.id));
  for (let i = 0; i < imp.tasks.length; i += 1) {
    const task = imp.tasks[i];
    if (existingTaskIds.has(task.id)) continue;
    const mappedSubjectId = task.subjectId ? (subjectIdRemap.get(task.subjectId) || task.subjectId) : '';
    tasks.push({
      ...task,
      subjectId: mappedSubjectId
    });
    existingTaskIds.add(task.id);
    added.tasks += 1;
  }

  saveSemesters();
  saveSubjects();
  saveSchedules();
  saveTasks();

  updateSubjectFilterUI();
  invalidatePages();
  syncActivePage();
  rescheduleClassReminders();

  return { mode: 'merge', added };
}

function bindBackupEvents() {
  const downloadBtn = document.getElementById('backupDownloadBtn');
  const copyBtn = document.getElementById('backupCopyBtn');
  const shareBtn = document.getElementById('backupShareBtn');
  const fileInput = document.getElementById('backupFileInput');
  const pickFileBtn = document.getElementById('backupPickFileBtn');
  const pasteInput = document.getElementById('backupPasteInput');
  const pasteClipboardBtn = document.getElementById('backupPasteClipboardBtn');
  const previewPasteBtn = document.getElementById('backupPreviewPasteBtn');
  const cancelRestoreBtn = document.getElementById('backupCancelRestoreBtn');
  const applyRestoreBtn = document.getElementById('backupApplyRestoreBtn');

  downloadBtn?.addEventListener('click', downloadBackupFile);
  copyBtn?.addEventListener('click', copyBackupCode);
  shareBtn?.addEventListener('click', shareBackupData);

  pickFileBtn?.addEventListener('click', () => {
    clearBackupError();
    fileInput?.click();
  });

  fileInput?.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      previewBackupText(String(reader.result || ''), `File: ${file.name}`);
    };
    reader.onerror = () => {
      showBackupError('Gagal membaca file backup. Coba pilih ulang file .json.');
    };
    reader.readAsText(file, 'utf-8');
  });

  if (pasteClipboardBtn) {
    pasteClipboardBtn.hidden = !(navigator.clipboard && typeof navigator.clipboard.readText === 'function');
    pasteClipboardBtn.addEventListener('click', async () => {
      clearBackupError();
      try {
        const text = await navigator.clipboard.readText();
        if (!text.trim()) {
          showBackupError('Clipboard kosong. Salin kode backup terlebih dahulu.');
          return;
        }
        if (pasteInput) pasteInput.value = text;
        previewBackupText(text, 'Dari clipboard');
      } catch {
        showBackupError('Izin baca clipboard ditolak. Tempel kode secara manual ke kotak teks.');
      }
    });
  }

  previewPasteBtn?.addEventListener('click', () => {
    previewBackupText(pasteInput?.value || '', 'Dari kode backup');
  });

  pasteInput?.addEventListener('input', () => {
    clearBackupError();
  });

  cancelRestoreBtn?.addEventListener('click', () => {
    hideBackupPreview();
    clearBackupError();
  });

  applyRestoreBtn?.addEventListener('click', () => {
    if (!pendingBackupRestore) return;
    const modeInput = document.querySelector('input[name="backupRestoreMode"]:checked');
    const mode = modeInput?.value === 'merge' ? 'merge' : 'replace';
    const outcome = applyBackupRestore(pendingBackupRestore, mode);
    hideBackupPreview();
    if (pasteInput) pasteInput.value = '';
    clearBackupError();

    if (outcome?.mode === 'merge') {
      const totalAdded = outcome.added.semesters + outcome.added.subjects + outcome.added.schedules + outcome.added.tasks;
      showToast(
        totalAdded > 0
          ? `Data digabungkan (+${outcome.added.subjects} MK, +${outcome.added.schedules} jadwal, +${outcome.added.tasks} tugas).`
          : 'Semua data dari backup sudah ada di perangkat ini.',
        'success'
      );
    } else {
      showToast('Seluruh data berhasil dipulihkan dari backup.', 'success');
    }
  });

  renderBackupSummaryUI();
}
