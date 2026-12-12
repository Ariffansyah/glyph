import type { Lesson } from '../../types/course'

export const dfaLessons: readonly Lesson[] = [
  {
    id: 'dfa-komponen',
    title: 'Lima komponen DFA',
    summary: 'State, alfabet, fungsi transisi, state awal, dan state penerima.',
    blocks: [
      { kind: 'text', text: 'Deterministic Finite Automaton (DFA) adalah mesin yang membaca string satu simbol setiap langkah. Mesin ini tidak punya memori selain state tempat ia berada.' },
      { kind: 'points', items: ['Q adalah himpunan state, misalnya {q0, q1, q2}.', 'Σ adalah alfabet, misalnya {a, b}.', 'δ adalah fungsi transisi. δ(q0, a) = q1 artinya dari q0, membaca a, pindah ke q1.', 'q0 adalah state awal, ditandai panah masuk.', 'F adalah himpunan state penerima, ditandai garis ganda.'] },
      { kind: 'text', text: 'Deterministik berarti setiap pasangan state dan simbol punya paling banyak satu tujuan. Tidak ada pilihan dan tidak ada tebakan, jadi string yang sama selalu menghasilkan jejak yang sama.' },
      { kind: 'text', text: 'String diterima jika DFA berada di state penerima setelah simbol terakhir dibaca. Demo ini mengenali string yang berakhiran ab.' },
      { kind: 'demo', presetId: 'akhiran-ab' },
    ],
  },
  {
    id: 'dfa-merancang',
    title: 'Merancang DFA dengan state sebagai ingatan',
    summary: 'Setiap state menyimpan satu fakta penting tentang simbol yang sudah dibaca.',
    blocks: [
      { kind: 'text', text: 'Kunci merancang DFA adalah menentukan apa yang perlu diingat. Untuk mengecek apakah bilangan biner habis dibagi 3, cukup ingat sisa baginya: 0, 1, atau 2. Itulah tiga state r0, r1, dan r2.' },
      { kind: 'code', code: 'membaca bit b saat sisa sekarang r:\n  sisa baru = (2 × r + b) mod 3' },
      { kind: 'points', items: ['r0 adalah state awal, karena string kosong bernilai 0, sekaligus state penerima.', 'Dari r1 membaca 0: (2 × 1 + 0) mod 3 = 2, jadi pindah ke r2.', 'Jika suatu transisi tidak ditulis, Glyph menganggap DFA macet dan string ditolak. Di buku teks, ini sama dengan transisi ke state mati (dead state).'] },
      { kind: 'demo', presetId: 'kelipatan-tiga' },
    ],
  },
]
