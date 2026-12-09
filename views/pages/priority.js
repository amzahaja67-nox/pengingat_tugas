window.APP_VIEWS = window.APP_VIEWS || {};
window.APP_VIEWS.priority = `
<section class="page-view" id="page-priority" data-page="priority" aria-labelledby="priorityTitle" hidden>
        <div class="page-heading">
          <div>
            <p class="eyebrow">Fokus urgensi</p>
            <h1 id="priorityTitle">Prioritas Tugas</h1>
          </div>
          <button class="primary-button" type="button" data-open-task>
            <i data-lucide="plus"></i><span>Tugas baru</span>
          </button>
        </div>

        <div class="priority-summary-grid" id="prioritySummaryGrid" role="group" aria-label="Ringkasan dan filter prioritas">
          <button class="priority-stat-card priority-stat-card--urgent" type="button" data-priority-level="urgent" aria-pressed="false">
            <span class="priority-stat-top">
              <span class="priority-stat-dot" aria-hidden="true"></span>
              <span class="priority-stat-label">Mendesak</span>
            </span>
            <strong class="priority-stat-value" id="priorityCountUrgent">0</strong>
          </button>
          <button class="priority-stat-card priority-stat-card--high" type="button" data-priority-level="high" aria-pressed="false">
            <span class="priority-stat-top">
              <span class="priority-stat-dot" aria-hidden="true"></span>
              <span class="priority-stat-label">Tinggi</span>
            </span>
            <strong class="priority-stat-value" id="priorityCountHigh">0</strong>
          </button>
          <button class="priority-stat-card priority-stat-card--medium" type="button" data-priority-level="medium" aria-pressed="false">
            <span class="priority-stat-top">
              <span class="priority-stat-dot" aria-hidden="true"></span>
              <span class="priority-stat-label">Sedang</span>
            </span>
            <strong class="priority-stat-value" id="priorityCountMedium">0</strong>
          </button>
          <button class="priority-stat-card priority-stat-card--low" type="button" data-priority-level="low" aria-pressed="false">
            <span class="priority-stat-top">
              <span class="priority-stat-dot" aria-hidden="true"></span>
              <span class="priority-stat-label">Rendah</span>
            </span>
            <strong class="priority-stat-value" id="priorityCountLow">0</strong>
          </button>
        </div>

        <div class="task-toolbar">
          <div class="filter-chips" id="priorityFilterChips" role="group" aria-label="Filter tingkat prioritas">
            <button class="filter-chip is-active" type="button" aria-pressed="true" data-priority-filter="all">Semua aktif</button>
            <button class="filter-chip" type="button" aria-pressed="false" data-priority-filter="urgent">Mendesak</button>
            <button class="filter-chip" type="button" aria-pressed="false" data-priority-filter="high">Tinggi</button>
            <button class="filter-chip" type="button" aria-pressed="false" data-priority-filter="medium">Sedang</button>
            <button class="filter-chip" type="button" aria-pressed="false" data-priority-filter="low">Rendah</button>
          </div>
          <span class="task-total" id="priorityVisibleCount">0 tugas</span>
        </div>

        <div id="priorityTaskList" class="task-list" aria-live="polite"></div>
      </section>
`;
