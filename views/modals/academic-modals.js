window.APP_VIEWS = window.APP_VIEWS || {};
window.APP_VIEWS.academicModals = `
<!-- Add / Edit Subject Modal & Sheet -->
  <dialog class="ui-sheet-dialog subject-form-dialog" id="subjectFormDialog" aria-labelledby="subjectDialogTitle">
    <form class="task-form ui-sheet-surface" id="subjectForm" novalidate>
      <div class="sheet-handle" aria-hidden="true"></div>
      <div class="dialog-heading">
        <div><p class="eyebrow" id="subjectDialogEyebrow">Manajemen mata kuliah</p><h2 id="subjectDialogTitle">Tambah Mata Kuliah</h2></div>
        <button class="icon-button close-dialog" id="closeSubjectForm" type="button" aria-label="Tutup form mata kuliah"><i data-lucide="x"></i></button>
      </div>

      <div class="subject-preview-bar" id="subjectPreviewBar" aria-hidden="true">
        <span class="subject-preview-dot" id="subjectPreviewDot"></span>
        <span class="subject-preview-code" id="subjectPreviewCode">KODE</span>
        <span class="subject-preview-name" id="subjectPreviewName">Pratinjau mata kuliah</span>
      </div>

      <label class="field-label" for="subjectNameInput">Nama mata kuliah</label>
      <input class="form-control title-control" type="text" id="subjectNameInput" placeholder="Contoh: Pemrograman Web" maxlength="120" autocomplete="off">
      <p class="field-error" id="subjectNameError" role="alert" hidden><i data-lucide="alert-circle"></i><span>Nama mata kuliah tidak boleh kosong.</span></p>

      <div class="subject-meta-fields">
        <div>
          <label class="field-label" for="subjectCodeInput">Kode mata kuliah <span class="optional-label">opsional</span></label>
          <input class="form-control subject-code-control" type="text" id="subjectCodeInput" placeholder="Contoh: IF204" maxlength="20" autocomplete="off">
        </div>
        <div>
          <label class="field-label" for="subjectLecturerInput">Nama dosen <span class="optional-label">opsional</span></label>
          <input class="form-control" type="text" id="subjectLecturerInput" placeholder="Contoh: Dr. Budi Santoso, M.Kom." maxlength="120" autocomplete="off">
        </div>
      </div>

      <fieldset class="subject-color-field">
        <legend class="field-label">Warna identitas</legend>
        <input type="hidden" id="subjectColorInput" value="#2563eb">
        <div class="subject-color-swatches" id="subjectColorSwatches" role="radiogroup" aria-label="Pilih warna identitas mata kuliah"></div>
      </fieldset>

      <div class="form-actions">
        <button class="secondary-button" type="button" id="cancelSubjectForm">Batal</button>
        <button class="primary-button save-button" id="saveSubjectBtn" type="submit"><i data-lucide="check"></i><span>Simpan</span></button>
      </div>
    </form>
  </dialog>

  <!-- Delete Subject Confirmation & Task Handling Dialog -->
  <dialog class="confirm-dialog" id="deleteSubjectDialog" aria-labelledby="deleteSubjectDialogTitle">
    <div class="confirm-content confirm-content--wide">
      <span class="confirm-icon"><i data-lucide="trash-2"></i></span>
      <h2 id="deleteSubjectDialogTitle">Hapus mata kuliah?</h2>
      <p id="deleteSubjectName" class="confirm-subject-name"></p>
      <p id="deleteSubjectHint" class="muted-copy"></p>

      <div class="delete-handling-box" id="deleteSubjectHandling" hidden>
        <p class="delete-handling-label">Penanganan tugas terkait</p>
        <div class="delete-handling-options" role="radiogroup" aria-label="Pilih cara menangani tugas terkait">
          <label class="handling-option">
            <input type="radio" name="deleteSubjectMode" value="unassign" checked>
            <span class="handling-radio" aria-hidden="true"></span>
            <span class="handling-copy">
              <strong>Jadikan tanpa mata kuliah</strong>
              <small>Tugas tetap tersimpan dengan label Tanpa mata kuliah</small>
            </span>
          </label>
          <label class="handling-option" id="reassignModeOption">
            <input type="radio" name="deleteSubjectMode" value="reassign">
            <span class="handling-radio" aria-hidden="true"></span>
            <span class="handling-copy">
              <strong>Pindahkan ke mata kuliah lain</strong>
              <small>Alihkan semua tugas terkait ke mata kuliah terpilih</small>
            </span>
          </label>
        </div>
        <div class="reassign-list" id="reassignSubjectList" role="listbox" aria-label="Pilih mata kuliah tujuan" hidden></div>
      </div>

      <div class="confirm-actions">
        <button class="secondary-button" type="button" id="cancelDeleteSubject">Batal</button>
        <button class="danger-button" type="button" id="confirmDeleteSubject">Hapus</button>
      </div>
    </div>
  </dialog>

  <!-- Add / Edit / Duplicate Schedule Modal & Sheet -->
  <dialog class="ui-sheet-dialog schedule-form-dialog" id="scheduleFormDialog" aria-labelledby="scheduleDialogTitle">
    <form class="task-form ui-sheet-surface" id="scheduleForm" novalidate>
      <div class="sheet-handle" aria-hidden="true"></div>
      <div class="dialog-heading">
        <div>
          <p class="eyebrow" id="scheduleDialogEyebrow">Jadwal akademik</p>
          <h2 id="scheduleDialogTitle">Tambah Jadwal</h2>
        </div>
        <button class="icon-button close-dialog" id="closeScheduleForm" type="button" aria-label="Tutup form jadwal"><i data-lucide="x"></i></button>
      </div>

      <p class="schedule-info-banner" id="scheduleDuplicateHint" hidden>
        <i data-lucide="copy"></i>
        <span>Salinan jadwal — sesuaikan hari atau jam lalu simpan.</span>
      </p>

      <label class="field-label" for="scheduleSubjectTrigger">Mata kuliah</label>
      <input type="hidden" id="scheduleSubjectIdInput">
      <button class="form-control select-trigger subject-picker-trigger" id="scheduleSubjectTrigger" type="button" aria-label="Pilih Mata Kuliah" aria-haspopup="dialog" aria-controls="subjectPickerDialog" aria-expanded="false">
        <span class="subject-picker-value" id="scheduleSubjectValue">Pilih Mata Kuliah</span>
        <i class="select-trigger-icon" data-lucide="chevron-down"></i>
      </button>
      <p class="field-error" id="scheduleSubjectError" role="alert" hidden><i data-lucide="alert-circle"></i><span>Pilih mata kuliah untuk jadwal ini.</span></p>

      <div class="status-switch-row schedule-switch-row">
        <div class="status-switch-copy">
          <span class="field-label status-switch-title">Berulang setiap minggu</span>
          <span class="muted-copy" id="scheduleRecurringHint">Jadwal tampil rutin setiap minggu pada hari terpilih</span>
        </div>
        <label class="ios-switch">
          <input type="checkbox" id="scheduleRecurringToggle" checked aria-label="Jadwal berulang setiap minggu">
          <span class="ios-switch-track" aria-hidden="true"><span class="ios-switch-thumb"></span></span>
        </label>
      </div>

      <fieldset class="schedule-day-fieldset" id="scheduleDayFieldset">
        <legend class="field-label">Hari perkuliahan</legend>
        <div class="schedule-day-pills" id="scheduleDayPills" role="radiogroup" aria-label="Pilih hari">
          <label class="schedule-day-pill"><input type="radio" name="scheduleDay" value="1" checked><span>Sen</span></label>
          <label class="schedule-day-pill"><input type="radio" name="scheduleDay" value="2"><span>Sel</span></label>
          <label class="schedule-day-pill"><input type="radio" name="scheduleDay" value="3"><span>Rab</span></label>
          <label class="schedule-day-pill"><input type="radio" name="scheduleDay" value="4"><span>Kam</span></label>
          <label class="schedule-day-pill"><input type="radio" name="scheduleDay" value="5"><span>Jum</span></label>
          <label class="schedule-day-pill"><input type="radio" name="scheduleDay" value="6"><span>Sab</span></label>
          <label class="schedule-day-pill"><input type="radio" name="scheduleDay" value="7"><span>Min</span></label>
        </div>
      </fieldset>

      <div id="scheduleSpecificDateField" hidden>
        <label class="field-label" for="scheduleSpecificDateTrigger">Tanggal pelaksanaan</label>
        <input type="hidden" id="scheduleSpecificDateInput">
        <button class="form-control picker-trigger" id="scheduleSpecificDateTrigger" type="button" aria-label="Pilih tanggal jadwal" aria-haspopup="dialog" aria-controls="datePickerDialog" aria-expanded="false">
          <i class="picker-leading-icon" data-lucide="calendar"></i>
          <span class="picker-trigger-value" id="scheduleSpecificDateValue">Pilih tanggal</span>
        </button>
      </div>

      <div class="deadline-fields schedule-time-fields">
        <div>
          <label class="field-label" for="scheduleStartTimeTrigger">Jam mulai</label>
          <input type="hidden" id="scheduleStartTimeInput" value="08:00">
          <button class="form-control picker-trigger has-value" id="scheduleStartTimeTrigger" type="button" aria-label="Pilih jam mulai" aria-haspopup="dialog" aria-controls="timePickerDialog" aria-expanded="false">
            <i class="picker-leading-icon" data-lucide="clock"></i>
            <span class="picker-trigger-value" id="scheduleStartTimeValue">08.00</span>
          </button>
        </div>
        <div>
          <label class="field-label" for="scheduleEndTimeTrigger">Jam selesai</label>
          <input type="hidden" id="scheduleEndTimeInput" value="09:40">
          <button class="form-control picker-trigger has-value" id="scheduleEndTimeTrigger" type="button" aria-label="Pilih jam selesai" aria-haspopup="dialog" aria-controls="timePickerDialog" aria-expanded="false">
            <i class="picker-leading-icon" data-lucide="clock"></i>
            <span class="picker-trigger-value" id="scheduleEndTimeValue">09.40</span>
          </button>
        </div>
      </div>
      <p class="field-error" id="scheduleTimeError" role="alert" hidden><i data-lucide="alert-circle"></i><span>Jam selesai harus lebih akhir dari jam mulai.</span></p>

      <div class="schedule-conflict-alert" id="scheduleConflictAlert" role="alert" hidden>
        <i data-lucide="alert-circle"></i>
        <div class="schedule-conflict-copy">
          <strong>Bentrok jadwal terdeteksi</strong>
          <p id="scheduleConflictMessage"></p>
        </div>
      </div>

      <label class="field-label" for="scheduleRoomInput">Ruangan / Tautan</label>
      <input class="form-control" type="text" id="scheduleRoomInput" placeholder="Contoh: Ruang B-203 · Gd. FTI atau Zoom" maxlength="120" autocomplete="off">

      <div class="schedule-choice-grid">
        <fieldset class="schedule-inline-fieldset">
          <legend class="field-label">Mode kelas</legend>
          <div class="schedule-segmented-radios">
            <label class="schedule-radio-pill"><input type="radio" name="scheduleType" value="Teori" checked><span>Teori</span></label>
            <label class="schedule-radio-pill"><input type="radio" name="scheduleType" value="Praktikum"><span>Praktikum</span></label>
            <label class="schedule-radio-pill"><input type="radio" name="scheduleType" value="Online"><span>Online</span></label>
          </div>
        </fieldset>

        <fieldset class="schedule-inline-fieldset">
          <legend class="field-label">Status perkuliahan</legend>
          <div class="schedule-segmented-radios schedule-status-radios">
            <label class="schedule-radio-pill"><input type="radio" name="scheduleStatus" value="active" checked><span>Aktif</span></label>
            <label class="schedule-radio-pill"><input type="radio" name="scheduleStatus" value="online"><span>Online</span></label>
            <label class="schedule-radio-pill"><input type="radio" name="scheduleStatus" value="rescheduled"><span>Pengganti</span></label>
            <label class="schedule-radio-pill"><input type="radio" name="scheduleStatus" value="cancelled"><span>Libur</span></label>
          </div>
        </fieldset>
      </div>

      <label class="field-label" for="scheduleNoteInput">Catatan <span class="optional-label">opsional</span></label>
      <input class="form-control" type="text" id="scheduleNoteInput" placeholder="Informasi tambahan sesi kelas" maxlength="180" autocomplete="off">

      <!-- Temporary Schedule Override Box -->
      <div class="schedule-temp-box" id="scheduleTempSection">
        <div class="schedule-temp-header">
          <div class="status-switch-copy">
            <span class="field-label status-switch-title">Perubahan jadwal sementara</span>
            <span class="muted-copy">Pindah tanggal/jam atau ubah status khusus 1 pertemuan</span>
          </div>
          <label class="ios-switch">
            <input type="checkbox" id="scheduleTempToggle" aria-label="Aktifkan perubahan jadwal sementara">
            <span class="ios-switch-track" aria-hidden="true"><span class="ios-switch-thumb"></span></span>
          </label>
        </div>

        <div class="schedule-temp-fields" id="scheduleTempFields" hidden>
          <div class="deadline-fields">
            <div>
              <label class="field-label" for="scheduleTempOrigDateTrigger">Tanggal sesi asal</label>
              <input type="hidden" id="scheduleTempOrigDateInput">
              <button class="form-control picker-trigger" id="scheduleTempOrigDateTrigger" type="button" aria-label="Pilih tanggal sesi asal" aria-haspopup="dialog" aria-controls="datePickerDialog" aria-expanded="false">
                <i class="picker-leading-icon" data-lucide="calendar"></i>
                <span class="picker-trigger-value" id="scheduleTempOrigDateValue">Pilih tanggal</span>
              </button>
            </div>
            <div>
              <label class="field-label" for="scheduleTempTargetDateTrigger">Tanggal pengganti</label>
              <input type="hidden" id="scheduleTempTargetDateInput">
              <button class="form-control picker-trigger" id="scheduleTempTargetDateTrigger" type="button" aria-label="Pilih tanggal pengganti" aria-haspopup="dialog" aria-controls="datePickerDialog" aria-expanded="false">
                <i class="picker-leading-icon" data-lucide="calendar"></i>
                <span class="picker-trigger-value" id="scheduleTempTargetDateValue">Pilih tanggal</span>
              </button>
            </div>
          </div>

          <div class="deadline-fields">
            <div>
              <label class="field-label" for="scheduleTempStartTrigger">Jam mulai baru</label>
              <input type="hidden" id="scheduleTempStartInput">
              <button class="form-control picker-trigger" id="scheduleTempStartTrigger" type="button" aria-label="Pilih jam mulai pengganti" aria-haspopup="dialog" aria-controls="timePickerDialog" aria-expanded="false">
                <i class="picker-leading-icon" data-lucide="clock"></i>
                <span class="picker-trigger-value" id="scheduleTempStartValue">08.00</span>
              </button>
            </div>
            <div>
              <label class="field-label" for="scheduleTempEndTrigger">Jam selesai baru</label>
              <input type="hidden" id="scheduleTempEndInput">
              <button class="form-control picker-trigger" id="scheduleTempEndTrigger" type="button" aria-label="Pilih jam selesai pengganti" aria-haspopup="dialog" aria-controls="timePickerDialog" aria-expanded="false">
                <i class="picker-leading-icon" data-lucide="clock"></i>
                <span class="picker-trigger-value" id="scheduleTempEndValue">09.40</span>
              </button>
            </div>
          </div>
          <p class="field-error" id="scheduleTempTimeError" role="alert" hidden><i data-lucide="alert-circle"></i><span>Jam selesai pengganti harus lebih akhir dari jam mulai.</span></p>

          <label class="field-label" for="scheduleTempRoomInput">Ruangan pengganti <span class="optional-label">opsional</span></label>
          <input class="form-control" type="text" id="scheduleTempRoomInput" placeholder="Kosongkan jika ruangan tetap sama" maxlength="120" autocomplete="off">

          <fieldset class="schedule-inline-fieldset">
            <legend class="field-label">Status sementara</legend>
            <div class="schedule-segmented-radios">
              <label class="schedule-radio-pill"><input type="radio" name="scheduleTempStatus" value="rescheduled" checked><span>Dijadwal ulang</span></label>
              <label class="schedule-radio-pill"><input type="radio" name="scheduleTempStatus" value="online"><span>Online</span></label>
              <label class="schedule-radio-pill"><input type="radio" name="scheduleTempStatus" value="cancelled"><span>Libur</span></label>
            </div>
          </fieldset>

          <label class="field-label" for="scheduleTempNoteInput">Alasan / catatan <span class="optional-label">opsional</span></label>
          <input class="form-control" type="text" id="scheduleTempNoteInput" placeholder="Contoh: Pindah jam karena seminar" maxlength="160" autocomplete="off">
        </div>
      </div>

      <div class="form-actions">
        <button class="secondary-button" type="button" id="cancelScheduleForm">Batal</button>
        <button class="primary-button save-button" id="saveScheduleBtn" type="submit"><i data-lucide="check"></i><span>Simpan jadwal</span></button>
      </div>
    </form>
  </dialog>

  <!-- Delete Schedule Confirmation Dialog -->
  <dialog class="confirm-dialog" id="deleteScheduleDialog" aria-labelledby="deleteScheduleDialogTitle">
    <div class="confirm-content">
      <span class="confirm-icon"><i data-lucide="trash-2"></i></span>
      <h2 id="deleteScheduleDialogTitle">Hapus jadwal ini?</h2>
      <p id="deleteScheduleName" class="confirm-subject-name"></p>
      <p id="deleteScheduleMeta" class="muted-copy"></p>
      <div class="confirm-actions">
        <button class="secondary-button" type="button" id="cancelDeleteSchedule">Batal</button>
        <button class="danger-button" type="button" id="confirmDeleteSchedule">Hapus</button>
      </div>
    </div>
  </dialog>

  <!-- Add / Edit Academic Semester Modal & Sheet -->
  <dialog class="ui-sheet-dialog semester-form-dialog" id="semesterFormDialog" aria-labelledby="semesterDialogTitle">
    <form class="task-form ui-sheet-surface" id="semesterForm" novalidate>
      <div class="sheet-handle" aria-hidden="true"></div>
      <div class="dialog-heading">
        <div>
          <p class="eyebrow" id="semesterDialogEyebrow">Semester akademik</p>
          <h2 id="semesterDialogTitle">Buat Semester Baru</h2>
        </div>
        <button class="icon-button close-dialog" id="closeSemesterForm" type="button" aria-label="Tutup form semester"><i data-lucide="x"></i></button>
      </div>

      <label class="field-label" for="semesterNameInput">Nama semester</label>
      <input class="form-control title-control" type="text" id="semesterNameInput" placeholder="Contoh: Semester 4" maxlength="60" autocomplete="off">
      <p class="field-error" id="semesterNameError" role="alert" hidden><i data-lucide="alert-circle"></i><span>Nama semester tidak boleh kosong.</span></p>

      <div class="subject-meta-fields">
        <div>
          <label class="field-label" for="semesterYearInput">Tahun akademik</label>
          <input class="form-control" type="text" id="semesterYearInput" placeholder="Contoh: 2026/2027" maxlength="20" autocomplete="off">
        </div>
        <fieldset class="schedule-inline-fieldset semester-term-fieldset">
          <legend class="field-label">Periode</legend>
          <div class="schedule-segmented-radios">
            <label class="schedule-radio-pill"><input type="radio" name="semesterTerm" value="Ganjil" checked><span>Ganjil</span></label>
            <label class="schedule-radio-pill"><input type="radio" name="semesterTerm" value="Genap"><span>Genap</span></label>
            <label class="schedule-radio-pill"><input type="radio" name="semesterTerm" value="Pendek"><span>Pendek</span></label>
          </div>
        </fieldset>
      </div>
      <p class="field-error" id="semesterYearError" role="alert" hidden><i data-lucide="alert-circle"></i><span>Tahun akademik tidak boleh kosong.</span></p>

      <div class="status-switch-row schedule-switch-row" id="semesterActivateRow">
        <div class="status-switch-copy">
          <span class="field-label status-switch-title">Jadikan semester aktif</span>
          <span class="muted-copy">Beranda, Tugas, dan Jadwal akan menampilkan semester ini</span>
        </div>
        <label class="ios-switch">
          <input type="checkbox" id="semesterSetActiveToggle" checked aria-label="Jadikan semester aktif">
          <span class="ios-switch-track" aria-hidden="true"><span class="ios-switch-thumb"></span></span>
        </label>
      </div>

      <div class="status-switch-row schedule-switch-row" id="semesterArchivePrevRow">
        <div class="status-switch-copy">
          <span class="field-label status-switch-title">Arsipkan semester sebelumnya</span>
          <span class="muted-copy">Arsip tugas, mata kuliah, dan jadwal sebelumnya tetap tersimpan aman</span>
        </div>
        <label class="ios-switch">
          <input type="checkbox" id="semesterArchivePrevToggle" checked aria-label="Arsipkan semester sebelumnya">
          <span class="ios-switch-track" aria-hidden="true"><span class="ios-switch-thumb"></span></span>
        </label>
      </div>

      <div class="form-actions">
        <button class="secondary-button" type="button" id="cancelSemesterForm">Batal</button>
        <button class="primary-button save-button" id="saveSemesterBtn" type="submit"><i data-lucide="check"></i><span>Simpan semester</span></button>
      </div>
    </form>
  </dialog>
`;
