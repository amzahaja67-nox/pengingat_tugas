window.APP_VIEWS = window.APP_VIEWS || {};
window.APP_VIEWS.archive = `
<section class="page-view" id="page-archive" data-page="archive" aria-labelledby="archiveTitle" hidden>
        <div class="page-heading">
          <div>
            <p class="eyebrow">Riwayat & arsip</p>
            <h1 id="archiveTitle">Arsip Tugas</h1>
          </div>
          <span class="subject-count-pill" id="archiveTotalBadge">0 terarsip</span>
        </div>

        <section class="archive-summary-bar" aria-label="Ringkasan arsip tugas">
          <div class="archive-summary-item">
            <span class="archive-summary-icon archive-summary-icon--emerald" aria-hidden="true"><i data-lucide="check-circle-2"></i></span>
            <div class="archive-summary-copy">
              <span class="summary-label">Selesai (Semester Aktif)</span>
              <strong class="archive-summary-value" id="archiveActiveDoneCount">0</strong>
            </div>
          </div>
          <div class="archive-summary-divider" aria-hidden="true"></div>
          <div class="archive-summary-item">
            <span class="archive-summary-icon archive-summary-icon--amber" aria-hidden="true"><i data-lucide="archive"></i></span>
            <div class="archive-summary-copy">
              <span class="summary-label">Semester Diarsipkan</span>
              <strong class="archive-summary-value" id="archivePastSemCount">0</strong>
            </div>
          </div>
        </section>

        <div class="archive-controls">
          <label class="search-field">
            <i data-lucide="search"></i>
            <input id="archiveSearch" type="search" placeholder="Cari tugas di arsip..." autocomplete="off" aria-label="Cari tugas di arsip">
            <button class="field-clear" id="clearArchiveSearch" type="button" aria-label="Hapus pencarian arsip" hidden><i data-lucide="x"></i></button>
          </label>
        </div>

        <div class="task-toolbar">
          <div class="filter-chips" id="archiveFilterChips" role="group" aria-label="Filter sumber arsip">
            <button class="filter-chip is-active" type="button" aria-pressed="true" data-archive-filter="all">Semua arsip</button>
            <button class="filter-chip" type="button" aria-pressed="false" data-archive-filter="active-completed">Semester aktif</button>
            <button class="filter-chip" type="button" aria-pressed="false" data-archive-filter="past-semesters">Semester lalu</button>
          </div>
          <span class="task-total" id="archiveVisibleCount">0 tugas</span>
        </div>

        <div id="archiveTaskList" class="task-list" aria-live="polite"></div>
      </section>
`;
