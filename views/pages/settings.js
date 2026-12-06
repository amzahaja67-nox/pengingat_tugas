window.APP_VIEWS = window.APP_VIEWS || {};
window.APP_VIEWS.settings = `
<section class="page-view" id="page-settings" data-page="settings" aria-labelledby="settingsTitle" hidden>
        <header class="settings-page-header">
          <div>
            <p class="eyebrow">Konfigurasi</p>
            <h1 id="settingsTitle">Pengaturan</h1>
            <p class="settings-page-subtitle">Atur tampilan, pengingat kuliah, periode semester, dan data akademik.</p>
          </div>
        </header>

        <div class="settings-layout">
          <aside class="settings-sidebar" aria-label="Kategori pengaturan">
            <nav class="settings-nav" id="settingsCategoryNav">
              <button class="settings-nav-item is-active" type="button" data-settings-jump="settingsGroupGeneral" aria-current="true">
                <i data-lucide="sliders-horizontal"></i>
                <span>Umum</span>
              </button>
              <button class="settings-nav-item" type="button" data-settings-jump="settingsGroupSemester" aria-current="false">
                <i data-lucide="graduation-cap"></i>
                <span>Semester</span>
              </button>
              <button class="settings-nav-item" type="button" data-settings-jump="settingsGroupAcademic" aria-current="false">
                <i data-lucide="book-open"></i>
                <span>Akademik</span>
              </button>
            </nav>
          </aside>

          <div class="settings-stack">
            <!-- Kategori 1: Preferensi & Notifikasi -->
            <div class="settings-group" id="settingsGroupGeneral">
              <div class="settings-group-header">
                <h2 class="settings-group-title">Preferensi & Notifikasi</h2>
                <p class="settings-group-desc">Sesuaikan tema antarmuka dan jadwal pengingat sebelum perkuliahan dimulai.</p>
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

            <!-- Kategori 2: Periode Akademik -->
            <div class="settings-group" id="settingsGroupSemester">
              <div class="settings-group-header">
                <h2 class="settings-group-title">Periode Akademik</h2>
                <p class="settings-group-desc">Kelola semester aktif, tahun akademik, dan arsip semester tanpa menghapus riwayat.</p>
              </div>

              <div class="settings-group-body">
                <section class="settings-section" aria-labelledby="semesterSettingsTitle">
                  <div class="settings-card-header settings-subjects-header">
                    <div class="settings-card-identity">
                      <span class="settings-card-icon" aria-hidden="true"><i data-lucide="graduation-cap"></i></span>
                      <div class="settings-card-copy">
                        <div class="settings-title-row">
                          <h3 class="settings-card-title" id="semesterSettingsTitle">Manajemen Semester Akademik</h3>
                          <span class="subject-count-pill" id="settingsSemesterCount">1 semester</span>
                        </div>
                        <p class="settings-card-desc">Beralih atau arsipkan semester untuk menjaga fokus periode berjalan.</p>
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
            </div>

            <!-- Kategori 3: Data Perkuliahan -->
            <div class="settings-group" id="settingsGroupAcademic">
              <div class="settings-group-header">
                <h2 class="settings-group-title">Data Perkuliahan</h2>
                <p class="settings-group-desc">Kelola daftar mata kuliah dan jadwal perkuliahan berdasarkan periode semester.</p>
              </div>

              <div class="settings-group-body">
                <div class="semester-scope-bar" id="settingsSemesterScopeBar" aria-label="Pilih semester yang ditampilkan">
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

                <section class="settings-section" id="subjectsSettingsSection" aria-labelledby="subjectsSettingsTitle">
                  <div class="settings-card-header settings-subjects-header">
                    <div class="settings-card-identity">
                      <span class="settings-card-icon" aria-hidden="true"><i data-lucide="book-open"></i></span>
                      <div class="settings-card-copy">
                        <div class="settings-title-row">
                          <h3 class="settings-card-title" id="subjectsSettingsTitle">Manajemen Mata Kuliah</h3>
                          <span class="subject-count-pill" id="settingsSubjectCount">0 mata kuliah</span>
                        </div>
                        <p class="settings-card-desc">Kode, dosen pengampu, dan warna identitas tiap mata kuliah.</p>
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

                <section class="settings-section" aria-labelledby="schedulesSettingsTitle">
                  <div class="settings-card-header settings-subjects-header">
                    <div class="settings-card-identity">
                      <span class="settings-card-icon" aria-hidden="true"><i data-lucide="calendar-clock"></i></span>
                      <div class="settings-card-copy">
                        <div class="settings-title-row">
                          <h3 class="settings-card-title" id="schedulesSettingsTitle">Manajemen Jadwal Perkuliahan</h3>
                          <span class="subject-count-pill" id="settingsScheduleCount">0 jadwal</span>
                        </div>
                        <p class="settings-card-desc">Atur hari, jam kuliah, jadwal berulang, dan perubahan sementara.</p>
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
        </div>
`;
