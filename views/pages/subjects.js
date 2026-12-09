window.APP_VIEWS = window.APP_VIEWS || {};
window.APP_VIEWS.subjects = `
<section class="page-view" id="page-subjects" data-page="subjects" aria-labelledby="subjectsPageTitle" hidden>
        <div class="page-heading">
          <div>
            <p class="eyebrow" id="subjectsSemesterLabel">Semester aktif</p>
            <h1 id="subjectsPageTitle">Mata Kuliah</h1>
          </div>
          <span class="subject-count-pill" id="subjectsTotalBadge">0 mata kuliah</span>
        </div>

        <div class="subjects-page-controls">
          <label class="search-field">
            <i data-lucide="search"></i>
            <input id="subjectsPageSearch" type="search" placeholder="Cari mata kuliah, kode, atau dosen..." autocomplete="off" aria-label="Cari mata kuliah">
            <button class="field-clear" id="clearSubjectsPageSearch" type="button" aria-label="Hapus pencarian mata kuliah" hidden><i data-lucide="x"></i></button>
          </label>
        </div>

        <div id="subjectsCardGrid" class="subjects-card-grid" aria-live="polite"></div>

        <p class="subjects-manage-hint">
          <span>Ingin menambah atau mengubah mata kuliah?</span>
          <a class="text-link subjects-manage-link" href="#/settings/subjects">Kelola di Setelan <i data-lucide="arrow-up-right"></i></a>
        </p>
      </section>
`;
