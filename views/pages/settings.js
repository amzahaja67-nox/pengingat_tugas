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
    </div>
  </div>
</section>
`;
