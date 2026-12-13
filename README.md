# Glyph

Glyph adalah platform belajar interaktif untuk algoritma graf dan automata. Subtema: **STEM**.

Pelajar mengikuti peta belajar lima topik (BFS, DFS, Dijkstra, Prim, DFA). Setiap topik berisi pelajaran dengan simulasi langkah demi langkah, lab hitung tempat pelajar menjalankan algoritma dengan tangan, latihan prediksi langkah, studi kasus dari kehidupan sehari-hari, dan tantangan kode. Ada juga **Battle**: versi Glyph dari CSS Battle, tempat dua pemain berduel langsung merancang graf atau DFA sampai hasil mesinnya sama dengan target. XP, lencana, skor battle, dan peringkat tersimpan di akun.

Satu mesin murni di `shared/` menghasilkan daftar `StepSnapshot` beku. Mesin yang sama dipakai untuk memutar simulasi, membuat soal latihan, memeriksa studi kasus, menjadi kunci jawaban tantangan kode, dan menilai ulang jawaban di server.

## Latar belakang

Algoritma graf dan automata adalah materi inti informatika, tetapi biasanya diajarkan lewat slide statis dan pseudocode. Pelajar bisa menghafal langkah BFS atau Dijkstra tanpa pernah menjalankannya sendiri, sehingga sulit melihat kapan dan mengapa algoritma itu dipakai. Materi interaktif berbahasa Indonesia untuk topik ini juga belum banyak.

Glyph membuat pelajar menjadi algoritmanya: memilih simpul berikutnya, menghitung jarak, memecahkan masalah sehari-hari di peta, merancang graf atau DFA sendiri, lalu mendapat umpan balik dari mesin yang sama dengan yang menjalankan simulasi.

## Tech stack

- **Nuxt 4** (Vue 3, TypeScript) untuk halaman SSR dan rute server Nitro
- **Tailwind CSS 4** untuk gaya, dengan token warna di `app/assets/css/main.css`
- **Drizzle ORM** di atas SQLite lokal atau **Turso** (libSQL) di produksi
- **nuxt-auth-utils** untuk sesi cookie tersegel dan hash kata sandi scrypt
- **Vitest**, **ESLint** (`@nuxt/eslint`), dan **vue-tsc** untuk tes, lint, dan pemeriksaan tipe

## Fitur

