window.APP_VIEWS = window.APP_VIEWS || {};
window.APP_VIEWS.pickerModals = `
<!-- Custom Date Picker Modal / Sheet -->
  <dialog class="ui-sheet-dialog date-picker-dialog" id="datePickerDialog" aria-labelledby="datePickerTitle">
    <section class="picker-sheet ui-sheet-surface">
      <div class="sheet-handle" aria-hidden="true"></div>
      <div class="picker-heading">
        <div>
          <p class="eyebrow">Jadwal deadline</p>
          <h2 id="datePickerTitle">Pilih Tanggal</h2>
        </div>
        <button class="icon-button close-dialog" id="closeDatePicker" type="button" aria-label="Tutup pemilih tanggal"><i data-lucide="x"></i></button>
      </div>

      <div class="picker-presets" role="group" aria-label="Pilihan cepat tanggal">
        <button class="preset-chip" type="button" data-date-preset="today">Hari ini</button>
        <button class="preset-chip" type="button" data-date-preset="tomorrow">Besok</button>
        <button class="preset-chip" type="button" data-date-preset="next-week">Minggu depan</button>
        <button class="preset-chip preset-chip-clear" type="button" id="datePresetClear" hidden>Hapus</button>
      </div>

      <div class="dp-calendar">
        <div class="calendar-header">
          <h3 id="dpMonthLabel"></h3>
          <div class="calendar-arrows">
            <button class="icon-button" id="dpPrevMonth" type="button" aria-label="Bulan sebelumnya"><i data-lucide="chevron-left"></i></button>
            <button class="icon-button" id="dpNextMonth" type="button" aria-label="Bulan berikutnya"><i data-lucide="chevron-right"></i></button>
          </div>
        </div>
        <div class="calendar-weekdays" aria-hidden="true">
          <span>Sen</span><span>Sel</span><span>Rab</span><span>Kam</span><span>Jum</span><span>Sab</span><span>Min</span>
        </div>
        <div class="calendar-grid dp-grid" id="dpCalendarGrid" role="grid" aria-label="Tanggal deadline"></div>
      </div>
    </section>
  </dialog>

  <!-- Custom iOS Time Picker Modal / Sheet -->
  <dialog class="ui-sheet-dialog time-picker-dialog" id="timePickerDialog" aria-labelledby="timePickerTitle">
    <section class="picker-sheet ui-sheet-surface">
      <div class="sheet-handle" aria-hidden="true"></div>
      <div class="picker-heading">
        <div>
          <p class="eyebrow">Batas waktu</p>
          <h2 id="timePickerTitle">Pilih Jam</h2>
        </div>
        <button class="icon-button close-dialog" id="closeTimePicker" type="button" aria-label="Tutup pemilih jam"><i data-lucide="x"></i></button>
      </div>

      <div class="time-preview-pill" aria-live="polite">
        <span id="timePreviewHour">23</span>
        <span class="time-preview-colon">:</span>
        <span id="timePreviewMinute">59</span>
      </div>

      <div class="picker-presets" role="group" aria-label="Pilihan cepat jam">
        <button class="preset-chip" type="button" data-time-preset="08:00">08.00</button>
        <button class="preset-chip" type="button" data-time-preset="12:00">12.00</button>
        <button class="preset-chip" type="button" data-time-preset="17:00">17.00</button>
        <button class="preset-chip" type="button" data-time-preset="23:59">23.59</button>
      </div>

      <div class="time-wheel-frame" aria-label="Pemilih jam dan menit">
        <div class="time-wheel-highlight" aria-hidden="true"></div>
        <div class="time-wheel-col" id="hourWheel" role="listbox" aria-label="Jam"></div>
        <div class="time-wheel-divider" aria-hidden="true">:</div>
        <div class="time-wheel-col" id="minuteWheel" role="listbox" aria-label="Menit"></div>
      </div>

      <div class="form-actions">
        <button class="secondary-button" type="button" id="clearTimeInPicker">Hapus jam</button>
        <button class="primary-button" type="button" id="applyTimePicker"><i data-lucide="check"></i><span>Terapkan</span></button>
      </div>
    </section>
  </dialog>
`;
