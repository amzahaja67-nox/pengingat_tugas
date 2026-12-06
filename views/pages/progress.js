window.APP_VIEWS = window.APP_VIEWS || {};
window.APP_VIEWS.progress = `
<section class="page-view" id="page-progress" data-page="progress" aria-labelledby="progressTitle" hidden>
        <div class="page-heading">
          <div><p class="eyebrow">Konsistensi bertumbuh</p><h1 id="progressTitle">Progress</h1></div>
        </div>
        <section class="progress-overview" aria-label="Ringkasan progress">
          <div class="progress-ring" id="progressRing" role="img" aria-label="0 persen tugas selesai">
            <div class="progress-ring-inner"><strong id="ringPercent">0%</strong><span>selesai</span></div>
          </div>
          <div class="progress-overview-copy">
            <p class="eyebrow">Penyelesaian tugas</p>
            <h2 id="progressSummary">Belum ada tugas selesai</h2>
            <p id="progressDetail" class="muted-copy">Progress akan terlihat setelah tugas ditambahkan.</p>
          </div>
        </section>
        <div class="progress-stats">
          <div class="stat-tile"><span class="summary-label">Semua tugas</span><strong id="progressTotal">0</strong></div>
          <div class="stat-tile"><span class="summary-label">Sedang dikerjakan</span><strong id="progressPending">0</strong></div>
          <div class="stat-tile"><span class="summary-label">Selesai</span><strong id="progressCompleted">0</strong></div>
        </div>
        <section class="content-section subject-progress-section" aria-labelledby="subjectProgressTitle">
          <div class="section-heading"><div><p class="eyebrow">Distribusi</p><h2 id="subjectProgressTitle">Progress mata kuliah</h2></div></div>
          <div id="subjectStats" class="subject-stats"></div>
        </section>
      </section>
`;