- **Landing page** (`/`): dibuka seperti layar game piksel, dengan maskot melompat antar simpul dan kotak dialog berisi judul dan empat pilihan jawaban. Setelah itu ada satu soal Dijkstra sungguhan, perbandingan BFS dan DFS yang bisa diputar pada labirin yang sama, studi kasus angkot yang bisa langsung dikerjakan, tiga battle pilihan, jalur BFS yang asli dari peta belajar, urutan kelima topik, dan cara Glyph menilai.
- **Peta belajar** (`/belajar`): lima topik, masing-masing dua pelajaran, satu lab hitung, satu latihan, satu studi kasus, dan satu tantangan, lengkap dengan ilustrasi piksel, progres, dan lencana.
- **Pelajaran**: materi singkat berbahasa Indonesia dengan pseudocode dan demo simulasi yang bisa diputar.
- **Lab hitung**: pelajar menjadi algoritmanya. Ia memilih simpul (lewat tombol atau langsung di graf) yang diambil dari antrean, menentukan ke mana DFS bergerak atau mundur, menghitung `dist[v]` atau `key[v]` setelah relaksasi, atau menentukan state DFA berikutnya. Setiap jawaban dicek mesin, salah pertama memberi petunjuk, salah kedua menampilkan jawaban dan alasannya. Lulus jika minimal 80% langkah benar pada percobaan pertama.
- **Latihan prediksi langkah**: lima soal acak per percobaan, dibuat dari graf dan DFA acak, misalnya "simpul mana yang ditetapkan berikutnya?", "berapa dist[C] setelah relaksasi?", atau "berapa total bobot pohon merentang minimum?". Soal urutan BFS memakai urutan DFS sebagai pengecoh, dan sebaliknya. Lulus jika benar minimal 4.
- **Studi kasus** (`/kasus`): satu masalah nyata per topik. Pelajar menyusun rute angkot dengan pindah paling sedikit di Bandung (BFS), menandai titik yang masih menyala setelah badai memutus kabel listrik (DFS), mencari rute kurir tercepat saat jalan utama macet (Dijkstra), memasang kabel internet desa dengan biaya termurah (Prim), dan menebak urutan koin yang diterima mesin minuman (DFA). Pelajar mengerjakannya langsung di peta, mendapat umpan balik tanpa bocoran jawaban (misalnya "rutemu 40 menit, padahal ada rute 26 menit"), lalu bisa memutar mesin algoritmanya pada peta yang sama.
- **Duel langsung** (`/battle`, `/duel/:kode`): dua pemain bertanding real-time pada target yang sama. "Cari lawan" memasangkan pemain dengan orang yang sedang menunggu, atau pemain membuat room privat dan membagikan kode 5 huruf. Setelah hitung mundur 5 detik, battle acak terbuka dan timer berjalan 3, 5, atau 7 menit sesuai tingkat kesulitan. Selama duel, setiap pemain melihat skor terbaik lawan dan progres pratinjau lawan saat mengetik, tetapi tidak melihat rancangannya. Skor tertinggi saat waktu habis menang, skor sama dimenangkan yang lebih dulu mengirim, dan skor 1000 langsung mengakhiri duel. Setelah selesai, rancangan kedua pemain dibuka dan siapa pun bisa menantang ulang dengan battle baru. Sinkronisasi memakai polling 1,5 detik ke server, jadi tetap jalan di Vercel serverless tanpa WebSocket.
- **Latihan battle** (`/battle/:id`): sembilan target seperti CSS Battle. Yang ditulis pemain bukan CSS, melainkan graf atau DFA dengan format simulator. Mesin menjalankan rancangan itu setiap kali pemain mengetik, lalu hasilnya dibandingkan dengan target secara berdampingan: urutan kunjungan dan nilai (jumlah naik angkot, menit, kedalaman, atau key Prim) untuk battle graf, atau tabel diterima/ditolak untuk battle DFA. Titik atau string yang beda ditandai merah, dan DFA menampilkan contoh string yang masih salah. Skor 1000 berarti cocok 100% dengan ukuran (jumlah sisi atau transisi) sekecil par. Cocok 100% bernilai 600 ditambah bonus ukuran sampai 400, dan sebelum cocok penuh skor maksimal 400. Setiap battle punya papan skor; skor sama diurutkan menurut siapa yang lebih dulu mengirim, dan solusi pemain lain baru terbuka setelah pemain sendiri cocok 100%.
- **Tantangan kode**: pelajar menulis fungsi JavaScript (urutan BFS dan DFS, jarak Dijkstra, bobot MST dengan Prim, simulasi DFA) yang diuji pada empat kasus acak.
- **Akun** (`/akun`): keluar dari sesi atau menghapus akun beserta seluruh XP dan progres.
- **Syarat Layanan** (`/syarat`) dan **Kebijakan Privasi** (`/privasi`) yang menjelaskan data yang benar-benar disimpan.
- **Akun, XP, dan peringkat**: setiap langkah memberi XP sekali (pelajaran 10, lab hitung 40, latihan 30, studi kasus 40, tantangan 50, battle yang cocok 100% 30). Perolehan XP muncul sebagai notifikasi singkat.
- **Simulator bebas**: BFS, DFS, Dijkstra, Prim, dan DFA dengan masukan sendiri, kontrol putar, kecepatan, penggeser langkah, dan riwayat langkah. Klik simpul pada graf untuk menjadikannya simpul awal.
- **Metadata dan SEO**: setiap halaman punya judul, deskripsi, canonical URL, `og:url`, dan gambar pratinjau piksel (`public/pixel/og.png`). Halaman pribadi (masuk, akun, room duel) memakai `noindex`. `/sitemap.xml` dibuat dari katalog sehingga setiap pelajaran, lab, latihan, studi kasus, tantangan, dan battle baru langsung terdaftar, `/robots.txt` menutup API dan halaman pribadi, dan landing page memuat data terstruktur JSON-LD (`WebSite` dan `Course` untuk kelima topik).

