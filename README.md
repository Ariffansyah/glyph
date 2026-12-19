# Glyph

*See Every State, Master Every Step.* Subtema: **STEM**.

Glyph itu aplikasi web buat belajar BFS, Dijkstra, dan Deterministic Finite Automaton (DFA) langkah demi langkah. Bentuknya SPA Nuxt: semua hitungan jalan di browser, tanpa backend.

## Fitur

| ID | Fitur | Isi |
| --- | --- | --- |
| F1 | Mode simulasi | BFS, Dijkstra, dan DFA, masing-masing punya contoh siap pakai; hasil langkahnya (`StepSnapshot`) selalu sama |
| F2 | Input kustom tervalidasi | Bisa masukin graf atau DFA sendiri; kalau salah, muncul pesan per baris dan simulasi nggak dijalankan |
| F3 | Kontrol dan linimasa | Putar/jeda, maju-mundur, atur kecepatan, dan lompat ke langkah mana aja |
| F4 | Visualisasi | Simpul atau state yang aktif, jalur, dan transisinya disorot di tiap langkah |
| F5 | Inspektur state dan metrik | Antrean dan jarak (graf), posisi pita input (DFA), serta metrik eksekusi |
| F6 | Tampilan responsif | Desktop dan ponsel |

## Tech stack

Nuxt, TypeScript, dan Tailwind CSS. ESLint buat jaga gaya dan kompleksitas kode, Vitest buat tes mesin, validator, dan pemutaran.

## Menjalankan

Perlu Node.js 22.22+ atau 24.15+ (lihat `.nvmrc`).

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`. Perintah lain: `npm run build`, `npm run preview`, `npm test`, `npm run lint`, `npm run typecheck`.

## Format masukan

**Graf** (tidak berarah, maksimal 10 simpul). Satu baris satu sisi: `asal tujuan bobot`. Bobot 1 sampai 99, boleh dikosongin (dianggap 1). Nama simpul dan state diawali huruf, maksimal 4 karakter.

```text
A B 4
A C 2
B C 1
```

**DFA** (maksimal 8 state). Satu baris `start`, satu atau lebih baris `accept`, lalu satu transisi per baris: `asal simbol tujuan`. Kalau transisinya nggak ditulis, string-nya ditolak. Alfabet diambil dari simbol pada transisi, dan string input maksimal 20 simbol (kosong berarti ε).

```text
start q0
accept q2
q0 a q1
q1 b q2
```

## Arsitektur

```text
shared/
  engines/      bfsEngine, dijkstraEngine, dfaEngine: model -> StepSnapshot[] (fungsi murni)
  validators/   inputValidator: teks -> model, dengan nomor baris pada pesan kesalahan
  presets/      contoh graf dan automaton
  types/        kontrak readonly
  utils/        format jarak
app/
  pages/        satu halaman simulator
  components/   simulator, visual, ui, layout
  composables/  useSimulation (indeks langkah), usePlaybackTimer (putar otomatis)
  utils/        geometri SVG, glyph piksel, warna, teks tiap mode
test/           tes mesin, validator, dan pemutaran
```

```text
InputPanel -> inputValidator -> engine -> StepSnapshot[] -> useSimulation + usePlaybackTimer
           -> kanvas, ControlBar, StepTimeline, StateInspector
```
