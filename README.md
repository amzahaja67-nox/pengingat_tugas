# Taskly — Pengingat Tugas

**Taskly (Pengingat Tugas)** adalah aplikasi web *Single Page Application* (SPA) untuk mengelola tugas kuliah, jadwal perkuliahan, pengingat kelas, kalender deadline, progres belajar, dan arsip semester akademik dalam satu antarmuka yang modern, hangat, dan responsif.

Aplikasi dibangun menggunakan **HTML, CSS, dan JavaScript murni (tanpa build step)** dengan struktur file modular yang dapat langsung dibuka melalui `file://` (klik ganda `index.html`) maupun dijalankan melalui server statis seperti VS Code Live Server dan GitHub Pages.

---

## Fitur Utama

### 1. Beranda (`#/home`)
- Ringkasan jumlah tugas (**Semua**, **Aktif**, **Selesai**) beserta *progress bar* penyelesaian.
- Kartu **Jadwal Kuliah Hari Ini** yang menampilkan hingga 3 sesi perkuliahan terdekat secara *real-time* (nama mata kuliah, jam, dosen, ruangan, dan status kelas) lengkap dengan tautan **Lihat Semua** ke halaman Jadwal.
- Daftar **Tugas Hari Ini** dan kartu **Deadline Terdekat** untuk membantu menentukan prioritas harian.

### 2. Manajemen Tugas (`#/tasks`)
- Tambah, edit, hapus, dan tandai tugas selesai dengan umpan balik *toast* dan animasi halus.
- Setiap tugas terhubung dengan **Manajemen Mata Kuliah** melalui relasi `subjectId`, dilengkapi catatan opsional, 4 tingkat prioritas (*Rendah*, *Sedang*, *Tinggi*, *Mendesak*), serta **Custom Date Picker** dan **iOS-style Time Picker**.
- Pencarian *real-time*, filter mata kuliah, serta filter status (**Semua**, **Hari ini**, **Mendatang**, **Selesai**, dan pengelompokan **Per mata kuliah**).
- Penanda visual strip kiri `4px` pada kartu tugas: merah (*terlambat*), kuning (*hari ini*), dan hijau (*selesai* dengan tampilan pudar serta coretan halus pada judul).
- Mendukung gestur *swipe* (mobile) dan menu konteks cepat untuk edit, selesaikan, atau hapus tugas.

### 3. Jadwal Perkuliahan (`#/schedule`)
- Dua mode tampilan: **Harian** dan **Mingguan** (*grid* jadwal per hari dalam satu minggu).
- Banner **Jadwal Berikutnya** dengan hitung mundur otomatis dan lompatan cepat ke hari terkait.
- Indikator status perkuliahan *real-time*: *Sedang berlangsung*, *Jadwal berikutnya*, *Mendatang*, *Selesai*, serta kondisi khusus (*Online*, *Pengganti*, *Libur*).
- Navigasi mudah antarhari, antarminggu, dan tombol kembali ke **Hari ini**.

### 4. Kalender (`#/calendar`)
- Kalender bulanan interaktif dengan sorotan tanggal hari ini dan titik indikator berwarna aksen pada tanggal yang memiliki deadline tugas.
- Memilih tanggal langsung menampilkan seluruh agenda tugas pada tanggal tersebut.

### 5. Progress (`#/progress`)
- *Progress ring* animatif yang menunjukkan persentase penyelesaian tugas pada semester aktif.
- Ringkasan statistik (*Semua tugas*, *Sedang dikerjakan*, *Selesai*) dan distribusi progres per mata kuliah.

### 6. Setelan (`#/settings`) — *Hybrid Nested Settings*
Halaman Setelan dibagi menjadi akses cepat di halaman utama dan sub-halaman manajemen akademik (dilengkapi tombol **← Kembali ke Setelan**, *breadcrumb*, tombol `Escape`, serta reset otomatis saat mengetuk tab **Setelan**):
- **Tema Aplikasi** *(akses langsung)*: Pilihan mode **Terang** dan **Gelap** (juga mendukung `prefers-color-scheme: dark`).
- **Pengingat Jadwal Perkuliahan** *(akses langsung)*:
  - Pengingat otomatis **15 menit**, **30 menit**, atau **1 jam** sebelum kuliah dimulai.
  - Menggunakan notifikasi kartu melayang di dalam aplikasi serta dukungan opsional **Web Notification API** (notifikasi browser).
  - Mencegah notifikasi ganda untuk sesi yang sama, otomatis diperbarui saat jadwal diubah, dan tidak memicu pengingat untuk jadwal yang dibatalkan/libur.
- **Manajemen Semester Akademik** *(sub-halaman)*:
  - Mengatur semester aktif, tahun akademik, dan periode (*Ganjil*, *Genap*, *Pendek*).
  - Membuat semester baru dan mengarsipkan semester sebelumnya **tanpa menghapus** riwayat tugas, mata kuliah, maupun jadwal lama.
  - Tombol **Lihat Data** untuk langsung meninjau data perkuliahan pada semester tertentu.