## Gaya visual dan animasi

- Maskot punya sembilan frame (diam, senang, berpikir, malu, dua frame melambai, berkedip, dua frame bersorak). Saat diam ia berkedip dua kali, lalu diam. Di halaman masuk dan daftar, maskot melambai saat halaman dibuka, menutup mata saat kata sandi diketik, dan terlihat bingung saat ada kesalahan. Saat lab, latihan, atau tantangan lulus, maskot bersorak dengan ledakan piksel.
- Landing page dibuka dengan adegan piksel: maskot melompat dari simpul ke simpul, dan setiap simpul yang dikunjungi menyala. Adegan ini berulang terus, dengan tombol jeda di pojoknya.
- Ilustrasi tiap topik menceritakan algoritmanya: BFS mengisi graf lapis demi lapis sambil antreannya bergeser, DFS menelusuri cabang sambil tumpukannya naik turun, Dijkstra memperbaiki jarak T dari 9 menjadi 6 lewat jalur yang lebih murah, kabel Prim tersambung satu per satu, dan DFA berpindah state sambil membaca pita sampai diterima. Simpul memakai warna yang sama dengan legenda graf di aplikasi. Setiap ilustrasi diputar sekali saat muncul (kurang dari 5 detik), lalu berhenti di gambar utuhnya. Arahkan kursor ke ilustrasi untuk memutarnya lagi.
- Semua pixel art digambar dengan palet yang sama dengan antarmuka. Animasi berupa sprite strip di dalam `<img>` yang digeser oleh satu keyframe CSS dengan `steps()`, jadi tidak ada JavaScript atau akses DOM untuk animasi.
- Logo adalah wajah maskot dalam 12×12 piksel (`app/components/ui/GlyphLogo.vue`). Peta piksel yang sama dipakai untuk `favicon.svg`, `favicon.ico`, dan `apple-touch-icon.png`.
- Animasi hanya muncul saat keadaan berubah: simpul aktif membesar sekali, sisi yang dilalui tergambar sesuai arah, head pita bergeser, maskot melompat saat bereaksi, input bergetar saat jawaban salah, dan halaman berganti dengan transisi pendek.
- Semua animasi dimatikan untuk pengguna dengan `prefers-reduced-motion`. Animasi berulang berhenti di frame pertamanya, yang digambar sebagai gambar utuh.

## Keamanan penilaian

- Kode pelajar hanya berjalan di browser, di dalam Web Worker dengan batas waktu 2 detik.
- Server tidak pernah menjalankan kode pelajar. Server membuat ulang kasus uji dari seed dan membandingkan hasil yang dikirim dengan jawaban mesin.
- Skor latihan dan jumlah kesalahan lab juga dihitung ulang di server dari seed dan jawaban, bukan dipercaya dari browser. Jawaban studi kasus diperiksa ulang di server dengan mesin yang sama, dan masukan yang bukan daftar atau terlalu panjang langsung ditolak.
- Skor battle dihitung ulang di server dengan menjalankan mesin pada teks rancangan (validator yang sama, maksimal 1000 karakter). Tidak ada kode pemain yang dijalankan, jadi skor dan ukurannya tidak bisa dipalsukan. Hanya skor terbaik per pemain yang disimpan.
- Waktu duel dihitung dengan jam server. Kiriman di luar waktu duel ditolak, battle disembunyikan sampai hitung mundur, dan rancangan lawan baru dikirim ke browser setelah duel selesai. Kursi lawan diambil dengan update bersyarat, jadi dua orang yang menekan "Cari lawan" bersamaan tidak bisa masuk ke kursi yang sama. Progres ketik hanya tampilan; pemenang selalu ditentukan dari kiriman yang dinilai server.
- Kata sandi disimpan sebagai hash scrypt. Sesi memakai cookie tersegel dari `nuxt-auth-utils`.

## Menjalankan

Butuh Node.js 22.22+ atau 24.15+ (lihat `.nvmrc`).

```bash
npm install
npm run db:push
npm run dev
```

