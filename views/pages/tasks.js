window.APP_VIEWS = window.APP_VIEWS || {};
window.APP_VIEWS.tasks = `
<section class="page-view" id="page-tasks" data-page="tasks" aria-labelledby="tasksTitle" hidden>
        <div class="page-heading">
          <div><p class="eyebrow">Kelola semua</p><h1 id="tasksTitle">Tugas</h1></div>
          <button class="primary-button" type="button" data-open-task><i data-lucide="plus"></i><span>Tugas baru</span></button>
        </div>

        <div class="task-controls">
          <label class="search-field">
            <i data-lucide="search"></i>
            <input id="taskSearch" type="search" placeholder="Cari tugas..." autocomplete="off" aria-label="Cari tugas">
            <button class="field-clear" id="clearTaskSearch" type="button" aria-label="Hapus pencarian" hidden><i data-lucide="x"></i></button>
          </label>
          <div class="custom-select-wrap">
            <button
              class="form-control select-trigger"
              id="subjectFilterTrigger"
              type="button"
              aria-label="Filter mata kuliah"
              aria-haspopup="listbox"
              aria-expanded="false"
            >
              <span class="select-trigger-label" id="subjectFilterLabel">Semua mata kuliah</span>
              <i class="select-trigger-icon" data-lucide="chevrons-up-down"></i>
            </button>
          </div>
        </div>
        <div class="task-toolbar">
          <div class="filter-chips" role="group" aria-label="Filter status tugas">
            <button class="filter-chip is-active" type="button" aria-pressed="true" data-filter="all">Semua</button>
            <button class="filter-chip" type="button" aria-pressed="false" data-filter="today">Hari ini</button>
            <button class="filter-chip" type="button" aria-pressed="false" data-filter="upcoming">Mendatang</button>
            <button class="filter-chip" type="button" aria-pressed="false" data-filter="completed">Selesai</button>
            <button class="filter-chip" type="button" aria-pressed="false" data-filter="by-subject">Per mata kuliah</button>
          </div>
          <span class="task-total" id="visibleTaskCount">0 tugas</span>
        </div>
        <div id="taskListContainer" class="task-list" aria-live="polite"></div>
      </section>
`;
