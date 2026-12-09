window.APP_VIEWS = window.APP_VIEWS || {};
window.APP_VIEWS.taskModals = `
<!-- Task Create / Edit Sheet & Modal -->
  <dialog class="ui-sheet-dialog task-dialog" id="taskDialog" aria-labelledby="dialogTitle">
    <form class="task-form ui-sheet-surface" id="taskForm" novalidate>
      <div class="sheet-handle" aria-hidden="true"></div>
      <div class="dialog-heading">
        <div><p class="eyebrow" id="dialogEyebrow">Rencana baru</p><h2 id="dialogTitle">Tugas baru</h2></div>
        <button class="icon-button close-dialog" type="button" aria-label="Tutup form" data-close-dialog><i data-lucide="x"></i></button>
      </div>

      <label class="field-label" for="taskInput">Nama tugas</label>
      <input class="form-control title-control" type="text" id="taskInput" placeholder="Apa yang perlu diselesaikan?" maxlength="160">
      <p class="field-error" id="taskInputError" role="alert" hidden><i data-lucide="alert-circle"></i><span>Nama tugas tidak boleh kosong.</span></p>

      <label class="field-label" for="descriptionInput">Catatan <span class="optional-label">opsional</span></label>
      <textarea class="form-control description-control" id="descriptionInput" rows="3" placeholder="Detail singkat"></textarea>

      <label class="field-label" for="subjectPickerTrigger">Mata kuliah</label>
      <input type="hidden" id="subjectIdInput">
      <input type="hidden" id="subjectInput">
      <button class="form-control select-trigger subject-picker-trigger" id="subjectPickerTrigger" type="button" aria-label="Pilih Mata Kuliah" aria-haspopup="dialog" aria-controls="subjectPickerDialog" aria-expanded="false">
        <span class="subject-picker-value" id="subjectPickerValue">Pilih Mata Kuliah</span>
        <i class="select-trigger-icon" data-lucide="chevron-down"></i>
      </button>
      <p class="field-error" id="subjectPickerError" role="alert" hidden><i data-lucide="alert-circle"></i><span>Pilih mata kuliah untuk melanjutkan.</span></p>

      <fieldset class="priority-field">
        <legend class="field-label">Prioritas</legend>
        <div class="priority-options">
          <label class="priority-option priority-low"><input type="radio" name="priority" value="low"><span class="priority-dot"></span><span>Rendah</span></label>
          <label class="priority-option priority-medium"><input type="radio" name="priority" value="medium" checked><span class="priority-dot"></span><span>Sedang</span></label>
          <label class="priority-option priority-high"><input type="radio" name="priority" value="high"><span class="priority-dot"></span><span>Tinggi</span></label>
          <label class="priority-option priority-urgent"><input type="radio" name="priority" value="urgent"><span class="priority-dot"></span><span>Mendesak</span></label>
        </div>
      </fieldset>

      <div class="deadline-fields">
        <div>
          <label class="field-label" for="deadlinePickerTrigger">Deadline</label>
          <input type="hidden" id="deadlineInput">
          <div class="picker-field">
            <button class="form-control picker-trigger" id="deadlinePickerTrigger" type="button" aria-label="Pilih tanggal deadline" aria-haspopup="dialog" aria-controls="datePickerDialog" aria-expanded="false">
              <i class="picker-leading-icon" data-lucide="calendar"></i>
              <span class="picker-trigger-value" id="deadlinePickerValue">Pilih tanggal</span>
            </button>
            <button class="picker-clear-btn" id="clearDeadlineBtn" type="button" aria-label="Hapus tanggal deadline" hidden><i data-lucide="x"></i></button>
          </div>
        </div>
        <div>
          <label class="field-label" for="deadlineTimeTrigger">Jam</label>
          <input type="hidden" id="deadlineTimeInput">
          <div class="picker-field">
            <button class="form-control picker-trigger" id="deadlineTimeTrigger" type="button" aria-label="Pilih jam deadline" aria-haspopup="dialog" aria-controls="timePickerDialog" aria-expanded="false">
              <i class="picker-leading-icon" data-lucide="clock"></i>
              <span class="picker-trigger-value" id="deadlineTimeValue">Pilih jam</span>
            </button>
            <button class="picker-clear-btn" id="clearDeadlineTimeBtn" type="button" aria-label="Hapus jam deadline" hidden><i data-lucide="x"></i></button>
          </div>
        </div>
      </div>

      <div class="status-switch-row" id="taskStatusRow" hidden>
        <div class="status-switch-copy">
          <span class="field-label status-switch-title">Status tugas</span>
          <span class="muted-copy" id="taskStatusHint">Tugas masih aktif dikerjakan</span>
        </div>
        <label class="ios-switch">
          <input type="checkbox" id="taskCompletedToggle" aria-label="Tandai tugas selesai">
          <span class="ios-switch-track" aria-hidden="true"><span class="ios-switch-thumb"></span></span>
        </label>
      </div>

      <div class="form-actions">
        <button class="secondary-button" type="button" data-close-dialog>Batal</button>
        <button class="primary-button save-button" type="submit"><i data-lucide="check"></i><span>Simpan tugas</span></button>
      </div>
    </form>
  </dialog>

  <!-- Subject Picker Sheet (Task Form) -->
  <dialog class="ui-sheet-dialog choice-sheet-dialog" id="subjectPickerDialog" aria-labelledby="subjectPickerTitle">
    <section class="choice-sheet ui-sheet-surface">
      <div class="sheet-handle" aria-hidden="true"></div>
      <div class="picker-heading">
        <h2 id="subjectPickerTitle">Pilih Mata Kuliah</h2>
        <button class="icon-button close-dialog" id="closeSubjectPicker" type="button" aria-label="Tutup pilihan mata kuliah"><i data-lucide="x"></i></button>
      </div>
      <label class="sr-only" for="subjectSearch">Cari mata kuliah</label>
      <div class="picker-search-wrap">
        <i data-lucide="search"></i>
        <input class="form-control picker-search" id="subjectSearch" type="search" placeholder="Cari mata kuliah..." autocomplete="off">
        <button class="field-clear" id="clearSubjectSearch" type="button" aria-label="Hapus pencarian mata kuliah" hidden><i data-lucide="x"></i></button>
      </div>
      <div class="picker-options" id="subjectPickerOptions" role="listbox" aria-labelledby="subjectPickerTitle"></div>
      <p class="picker-empty" id="subjectPickerEmpty" hidden>Mata kuliah tidak ditemukan.</p>
    </section>
  </dialog>

  <!-- Subject Filter Bottom Sheet (Mobile) -->
  <dialog class="ui-sheet-dialog choice-sheet-dialog" id="subjectFilterDialog" aria-labelledby="subjectFilterSheetTitle">
    <section class="choice-sheet ui-sheet-surface">
      <div class="sheet-handle" aria-hidden="true"></div>
      <div class="picker-heading">
        <h2 id="subjectFilterSheetTitle">Filter Mata Kuliah</h2>
        <button class="icon-button close-dialog" id="closeSubjectFilterSheet" type="button" aria-label="Tutup filter mata kuliah"><i data-lucide="x"></i></button>
      </div>
      <div class="picker-options" id="subjectFilterSheetOptions" role="listbox" aria-labelledby="subjectFilterSheetTitle"></div>
    </section>
  </dialog>

  <!-- Custom iOS Confirmation / Alert Dialog (Task Delete) -->
  <dialog class="confirm-dialog" id="deleteDialog" aria-labelledby="deleteDialogTitle">
    <div class="confirm-content">
      <span class="confirm-icon"><i data-lucide="trash-2"></i></span>
      <h2 id="deleteDialogTitle">Hapus tugas ini?</h2>
      <p id="deleteTaskName" class="muted-copy"></p>
      <div class="confirm-actions">
        <button class="secondary-button" type="button" id="cancelDelete">Batal</button>
        <button class="danger-button" type="button" id="confirmDelete">Hapus</button>
      </div>
    </div>
  </dialog>

  <!-- More Navigation Menu Bottom Sheet (Lainnya) -->
  <dialog class="ui-sheet-dialog choice-sheet-dialog more-menu-dialog" id="moreMenuDialog" aria-labelledby="moreMenuTitle">
    <section class="choice-sheet more-menu-sheet ui-sheet-surface">
      <div class="sheet-handle" aria-hidden="true"></div>
      <div class="picker-heading">
        <div>
          <p class="eyebrow">Navigasi lainnya</p>
          <h2 id="moreMenuTitle">Menu Lainnya</h2>
        </div>
        <button class="icon-button close-dialog" id="closeMoreMenu" type="button" aria-label="Tutup menu lainnya"><i data-lucide="x"></i></button>
      </div>
      <div class="more-menu-list" id="moreMenuList" role="menu" aria-labelledby="moreMenuTitle">
        <button class="more-menu-item more-menu-item--violet" type="button" role="menuitem" data-nav-target="#/settings/subjects" data-more-key="subjects">
          <span class="more-menu-icon" aria-hidden="true"><i data-lucide="book-open"></i></span>
          <span class="more-menu-copy">
            <span class="more-menu-title">Mata Kuliah</span>
            <span class="more-menu-desc">Kelola mata kuliah, kode, dosen & warna</span>
          </span>
          <span class="more-menu-right">
            <span class="more-menu-active-dot" aria-hidden="true"></span>
            <i class="more-menu-chevron" data-lucide="chevron-right" aria-hidden="true"></i>
          </span>
        </button>

        <button class="more-menu-item more-menu-item--emerald" type="button" role="menuitem" data-nav-target="#/progress" data-more-key="progress">
          <span class="more-menu-icon" aria-hidden="true"><i data-lucide="chart-no-axes-column-increasing"></i></span>
          <span class="more-menu-copy">
            <span class="more-menu-title">Statistik</span>
            <span class="more-menu-desc">Ringkasan progres & distribusi per mata kuliah</span>
          </span>
          <span class="more-menu-right">
            <span class="more-menu-active-dot" aria-hidden="true"></span>
            <i class="more-menu-chevron" data-lucide="chevron-right" aria-hidden="true"></i>
          </span>
        </button>

        <button class="more-menu-item more-menu-item--amber" type="button" role="menuitem" data-nav-target="#/archive" data-more-key="archive">
          <span class="more-menu-icon" aria-hidden="true"><i data-lucide="archive"></i></span>
          <span class="more-menu-copy">
            <span class="more-menu-title">Arsip Tugas</span>
            <span class="more-menu-desc">Lihat riwayat tugas yang sudah selesai</span>
          </span>
          <span class="more-menu-right">
            <span class="more-menu-active-dot" aria-hidden="true"></span>
            <i class="more-menu-chevron" data-lucide="chevron-right" aria-hidden="true"></i>
          </span>
        </button>

        <button class="more-menu-item more-menu-item--indigo" type="button" role="menuitem" data-nav-target="#/settings" data-more-key="settings">
          <span class="more-menu-icon" aria-hidden="true"><i data-lucide="settings-2"></i></span>
          <span class="more-menu-copy">
            <span class="more-menu-title">Pengaturan</span>
            <span class="more-menu-desc">Tema, pengingat jadwal, semester & cadangan data</span>
          </span>
          <span class="more-menu-right">
            <span class="more-menu-active-dot" aria-hidden="true"></span>
            <i class="more-menu-chevron" data-lucide="chevron-right" aria-hidden="true"></i>
          </span>
        </button>
      </div>
    </section>
  </dialog>
`;