- **Manajemen Mata Kuliah** *(sub-halaman)*:
  - CRUD lengkap: nama mata kuliah, kode mata kuliah, nama dosen, dan 8 pilihan warna identitas lengkap dengan pratinjau langsung.
  - Pencarian cepat serta dialog penanganan aman saat menghapus mata kuliah yang masih terhubung dengan tugas (opsi memindahkan tugas ke mata kuliah lain).
- **Manajemen Jadwal Perkuliahan** *(sub-halaman)*:
  - CRUD jadwal terhubung dengan `subjectId` mata kuliah, filter per hari, jadwal berulang mingguan atau sekali jalan (tanggal tertentu).
  - Fitur **Duplikasi Jadwal** ke slot waktu bebas bentrok, **Perubahan Jadwal Sementara** (*temporary override* untuk pindah jam/ruang/online/libur pada tanggal tertentu), dan **Deteksi Bentrok Jadwal** otomatis terisolasi per semester aktif.
  - Bar **Cakupan Data Semester** untuk meninjau mata kuliah dan jadwal di semester aktif maupun arsip semester sebelumnya.
- **Cadangan & Pulihkan Data** *(sub-halaman)*:
  - Ekspor seluruh data (semester, mata kuliah, jadwal, tugas, tema, dan preferensi pengingat) ke file `.json`, salin sebagai kode backup, atau bagikan langsung dari HP (*Web Share API*).
  - Pulihkan data dari file `.json` atau kode teks dengan validasi otomatis, pratinjau isi backup, pilihan mode **Ganti semua data** maupun **Gabung data**, serta catatan waktu backup terakhir.

### 7. Pull-to-Refresh & Responsivitas
- Fitur **Pull-to-Refresh** bekerja di perangkat Android (*touch*) maupun browser desktop (*mouse drag*) dari posisi scroll paling atas untuk memuat ulang seluruh data aplikasi dari `localStorage` tanpa *reload* halaman penuh.
- Dilengkapi proteksi anti-konflik dengan scroll normal, gestur horizontal, dialog terbuka, serta kunci pencegahan refresh berulang secara bersamaan.
- Tampilan responsif dari layar ponsel kecil (`320px`) hingga desktop lebar (`1280px+`), dengan modal desktop yang otomatis beradaptasi menjadi *bottom sheet* di layar mobile.

---

## Struktur Proyek

```text
Pengingat tugas/
├── index.html                        # Kerangka utama SPA, topbar Taskly, bottom-nav & pemuat aset
├── README.md                         # Dokumentasi proyek
├── Image/
│   └── favicon.png                   # Ikon aplikasi (lampu) & favicon
├── views/                            # Template HTML modular (kompatibel file:// & server)
│   ├── mount.js                      # Merakit seluruh template halaman & modal ke DOM saat boot
│   ├── pages/
│   │   ├── home.js                   # Halaman Beranda
│   │   ├── tasks.js                  # Halaman Tugas
│   │   ├── schedule.js               # Halaman Jadwal Perkuliahan
│   │   ├── calendar.js               # Halaman Kalender
│   │   ├── progress.js               # Halaman Progress
│   │   └── settings.js               # Halaman Setelan & sub-halaman akademik
│   └── modals/
│       ├── task-modals.js            # Modal tugas, pemilih/filter mata kuliah & konfirmasi hapus
│       ├── picker-modals.js          # Custom Date Picker & iOS Time Picker
│       └── academic-modals.js        # Modal CRUD mata kuliah, jadwal & semester
├── css/                              # Stylesheet modular berbasis CSS Variables
│   ├── base.css                      # Token warna :root, tipografi, dark mode & reset dasar
│   ├── layout.css                    # App shell, wordmark Taskly, PTR indicator, skeleton & bottom-nav
│   ├── components.css                # Tombol, input, select, filter chip, switch, popover, toast & keyframes
│   ├── modals.css                    # Dialog, bottom sheet, picker & alert konfirmasi
│   ├── responsive.css                # Transisi tema, breakpoint responsif & prefers-reduced-motion
│   └── pages/
│       ├── home.css                  # Gaya halaman Beranda
│       ├── tasks.css                 # Gaya daftar tugas & strip status
│       ├── schedule.css              # Gaya jadwal harian & mingguan
│       ├── calendar.css              # Gaya kalender bulanan
│       ├── progress.css              # Gaya progress ring & statistik
│       └── settings.css              # Gaya halaman Setelan & nested sub-halaman
└── js/                               # Logika aplikasi terpisah berdasarkan peran & fitur
    ├── utils.js                      # Helper tanggal/waktu, cache ikon Lucide, animasi angka, tema & toast
    ├── state.js                      # Konstanta, data bawaan, state global, referensi DOM & formatter
    ├── storage.js                    # Normalisasi, migrasi, localStorage, memoized index & refreshAppData
    ├── ui-controls.js                # Pengontrol dialog, bottom sheet, popover, date/time/subject picker
    ├── ptr.js                        # Pengontrol Pull-to-Refresh (touch & desktop mouse)
    ├── main.js                       # Hash routing, event binding & inisialisasi aplikasi
    └── features/
        ├── tasks.js                  # CRUD tugas, filter & render Beranda/Tugas/Kalender/Progress
        ├── subjects.js               # CRUD Manajemen Mata Kuliah
        ├── schedules.js              # Logika jadwal, deteksi bentrok & render halaman Jadwal
        ├── reminders.js              # Mesin pengingat jadwal perkuliahan & notifikasi browser
        ├── semesters.js              # Manajemen Semester Akademik & navigasi sub-halaman Setelan
        └── backup.js                 # Fitur Cadangan & Pulihkan Data (Export/Import .json, Replace & Merge)
```