Buka `http://localhost:3000`. `npm run db:push` membuat tabel di `local.db` (SQLite lokal). Jalankan lagi setiap kali skema berubah, misalnya setelah menarik versi yang menambahkan tabel `battle_scores`, `duels`, dan `duel_entries`.

| Perintah | Kegunaan |
| --- | --- |
| `npm run build` | Build produksi ke `.output/` |
| `npm run preview` | Menjalankan hasil build |
| `npm run db:push` | Menyamakan skema database dengan `server/database/schema.ts` |
| `npm test` | Unit test mesin, latihan, studi kasus, battle, tantangan, dan validator, serta tes setiap endpoint API dengan SQLite sungguhan (Vitest) |
| `npm run lint` | ESLint `@nuxt/eslint`, ditambah batas kompleksitas, kedalaman, dan ukuran fungsi untuk `app/`, `server/`, `shared/` |
| `npm run typecheck` | Pemeriksaan tipe `vue-tsc` |

## Variabel lingkungan

Salin `.env.example` menjadi `.env`. Mode pengembangan berjalan tanpa mengisinya.

| Variabel | Kegunaan |
| --- | --- |
| `NUXT_APP_SECRET` | Rahasia sesi, minimal 32 karakter. Wajib di produksi (`openssl rand -base64 32`). |
| `NUXT_DATABASE_URL` | `file:local.db` untuk lokal, atau URL `libsql://` dari Turso. |
| `NUXT_DATABASE_AUTH_TOKEN` | Token Turso. Kosongkan untuk database lokal. |
| `NUXT_PUBLIC_SITE_URL` | Domain produksi, misalnya `https://domainmu.id`. Dipakai untuk canonical, `og:url`, sitemap, dan robots.txt. Kosongkan di lokal agar memakai alamat request. |

## Deploy gratis ke Vercel

