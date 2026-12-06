window.APP_VIEWS = window.APP_VIEWS || {};
window.APP_VIEWS.calendar = `
<section class="page-view" id="page-calendar" data-page="calendar" aria-labelledby="calendarTitle" hidden>
        <div class="page-heading">
          <div><p class="eyebrow">Rencana waktu</p><h1 id="calendarTitle">Kalender</h1></div>
          <button class="secondary-button calendar-add" type="button" data-open-task><i data-lucide="plus"></i><span>Tugas</span></button>
        </div>
        <section class="calendar-panel" aria-label="Kalender bulanan">
          <div class="calendar-header">
            <h2 id="calendarMonthLabel"></h2>
            <div class="calendar-arrows">
              <button class="icon-button" id="previousMonth" type="button" aria-label="Bulan sebelumnya"><i data-lucide="chevron-left"></i></button>
              <button class="icon-button" id="nextMonth" type="button" aria-label="Bulan berikutnya"><i data-lucide="chevron-right"></i></button>
            </div>
          </div>
          <div class="calendar-weekdays" aria-hidden="true">
            <span>Sen</span><span>Sel</span><span>Rab</span><span>Kam</span><span>Jum</span><span>Sab</span><span>Min</span>
          </div>
          <div class="calendar-grid" id="calendarGrid" role="group" aria-label="Pilih tanggal"></div>
        </section>
        <section class="content-section calendar-day-section" aria-labelledby="selectedDateTitle">
          <div class="section-heading">
            <div><p class="eyebrow">Agenda</p><h2 id="selectedDateTitle">Tugas pada tanggal ini</h2></div>
            <span class="task-total" id="calendarTaskCount">0 tugas</span>
          </div>
          <div id="calendarTasks" class="task-list"></div>
        </section>
      </section>
`;
