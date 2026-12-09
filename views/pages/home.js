window.APP_VIEWS = window.APP_VIEWS || {};
window.APP_VIEWS.home = `
<section class="page-view" id="page-home" data-page="home" aria-labelledby="homeTitle">
        <div class="page-heading">
          <div>
            <p class="eyebrow" id="todayLabel"></p>
            <h1 id="homeTitle">Beranda</h1>
          </div>
        </div>

        <section class="summary-panel" aria-label="Ringkasan tugas">
          <div class="summary-block">
            <div class="summary-item"><span class="summary-label">Semua</span><strong class="summary-value" id="homeTotal">0</strong></div>
            <div class="summary-divider"></div>
            <div class="summary-item"><span class="summary-label">Aktif</span><strong class="summary-value" id="homePending">0</strong></div>
            <div class="summary-divider"></div>
            <div class="summary-item"><span class="summary-label">Selesai</span><strong class="summary-value" id="homeCompleted">0</strong></div>
          </div>
          <div class="summary-progress">
            <div class="progress-copy"><span class="summary-label">Progres</span><strong id="homePercent">0%</strong></div>
            <div class="progress-track" id="homeProgressBar" role="progressbar" aria-label="Progres tugas" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span id="homeProgressFill"></span></div>
          </div>
        </section>

        <section class="home-quick-access" aria-labelledby="quickAccessTitle">
          <div class="section-heading quick-access-heading">
            <div>
              <p class="eyebrow">Navigasi cepat</p>
              <h2 id="quickAccessTitle">Akses Cepat</h2>
            </div>
          </div>
          <div class="quick-access-grid" id="homeQuickAccessGrid">
            <button class="quick-access-card quick-access-card--indigo" type="button" data-open-task>
              <span class="quick-access-icon" aria-hidden="true"><i data-lucide="plus"></i></span>
              <span class="quick-access-label">Tambah Tugas</span>
            </button>
            <button class="quick-access-card quick-access-card--teal" type="button" data-nav-target="#/calendar">
              <span class="quick-access-icon" aria-hidden="true"><i data-lucide="calendar-days"></i></span>
              <span class="quick-access-label">Kalender</span>
            </button>
            <button class="quick-access-card quick-access-card--violet" type="button" data-nav-target="#/settings/subjects">
              <span class="quick-access-icon" aria-hidden="true"><i data-lucide="book-open"></i></span>
              <span class="quick-access-label">Mata Kuliah</span>
            </button>
            <button class="quick-access-card quick-access-card--emerald" type="button" data-nav-target="#/progress">
              <span class="quick-access-icon" aria-hidden="true"><i data-lucide="chart-no-axes-column-increasing"></i></span>
              <span class="quick-access-label">Statistik</span>
            </button>
            <button class="quick-access-card quick-access-card--amber" type="button" data-nav-target="#/archive">
              <span class="quick-access-icon" aria-hidden="true"><i data-lucide="archive"></i></span>
              <span class="quick-access-label">Arsip Tugas</span>
            </button>
            <button class="quick-access-card quick-access-card--rose" type="button" data-nav-target="#/priority">
              <span class="quick-access-icon" aria-hidden="true"><i data-lucide="flag"></i></span>
              <span class="quick-access-label">Prioritas</span>
            </button>
          </div>
        </section>

        <section class="home-schedule-panel" aria-labelledby="homeScheduleTitle">
          <div class="section-heading home-schedule-heading">
            <div>
              <p class="eyebrow">Perkuliahan</p>
              <div class="settings-title-row">
                <h2 id="homeScheduleTitle">Jadwal Kuliah Hari Ini</h2>
                <span class="subject-count-pill" id="homeScheduleCount">0 kelas</span>
              </div>
            </div>
            <a class="text-link" href="#/schedule" id="homeScheduleSeeAll">Lihat Semua <i data-lucide="arrow-up-right"></i></a>
          </div>
          <div id="homeTodaySchedules" class="home-schedule-list" aria-live="polite"></div>
        </section>

        <div class="home-grid">
          <section class="content-section" aria-labelledby="todayTasksTitle">
            <div class="section-heading">
              <div><p class="eyebrow">Fokus</p><h2 id="todayTasksTitle">Tugas hari ini</h2></div>
              <a class="text-link" href="#/tasks">Semua tugas <i data-lucide="arrow-up-right"></i></a>
            </div>
            <div id="homeTodayTasks" class="task-list compact-list"></div>
          </section>

          <section class="content-section nearest-section" aria-labelledby="nearestTitle">
            <p class="eyebrow">Berikutnya</p>
            <h2 id="nearestTitle">Deadline terdekat</h2>
            <div id="nearestDeadline" class="nearest-content"></div>
          </section>
        </div>
      </section>
`;