1. Buat database gratis di [Turso](https://turso.tech), lalu catat URL dan token-nya.
2. Jalankan `npm run db:push` sekali dengan `NUXT_DATABASE_URL` dan `NUXT_DATABASE_AUTH_TOKEN` milik Turso.
3. Impor repositori ke Vercel. Nuxt terdeteksi otomatis.
4. Isi variabel lingkungan di atas pada pengaturan proyek Vercel, termasuk `NUXT_PUBLIC_SITE_URL` dengan domain produksi, lalu deploy.

Tidak perlu VM. Halaman dan API berjalan sebagai fungsi serverless Vercel, dan kode pelajar berjalan di browser.

## Format masukan

**Graf** (tidak berarah, maksimal 10 simpul). Satu sisi per baris: `asal tujuan bobot`. Bobot 1 sampai 99 dan boleh dikosongkan (bernilai 1).

```text
A B 4
A C 2
B C 1
```

**DFA** (maksimal 8 state). Satu baris `start`, satu atau lebih baris `accept`, lalu satu transisi per baris: `asal simbol tujuan`. Transisi yang tidak ditulis membuat string ditolak.

```text
start q0
accept q2
q0 a q1
q1 b q2
```

## Arsitektur

```text
shared/
  types/        kontrak readonly: StepSnapshot, Graph, Dfa, Track, Challenge, QuizQuestion
  validators/   teks -> model, dengan guard clause dan nomor baris
  engines/      model -> StepSnapshot[] (fungsi murni, tanpa Vue atau DOM); Dijkstra dan Prim berbagi priorityEngine
  generators/   graf dan DFA acak dari seed
  quiz/         pembuat soal latihan dan penilaian ulang
  trace/        tugas lab hitung dari langkah mesin dan penghitung kesalahan
  challenges/   katalog tantangan kode dan pemeriksa hasil
  cases/        katalog studi kasus (peta, cerita, satuan) dan penilai jawabannya
  battles/      katalog battle (target, par) dan penilai rancangan: cocok, ukuran, skor
  duels/        aturan duel murni: fase, batas waktu, akhir lebih cepat di skor 1000, pemenang
  course/       peta belajar, materi pelajaran, dan nilai XP
  presets/      contoh graf dan automata
server/
  api/          auth, hapus akun, progres (pelajaran, lab, latihan, studi kasus, tantangan), battle (daftar, papan skor, kirim), duel (lobby, cari lawan, room privat, gabung, sinkron, kirim, tantang ulang, batal), peringkat
  database/     skema Drizzle (users, achievements, battle_scores, duels, duel_entries)
  routes/       sitemap.xml dan robots.txt
  utils/        koneksi database, validasi payload, pencatatan XP, skor terbaik dan papan skor battle, room dan state duel, URL situs
app/
  pages/        landing, peta belajar, pelajaran, lab, latihan, studi kasus, battle, duel, tantangan, simulator, peringkat, masuk, akun, syarat, privasi
  components/   komponen kecil satu tugas, dikelompokkan per fitur:
    layout/       header, notifikasi XP, judul halaman dengan jejak
    ui/           field formulir, glyph piksel, sprite piksel, maskot, kartu hasil
    visual/       kanvas graf dan DFA, pita input, tabel jarak dan transisi, svg/GlyphNode, svg/GlyphEdge
    simulator/    shell pemutaran, kontrol, riwayat langkah, panel masukan, workspace
    landing/      bagian-bagian landing page
    learn/        peta belajar, langkah berikutnya, progres, pelajaran
    legal/        tata letak halaman Syarat Layanan dan Kebijakan Privasi
    case/         peta studi kasus, pemecah rute/jaringan/automata, kartu hasil, putar ulang mesin
    battle/       meja kerja (editor, hasil, target), kartu, penanda beda, meter skor, papan skor
    duel/         lobby, ruang tunggu, papan versus dengan timer, hasil duel
    lab/ quiz/ challenge/ account/   halaman lab hitung, latihan, tantangan kode, akun dan peringkat
  composables/  useSimulation, usePlaybackTimer, useTrace, useQuiz, useCaseAttempt, useBattle, useDuel, useChallengeRun, useCodeRunner, useProgress, useXpToast
  workers/      codeRunner: menjalankan kode pelajar di luar thread utama
  utils/        geometri SVG, glyph piksel, data sprite, peta warna, langkah tiap topik
public/pixel/   aset piksel: maskot, ilustrasi tiap topik, adegan landing, dan ledakan perayaan (sprite strip)
test/           unit test untuk engines, trace, quiz, studi kasus, battle (termasuk rancangan acuan yang membuktikan setiap target bisa mencapai 1000), aturan duel, challenges, validators, dan tes endpoint API
```

Alur data simulasi:

```text
teks masukan -> parseGraph / parseDfa -> Graph / Dfa -> graphAlgorithms[algoritma].engine / dfaEngine
             -> StepSnapshot[] -> useSimulation -> GraphCanvas / AutomatonCanvas, StateInspector, StepTimeline
```

Alur penilaian:

```text
seed -> buildQuiz / challenge.cases (browser) -> jawaban atau hasil kode -> POST /api/progress/*
     -> server membuat ulang dari seed yang sama -> cocok? -> award(user, item, XP) sekali saja

jawaban studi kasus -> gradeCase (browser, umpan balik langsung) -> POST /api/progress/case
     -> gradeCase lagi di server -> optimal? -> award(user, item, XP) sekali saja

teks rancangan battle -> runBattle (browser, pratinjau setiap ketikan) -> POST /api/battles/:id
     -> runBattle lagi di server -> simpan jika lebih baik -> cocok 100%? -> award(user, item, XP) sekali saja

duel: POST /api/duels/:kode/sync tiap 1,5 detik (kehadiran + progres ketik) -> state dengan jam server
     -> POST /api/duels/:kode/submit hanya saat fase live -> runBattle di server -> skor terbaik duel
     -> fase finished saat waktu habis atau ada skor 1000 -> duelWinner -> rancangan dibuka
```

- `shared/` tidak pernah mengimpor dari `app/` atau `server/`, sehingga mesin dan penilai bisa diuji tanpa Nuxt.
- Mesin hanya mengembalikan data. Komponen hanya membaca snapshot dan memancarkan event.
- Auto-import Nuxt dimatikan di sisi aplikasi, sehingga setiap ketergantungan terlihat di baris `import`. Sisi server memakai auto-import Nitro sesuai konvensi Nuxt.
