window.APP_VIEWS = window.APP_VIEWS || {};
window.APP_VIEWS.schedule = `
<section class="page-view" id="page-schedule" data-page="schedule" aria-labelledby="scheduleTitle" hidden>
        <div class="page-heading schedule-page-heading">
          <div>
            <p class="eyebrow" id="scheduleSemesterLabel">Semester Aktif</p>
            <h1 id="scheduleTitle">Jadwal Perkuliahan</h1>
          </div>
          <div class="schedule-view-switch" role="tablist" aria-label="Mode tampilan jadwal">
            <button class="schedule-view-tab is-active" type="button" role="tab" aria-selected="true" data-schedule-view="daily">Harian</button>
            <button class="schedule-view-tab" type="button" role="tab" aria-selected="false" data-schedule-view="weekly">Mingguan</button>
          </div>
        </div>

        <section class="schedule-next-card" id="scheduleNextCard" aria-label="Jadwal perkuliahan berikutnya"></section>

        <section class="schedule-nav-panel" aria-label="Navigasi hari dan minggu">
          <div class="schedule-week-bar">
            <div class="schedule-week-copy">
              <div class="schedule-week-title-row">
                <h2 id="scheduleRangeLabel">Minggu ini</h2>
                <span class="schedule-week-badge" id="scheduleWeekBadge">Minggu ini</span>
              </div>
              <p class="muted-copy" id="scheduleRangeSubtitle">Pilih hari atau geser antar minggu</p>
            </div>
            <div class="schedule-nav-controls">
              <button class="secondary-button compact-button schedule-today-btn" id="scheduleTodayBtn" type="button" hidden>Hari ini</button>
              <div class="calendar-arrows">
                <button class="icon-button" id="schedulePrevWeek" type="button" aria-label="Minggu sebelumnya"><i data-lucide="chevron-left"></i></button>
                <button class="icon-button" id="scheduleNextWeek" type="button" aria-label="Minggu berikutnya"><i data-lucide="chevron-right"></i></button>
              </div>
            </div>
          </div>
          <div class="schedule-day-strip" id="scheduleDayStrip" role="tablist" aria-label="Pilih hari perkuliahan"></div>
        </section>

        <section class="content-section schedule-daily-section" id="scheduleDailySection" aria-labelledby="scheduleDayHeading">
          <div class="section-heading">
            <div>
              <p class="eyebrow">Agenda kuliah</p>
              <h2 id="scheduleDayHeading">Jadwal hari ini</h2>
            </div>
            <div class="schedule-day-nav">
              <span class="task-total" id="scheduleDayCount">0 kelas</span>
              <div class="calendar-arrows">
                <button class="icon-button schedule-mini-arrow" id="schedulePrevDay" type="button" aria-label="Hari sebelumnya"><i data-lucide="chevron-left"></i></button>
                <button class="icon-button schedule-mini-arrow" id="scheduleNextDay" type="button" aria-label="Hari berikutnya"><i data-lucide="chevron-right"></i></button>
              </div>
            </div>
          </div>
          <div class="schedule-list" id="scheduleDailyList" aria-live="polite"></div>
        </section>

        <section class="content-section schedule-weekly-section" id="scheduleWeeklySection" aria-labelledby="scheduleWeeklyHeading" hidden>
          <div class="section-heading">
            <div>
              <p class="eyebrow">Ringkasan mingguan</p>
              <h2 id="scheduleWeeklyHeading">Semua kelas minggu ini</h2>
            </div>
            <span class="task-total" id="scheduleWeeklyCount">0 kelas</span>
          </div>
          <div class="schedule-week-grid" id="scheduleWeeklyGrid" aria-live="polite"></div>
        </section>
      </section>
`;
