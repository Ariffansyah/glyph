import type { Lesson } from '../../types/course'

export const bfsLessons: readonly Lesson[] = [
  {
    id: 'bfs-lapisan',
    title: 'Menjelajah graf lapis demi lapis',
    summary: 'Apa itu graf, dan bagaimana BFS mengunjungi simpul berdasarkan jaraknya dari simpul awal.',
    blocks: [
      { kind: 'text', text: 'Graf terdiri dari simpul (node) dan sisi (edge) yang menghubungkan dua simpul. Dua simpul yang terhubung langsung disebut bertetangga. Peta jalan, jaringan pertemanan, dan tautan antarhalaman web bisa dimodelkan sebagai graf.' },
      { kind: 'text', text: 'Breadth-First Search (BFS) menjelajah graf mulai dari satu simpul awal. BFS mengunjungi semua tetangga simpul awal lebih dulu, lalu tetangga dari tetangga, dan seterusnya. Polanya seperti riak air yang melebar.' },
      { kind: 'points', items: ['Lapisan 0 berisi simpul awal.', 'Lapisan 1 berisi semua tetangga simpul awal.', 'Lapisan k berisi simpul yang pertama kali ditemukan dari lapisan k - 1.'] },
      { kind: 'text', text: 'Putar demo di bawah. Angka di bawah setiap simpul adalah jaraknya dari A dalam jumlah sisi. Perhatikan bahwa angka itu hanya naik satu setiap pindah lapisan.' },
      { kind: 'demo', presetId: 'peta-kota' },
    ],
  },
  {
    id: 'bfs-antrean',
    title: 'Antrean dan jalur terpendek',
    summary: 'Mengapa BFS memakai antrean FIFO, dan bagaimana ia menemukan jalur dengan sisi paling sedikit.',
    blocks: [
      { kind: 'text', text: 'BFS menyimpan simpul yang sudah ditemukan tetapi belum diproses di dalam antrean (queue). Antrean bersifat FIFO: yang masuk pertama keluar pertama. Simpul lapisan 1 selalu masuk sebelum simpul lapisan 2, jadi BFS menyelesaikan satu lapisan sebelum pindah ke lapisan berikutnya.' },
      { kind: 'code', code: 'BFS(G, s):\n  jarak[s] = 0\n  antrean = [s]\n  selama antrean tidak kosong:\n    u = ambil dari depan antrean\n    untuk setiap tetangga v dari u:\n      jika v belum ditemukan:\n        jarak[v] = jarak[u] + 1\n        induk[v] = u\n        masukkan v ke belakang antrean' },
      { kind: 'points', items: ['Tandai simpul saat dimasukkan ke antrean, bukan saat diambil, agar tidak masuk dua kali.', 'Simpan induk[v] untuk menyusun jalur: ikuti induk dari tujuan sampai simpul awal.', 'Setiap simpul diproses sekali dan setiap sisi diperiksa dua kali, jadi waktunya O(V + E).'] },
      { kind: 'text', text: 'BFS mengabaikan bobot. Pada demo ini BFS memilih sisi langsung S ke T karena hanya satu sisi, walaupun bobotnya 9. Topik Dijkstra akan memperbaiki hal ini.' },
      { kind: 'demo', presetId: 'jalan-pintas' },
    ],
  },
]