---

## Penyimpanan Data & Relasi

Seluruh data disimpan secara lokal di browser menggunakan `localStorage`, sehingga tetap aman ketika tab atau aplikasi ditutup:

| Kunci `localStorage` | Fungsi |
| --- | --- |
| `azkaSemestersVanilla` | Daftar semester akademik dan ID semester aktif saat ini. |
| `azkaSubjectsVanilla` | Daftar mata kuliah (`id`, `name`, `code`, `lecturer`, `color`, `semesterId`). |
| `azkaTasksVanilla` | Daftar tugas (`id`, `text`, `description`, `subjectId`, `subject`, `priority`, `deadline`, `deadlineTime`, `completed`, `semesterId`). |
| `azkaSchedulesVanilla` | Daftar jadwal kuliah termasuk jadwal rutin, sekali jalan, dan perubahan sementara (`subjectId`, `semesterId`). |
| `azkaThemePreference` | Preferensi tema pengguna (`light` atau `dark`). |
| `azkaScheduleReminderPrefs` | Status aktif pengingat kuliah dan jeda waktu pengingat (`15`, `30`, atau `60` menit). |
| `azkaSentScheduleReminders` | Riwayat pengingat yang sudah terkirim (`id\|tanggal\|jamMulai`) untuk mencegah notifikasi ganda. |
| `azkaLastBackupMeta` | Waktu dan ringkasan pencadangan data terakhir pengguna. |

- **Isolasi & Arsip Semester**: Setiap mata kuliah, jadwal, dan tugas ditandai dengan `semesterId`. Pergantian atau pengarsipan semester tidak menghapus data semester sebelumnya.
- **Kompatibilitas Data Lama**: Data versi lama (misalnya daftar mata kuliah berbentuk teks biasa atau tugas tanpa `subjectId`/`semesterId`) dimigrasikan secara otomatis dan aman saat aplikasi dimuat.

---

## Teknologi & Sistem Desain

- **Core**: Vanilla HTML5, CSS3 (CSS Variables di `:root`), JavaScript ES6+ — tanpa framework dan tanpa *build step*.
- **Tipografi**: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) (UI utama), [Outfit](https://fonts.google.com/specimen/Outfit) (wordmark *Taskly*), dengan fallback `Inter, system-ui`.
- **Ikon**: [Lucide Icons](https://lucide.dev/) dimuat via CDN dengan cache SVG internal agar ringan saat rendering ulang.
- **Palet Warna**: Indigo (`#4f46e5`) sebagai warna utama, Teal (`#14b8a6`) sebagai aksen progres & penanda kalender, latar terang (`#f7f9fc`) dan gelap (`#0f172a`).

---

## Cara Menjalankan

Aplikasi tidak membutuhkan proses instalasi paket atau kompilasi.

### 1. Buka Langsung (Tanpa Server)
Klik ganda file `index.html` untuk membukanya langsung di browser modern (Chrome, Edge, Firefox, atau Safari). Seluruh modul halaman, gaya, dan skrip dirancang agar tetap berjalan penuh melalui protokol `file://`.

### 2. Menggunakan Server Lokal / Hosting Statis
Anda juga dapat menjalankannya melalui server lokal atau meng-host langsung di GitHub Pages, Netlify, atau Vercel:
- **VS Code Live Server**: Klik kanan `index.html` → **Open with Live Server**.
- **Python**:
  ```bash
  python -m http.server 8080
  ```
- **Node.js**:
  ```bash
  npx serve .
  ```

> **Catatan**: Koneksi internet hanya diperlukan untuk memuat font (*Google Fonts*) dan ikon (*Lucide*) dari CDN. Notifikasi browser (`Web Notification API`) bekerja optimal saat aplikasi diakses melalui `localhost` atau `https://`, sementara pengingat di dalam aplikasi tetap bekerja di semua mode termasuk `file://`.

---

## Pengembang

- **GitHub**: [amzahaja67-nox](https://github.com/amzahaja67-nox)
- **Instagram**: [@hamzahazka_](https://instagram.com/hamzahazka_)
