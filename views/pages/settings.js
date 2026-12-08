window.APP_VIEWS = window.APP_VIEWS || {};
window.APP_VIEWS.settings = `
<section class="page-view" id="page-settings" data-page="settings" aria-labelledby="settingsTitle" hidden>
  <div class="settings-container">
    <!-- Halaman Utama Setelan (Hybrid Overview) -->
    <div class="settings-overview" id="settingsOverview">
      <header class="settings-page-header">
        <div>
          <p class="eyebrow">Konfigurasi</p>
          <h1 id="settingsTitle">Setelan</h1>
          <p class="settings-page-subtitle">Atur tampilan, pengingat kuliah, dan kelola seluruh data akademik secara terstruktur.</p>
        </div>
      </header>

      <div class="settings-stack">
        <!-- Kategori 1: Preferensi & Notifikasi (Akses Langsung) -->
        <div class="settings-group" id="settingsGroupGeneral">
          <div class="settings-group-header">
            <h2 class="settings-group-title">Preferensi & Notifikasi</h2>
            <p class="settings-group-desc">Sesuaikan tampilan antarmuka dan pengingat sebelum kelas dimulai.</p>
          </div>

          <div class="settings-group-body">
            <section class="settings-section" aria-labelledby="appearanceTitle">
              <div class="settings-card-header">
                <div class="settings-card-identity">
                  <span class="settings-card-icon" aria-hidden="true"><i data-lucide="palette"></i></span>
                  <div class="settings-card-copy">
                    <h3 class="settings-card-title" id="appearanceTitle">Tema Aplikasi</h3>
                    <p class="settings-card-desc">Pilih tampilan terang atau gelap sesuai kenyamanan mata.</p>
                  </div>
                </div>
              </div>
              <div class="theme-options" role="group" aria-label="Pilih tema">
                <button class="theme-option" type="button" data-theme-option="light" aria-pressed="false">
                  <span class="theme-option-icon" aria-hidden="true"><i data-lucide="sun"></i></span>
                  <span class="theme-option-copy">
                    <span class="theme-option-label">Terang</span>
                    <span class="theme-option-hint">Bersih & kontras tinggi</span>
                  </span>
                  <i class="theme-check" data-lucide="check"></i>
                </button>
                <button class="theme-option" type="button" data-theme-option="dark" aria-pressed="false">
                  <span class="theme-option-icon" aria-hidden="true"><i data-lucide="moon"></i></span>
                  <span class="theme-option-copy">
                    <span class="theme-option-label">Gelap</span>
                    <span class="theme-option-hint">Nyaman di cahaya redup</span>
                  </span>
                  <i class="theme-check" data-lucide="check"></i>
                </button>
              </div>
            </section>

            <section class="settings-section" aria-labelledby="scheduleReminderTitle">
              <div class="settings-card-header reminder-settings-header">
                <div class="settings-card-identity">
                  <span class="settings-card-icon" aria-hidden="true"><i data-lucide="bell"></i></span>
                  <div class="settings-card-copy">
                    <h3 class="settings-card-title" id="scheduleReminderTitle">Pengingat Jadwal Perkuliahan</h3>
                    <p class="settings-card-desc">Kirim notifikasi otomatis sebelum sesi kuliah dimulai.</p>
                  </div>
                </div>
                <label class="ios-switch">
                  <input type="checkbox" id="scheduleReminderToggle" checked aria-label="Aktifkan pengingat jadwal perkuliahan">
                  <span class="ios-switch-track" aria-hidden="true"><span class="ios-switch-thumb"></span></span>
                </label>
              </div>

              <div class="reminder-settings-body" id="reminderSettingsBody">
                <p class="field-label reminder-lead-label">Waktu pengingat sebelum kelas dimulai</p>
                <div class="reminder-lead-options" id="reminderLeadOptions" role="radiogroup" aria-label="Pilih waktu pengingat sebelum kuliah">
                  <button class="reminder-lead-btn is-active" type="button" role="radio" aria-checked="true" data-reminder-lead="15">15 menit</button>
                  <button class="reminder-lead-btn" type="button" role="radio" aria-checked="false" data-reminder-lead="30">30 menit</button>
                  <button class="reminder-lead-btn" type="button" role="radio" aria-checked="false" data-reminder-lead="60">1 jam</button>
                </div>

                <div class="reminder-status-box" id="reminderNextInfo">
                  <i data-lucide="bell-ring"></i>
                  <span id="reminderNextText">Menyiapkan jadwal pengingat...</span>
                </div>

                <div class="reminder-permission-row" id="reminderPermissionRow">
                  <div class="reminder-permission-copy">
                    <strong id="reminderPermissionTitle">Notifikasi browser</strong>
                    <span class="muted-copy" id="reminderPermissionDesc">Pengingat tetap muncul di dalam aplikasi saat halaman terbuka.</span>
                  </div>
                  <button class="secondary-button compact-button" id="requestBrowserNotifBtn" type="button" hidden>Izinkan</button>
                </div>
              </div>
            </section>
          </div>
        </div>

        <!-- Kategori 2: Manajemen Akademik (Menu Masuk ke Sub-Halaman) -->
        <div class="settings-group" id="settingsGroupAcademicMenu">
          <div class="settings-group-header">
            <h2 class="settings-group-title">Manajemen Akademik</h2>
            <p class="settings-group-desc">Pilih menu di bawah untuk melihat, menambah, atau mengubah data perkuliahan.</p>
          </div>

          <div class="settings-menu-card" id="settingsAcademicMenu" role="navigation" aria-label="Menu manajemen akademik">
            <button class="settings-menu-item" type="button" data-settings-subpage="semesters">
              <span class="settings-card-icon settings-menu-icon" aria-hidden="true"><i data-lucide="graduation-cap"></i></span>
              <span class="settings-menu-copy">
                <span class="settings-menu-title">Manajemen Semester Akademik</span>
                <span class="settings-menu-desc" id="settingsMenuSemesterDesc">Semester aktif, tahun akademik, & arsip</span>
              </span>
              <span class="settings-menu-trailing">
                <span class="subject-count-pill" id="settingsMenuSemesterBadge">1 semester</span>
                <i class="settings-menu-chevron" data-lucide="chevron-right" aria-hidden="true"></i>
              </span>
            </button>

            <button class="settings-menu-item" type="button" data-settings-subpage="subjects">
              <span class="settings-card-icon settings-menu-icon" aria-hidden="true"><i data-lucide="book-open"></i></span>
              <span class="settings-menu-copy">
                <span class="settings-menu-title">Manajemen Mata Kuliah</span>
                <span class="settings-menu-desc" id="settingsMenuSubjectDesc">Kode, nama dosen, dan warna identitas mata kuliah</span>
              </span>
              <span class="settings-menu-trailing">
                <span class="subject-count-pill" id="settingsMenuSubjectBadge">0 mata kuliah</span>
                <i class="settings-menu-chevron" data-lucide="chevron-right" aria-hidden="true"></i>
              </span>
            </button>

            <button class="settings-menu-item" type="button" data-settings-subpage="schedules">
              <span class="settings-card-icon settings-menu-icon" aria-hidden="true"><i data-lucide="calendar-clock"></i></span>
              <span class="settings-menu-copy">
                <span class="settings-menu-title">Manajemen Jadwal Perkuliahan</span>
                <span class="settings-menu-desc" id="settingsMenuScheduleDesc">Hari, jam kuliah, jadwal rutin, dan perubahan sementara</span>
              </span>
              <span class="settings-menu-trailing">
                <span class="subject-count-pill" id="settingsMenuScheduleBadge">0 jadwal</span>
                <i class="settings-menu-chevron" data-lucide="chevron-right" aria-hidden="true"></i>
              </span>
            </button>
          </div>
        </div>

        <!-- Kategori 3: Data & Cadangan -->
        <div class="settings-group" id="settingsGroupDataMenu">
          <div class="settings-group-header">
            <h2 class="settings-group-title">Data & Cadangan</h2>
            <p class="settings-group-desc">Cadangkan seluruh data atau pindahkan ke perangkat baru dengan mudah.</p>
          </div>

          <div class="settings-menu-card" id="settingsDataMenu" role="navigation" aria-label="Menu data dan cadangan">
            <button class="settings-menu-item" type="button" data-settings-subpage="backup">
              <span class="settings-card-icon settings-menu-icon" aria-hidden="true"><i data-lucide="database-backup"></i></span>
              <span class="settings-menu-copy">
                <span class="settings-menu-title">Cadangan & Pulihkan Data</span>
                <span class="settings-menu-desc" id="settingsMenuBackupDesc">Ekspor, salin, atau pulihkan data saat pindah perangkat</span>
              </span>
              <span class="settings-menu-trailing">
                <span class="subject-count-pill" id="settingsMenuBackupBadge">Belum backup</span>
                <i class="settings-menu-chevron" data-lucide="chevron-right" aria-hidden="true"></i>
              </span>
            </button>
          </div>
        </div>

        <!-- Kategori 4: Tentang Aplikasi -->
        <div class="settings-group" id="settingsGroupAbout">
          <div class="settings-group-header">
            <h2 class="settings-group-title">Tentang Aplikasi</h2>
          </div>

          <section class="settings-section settings-about-card" aria-labelledby="aboutAppTitle">
            <div class="about-brand-row">
              <span class="about-app-icon" aria-hidden="true">
                <img src="./Image/favicon.png" alt="" width="34" height="34" decoding="async">
              </span>
              <div class="about-brand-copy">
                <div class="about-title-row">
                  <h3 class="about-app-name" id="aboutAppTitle">Task<span class="brand-accent">ly</span></h3>
                  <span class="about-version-pill">v1.0.0</span>
                </div>
                <p class="about-tagline">Kelola tugas kuliah, jadwal perkuliahan, dan arsip semester dengan lebih fokus.</p>
              </div>
            </div>

            <div class="about-feature-tags" aria-label="Fitur utama">
              <span class="about-feature-tag">Tugas & Deadline</span>
              <span class="about-feature-tag">Jadwal Kuliah</span>
              <span class="about-feature-tag">Pengingat Otomatis</span>
              <span class="about-feature-tag">Multi-Semester</span>
            </div>

            <dl class="about-meta-list">
              <div class="about-meta-row">
                <dt><i data-lucide="hard-drive" aria-hidden="true"></i><span>Penyimpanan</span></dt>
                <dd>Lokal di browser (tanpa akun)</dd>
              </div>
              <div class="about-meta-row">
                <dt><i data-lucide="smartphone" aria-hidden="true"></i><span>Platform</span></dt>
                <dd>Desktop & Android · Offline-ready</dd>
              </div>
              <div class="about-meta-row">
                <dt><i data-lucide="sparkles" aria-hidden="true"></i><span>Teknologi</span></dt>
                <dd>Web App (HTML, CSS & JS)</dd>
              </div>
            </dl>

            <div class="about-dev-section">
              <p class="about-dev-label">Pengembang</p>
              <div class="about-dev-grid">
                <a class="about-dev-card about-dev-card--github" href="https://github.com/amzahaja67-nox" target="_blank" rel="noopener noreferrer">
                  <span class="about-dev-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/>
                    </svg>
                  </span>
                  <span class="about-dev-copy">
                    <span class="about-dev-platform">GitHub</span>
                    <span class="about-dev-handle">amzahaja67-nox</span>
                  </span>
                  <svg class="about-dev-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M7 17 17 7"></path>
                    <path d="M7 7h10v10"></path>
                  </svg>
                </a>

                <a class="about-dev-card about-dev-card--instagram" href="https://instagram.com/hamzahazka_" target="_blank" rel="noopener noreferrer">
                  <span class="about-dev-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                    </svg>
                  </span>
                  <span class="about-dev-copy">
                    <span class="about-dev-platform">Instagram</span>
                    <span class="about-dev-handle">@hamzahazka_</span>
                  </span>
                  <svg class="about-dev-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M7 17 17 7"></path>
                    <path d="M7 7h10v10"></path>
                  </svg>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>

    <!-- Sub-Halaman Setelan (Pengaturan di dalam Pengaturan) -->
    <div class="settings-subpage-shell" id="settingsSubpageShell" hidden>
      <header class="settings-subpage-header">
        <div class="settings-subpage-nav">
          <button class="settings-back-btn" id="settingsBackBtn" type="button">
            <i data-lucide="arrow-left" aria-hidden="true"></i>
            <span>Kembali ke Setelan</span>
          </button>
          <span class="settings-breadcrumb" aria-hidden="true">
            <span>Setelan</span>
            <i data-lucide="chevron-right"></i>
            <strong id="settingsSubpageCrumb">Manajemen Akademik</strong>
          </span>
        </div>
        <div class="settings-subpage-heading">
          <h2 class="settings-subpage-title" id="settingsSubpageTitle">Manajemen Akademik</h2>
          <p class="settings-page-subtitle" id="settingsSubpageDesc"></p>
        </div>
      </header>

      <!-- Bar Cakupan Semester (Tampil di sub-halaman Mata Kuliah & Jadwal) -->
      <div class="semester-scope-bar" id="settingsSemesterScopeBar" aria-label="Pilih semester yang ditampilkan" hidden>
        <div class="semester-scope-top">
          <div class="semester-scope-meta">
            <span class="semester-scope-icon" aria-hidden="true"><i data-lucide="layers"></i></span>
            <div>
              <p class="eyebrow">Cakupan data semester</p>
              <p class="semester-scope-caption" id="semesterScopeCaption">Menampilkan mata kuliah & jadwal semester aktif</p>
            </div>
          </div>
          <button class="secondary-button compact-button" id="resetSemesterScopeBtn" type="button" hidden>Ke semester aktif</button>
        </div>
        <div class="filter-chips semester-scope-chips" id="semesterScopeChips" role="tablist" aria-label="Filter semester"></div>
      </div>

      <!-- Sub-Halaman 1: Manajemen Semester Akademik -->
      <div class="settings-subpage-panel" data-settings-panel="semesters" hidden>
        <section class="settings-section" aria-labelledby="semesterSettingsTitle">
          <div class="settings-card-header settings-subjects-header">
            <div class="settings-card-identity">
              <span class="settings-card-icon" aria-hidden="true"><i data-lucide="graduation-cap"></i></span>
              <div class="settings-card-copy">
                <div class="settings-title-row">
                  <h3 class="settings-card-title" id="semesterSettingsTitle">Daftar Semester</h3>
                  <span class="subject-count-pill" id="settingsSemesterCount">1 semester</span>
                </div>
                <p class="settings-card-desc">Beralih atau arsipkan semester tanpa menghapus riwayat tugas & jadwal.</p>
              </div>
            </div>
            <button class="primary-button compact-button" id="addSemesterBtn" type="button">
              <i data-lucide="plus"></i><span>Semester Baru</span>
            </button>
          </div>
          <div class="semester-active-summary" id="activeSemesterSummary"></div>
          <div class="semester-manage-list" id="settingsSemesterList" aria-live="polite"></div>
        </section>
      </div>

      <!-- Sub-Halaman 2: Manajemen Mata Kuliah -->
      <div class="settings-subpage-panel" data-settings-panel="subjects" hidden>
        <section class="settings-section" id="subjectsSettingsSection" aria-labelledby="subjectsSettingsTitle">
          <div class="settings-card-header settings-subjects-header">
            <div class="settings-card-identity">
              <span class="settings-card-icon" aria-hidden="true"><i data-lucide="book-open"></i></span>
              <div class="settings-card-copy">
                <div class="settings-title-row">
                  <h3 class="settings-card-title" id="subjectsSettingsTitle">Daftar Mata Kuliah</h3>
                  <span class="subject-count-pill" id="settingsSubjectCount">0 mata kuliah</span>
                </div>
                <p class="settings-card-desc">Tambah, ubah, atau hapus mata kuliah beserta dosen dan warnanya.</p>
              </div>
            </div>
            <button class="primary-button compact-button" id="addSubjectBtn" type="button">
              <i data-lucide="plus"></i><span>Tambah Mata Kuliah</span>
            </button>
          </div>
          <label class="search-field settings-subject-search">
            <i data-lucide="search"></i>
            <input id="settingsSubjectSearch" type="search" placeholder="Cari nama, kode, atau dosen..." autocomplete="off" aria-label="Cari mata kuliah">
            <button class="field-clear" id="clearSettingsSubjectSearch" type="button" aria-label="Hapus pencarian mata kuliah" hidden><i data-lucide="x"></i></button>
          </label>
          <div class="subject-manage-list" id="settingsSubjectList" aria-live="polite"></div>
        </section>
      </div>

      <!-- Sub-Halaman 3: Manajemen Jadwal Perkuliahan -->
      <div class="settings-subpage-panel" data-settings-panel="schedules" hidden>
        <section class="settings-section" aria-labelledby="schedulesSettingsTitle">
          <div class="settings-card-header settings-subjects-header">
            <div class="settings-card-identity">
              <span class="settings-card-icon" aria-hidden="true"><i data-lucide="calendar-clock"></i></span>
              <div class="settings-card-copy">
                <div class="settings-title-row">
                  <h3 class="settings-card-title" id="schedulesSettingsTitle">Daftar Jadwal Perkuliahan</h3>
                  <span class="subject-count-pill" id="settingsScheduleCount">0 jadwal</span>
                </div>
                <p class="settings-card-desc">Atur hari, jam, duplikasi jadwal, deteksi bentrok, dan jadwal sementara.</p>
              </div>
            </div>
            <button class="primary-button compact-button" id="addScheduleBtn" type="button">
              <i data-lucide="plus"></i><span>Tambah Jadwal</span>
            </button>
          </div>
          <div class="filter-chips schedule-manage-filters" id="settingsScheduleDayFilters" role="group" aria-label="Filter hari jadwal">
            <button class="filter-chip is-active" type="button" aria-pressed="true" data-schedule-day-filter="all">Semua</button>
            <button class="filter-chip" type="button" aria-pressed="false" data-schedule-day-filter="1">Sen</button>
            <button class="filter-chip" type="button" aria-pressed="false" data-schedule-day-filter="2">Sel</button>
            <button class="filter-chip" type="button" aria-pressed="false" data-schedule-day-filter="3">Rab</button>
            <button class="filter-chip" type="button" aria-pressed="false" data-schedule-day-filter="4">Kam</button>
            <button class="filter-chip" type="button" aria-pressed="false" data-schedule-day-filter="5">Jum</button>
            <button class="filter-chip" type="button" aria-pressed="false" data-schedule-day-filter="6">Sab</button>
            <button class="filter-chip" type="button" aria-pressed="false" data-schedule-day-filter="7">Min</button>
          </div>
          <div class="schedule-manage-list" id="settingsScheduleList" aria-live="polite"></div>
        </section>
      </div>

      <!-- Sub-Halaman 4: Cadangan & Pulihkan Data -->
      <div class="settings-subpage-panel" data-settings-panel="backup" hidden>
        <div class="settings-group-body">
          <section class="settings-section" aria-labelledby="backupExportTitle">
            <div class="settings-card-header">
              <div class="settings-card-identity">
                <span class="settings-card-icon" aria-hidden="true"><i data-lucide="download"></i></span>
                <div class="settings-card-copy">
                  <h3 class="settings-card-title" id="backupExportTitle">Cadangkan Data</h3>
                  <p class="settings-card-desc">Simpan seluruh semester, mata kuliah, jadwal, tugas, tema, dan preferensi pengingat.</p>
                </div>
              </div>
            </div>

            <div class="backup-summary-strip">
              <p class="backup-summary-counts" id="backupCurrentStats">0 semester · 0 mata kuliah · 0 jadwal · 0 tugas</p>
              <p class="backup-last-saved" id="backupLastSavedText">Belum pernah dicadangkan di perangkat ini.</p>
            </div>

            <div class="backup-actions-row">
              <button class="primary-button compact-button" id="backupDownloadBtn" type="button">
                <i data-lucide="download"></i><span>Unduh File .json</span>
              </button>
              <button class="secondary-button compact-button" id="backupCopyBtn" type="button">
                <i data-lucide="copy"></i><span>Salin Kode Backup</span>
              </button>
              <button class="secondary-button compact-button" id="backupShareBtn" type="button" hidden>
                <i data-lucide="share-2"></i><span>Bagikan</span>
              </button>
            </div>
          </section>

          <section class="settings-section" aria-labelledby="backupImportTitle">
            <div class="settings-card-header">
              <div class="settings-card-identity">
                <span class="settings-card-icon" aria-hidden="true"><i data-lucide="upload"></i></span>
                <div class="settings-card-copy">
                  <h3 class="settings-card-title" id="backupImportTitle">Pulihkan Data</h3>
                  <p class="settings-card-desc">Impor file backup <code>.json</code> atau tempel kode backup dari perangkat sebelumnya.</p>
                </div>
              </div>
            </div>

            <input type="file" id="backupFileInput" accept=".json,application/json" hidden>
            <button class="backup-file-drop" id="backupPickFileBtn" type="button">
              <i data-lucide="file-up" aria-hidden="true"></i>
              <span><strong>Pilih file backup (.json)</strong><small>Data akan diperiksa dan dipratinjau sebelum dipulihkan</small></span>
            </button>

            <div class="backup-divider" aria-hidden="true"><span>atau tempel kode backup</span></div>

            <label class="sr-only" for="backupPasteInput">Tempel kode backup JSON</label>
            <textarea class="form-control backup-paste-area" id="backupPasteInput" rows="3" placeholder="Tempel teks kode backup di sini..."></textarea>

            <div class="backup-paste-actions">
              <button class="secondary-button compact-button" id="backupPasteClipboardBtn" type="button" hidden>
                <i data-lucide="clipboard-paste"></i><span>Tempel dari Clipboard</span>
              </button>
              <button class="secondary-button compact-button" id="backupPreviewPasteBtn" type="button">
                <i data-lucide="eye"></i><span>Pratinjau Kode</span>
              </button>
            </div>

            <div class="schedule-conflict-alert backup-error-alert" id="backupErrorAlert" role="alert" hidden>
              <i data-lucide="alert-circle" aria-hidden="true"></i>
              <div class="schedule-conflict-copy">
                <strong>Backup tidak valid</strong>
                <p id="backupErrorText"></p>
              </div>
            </div>

            <div class="backup-preview-box" id="backupPreviewBox" hidden>
              <div class="backup-preview-head">
                <span class="backup-valid-badge"><i data-lucide="check-circle-2" aria-hidden="true"></i><span>Backup valid</span></span>
                <span class="backup-preview-source" id="backupPreviewSource"></span>
              </div>
              <p class="backup-preview-stats" id="backupPreviewStats"></p>
              <p class="backup-preview-date" id="backupPreviewDate"></p>

              <fieldset class="backup-mode-fieldset">
                <legend class="field-label">Mode pemulihan</legend>
                <div class="backup-mode-options">
                  <label class="backup-mode-option">
                    <input type="radio" name="backupRestoreMode" value="replace" checked>
                    <span class="backup-mode-copy">
                      <strong>Ganti semua data</strong>
                      <small>Cocok saat pindah ke HP baru (menimpa data saat ini)</small>
                    </span>
                  </label>
                  <label class="backup-mode-option">
                    <input type="radio" name="backupRestoreMode" value="merge">
                    <span class="backup-mode-copy">
                      <strong>Gabung data</strong>
                      <small>Tambahkan data baru tanpa menghapus data yang sudah ada</small>
                    </span>
                  </label>
                </div>
              </fieldset>

              <div class="backup-preview-actions">
                <button class="secondary-button compact-button" id="backupCancelRestoreBtn" type="button">Batal</button>
                <button class="primary-button compact-button" id="backupApplyRestoreBtn" type="button">
                  <i data-lucide="rotate-ccw"></i><span>Pulihkan Sekarang</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  </div>
</section>
`;
