import type { Lesson } from '../../types/course'

export const dfsLessons: readonly Lesson[] = [
  {
    id: 'dfs-cabang',
    title: 'Menelusuri satu cabang sampai buntu',
    summary: 'Bagaimana DFS masuk sedalam mungkin, lalu mundur dan mencoba cabang lain.',
    blocks: [
      { kind: 'text', text: 'Depth-First Search (DFS) juga menjelajah graf dari satu simpul awal, tetapi caranya berbeda dari BFS. DFS memilih satu tetangga, lalu tetangga dari tetangga itu, dan terus masuk lebih dalam sampai buntu. Setelah buntu, DFS mundur dan mencoba cabang lain. Polanya seperti menelusuri labirin dengan satu tangan selalu menempel di dinding.' },
      { kind: 'points', items: ['Kunjungi simpul, lalu periksa tetangganya urut abjad.', 'Masuki tetangga pertama yang belum dikunjungi.', 'Jika semua tetangga sudah dikunjungi, mundur ke simpul sebelumnya.', 'DFS selesai setelah mundur sampai ke simpul awal.'] },
      { kind: 'text', text: 'Putar demo di bawah. Angka di bawah simpul adalah kedalamannya: jumlah sisi dari A menurut jalur yang ditempuh DFS. Perhatikan F. F bertetangga langsung dengan A, tetapi DFS baru mencapainya di kedalaman 4 lewat B, E, dan G.' },
      { kind: 'demo', presetId: 'labirin' },
    ],
  },
  {
    id: 'dfs-tumpukan',
    title: 'Tumpukan dan pohon DFS',
    summary: 'Mengapa DFS memakai tumpukan LIFO, dan kapan DFS lebih cocok daripada BFS.',
    blocks: [
      { kind: 'text', text: 'DFS menyimpan jalur yang sedang ditelusuri di dalam tumpukan (stack). Tumpukan bersifat LIFO: yang masuk terakhir keluar pertama. Masuk ke simpul baru berarti menaruhnya di puncak tumpukan, dan mundur berarti mengeluarkannya.' },
      { kind: 'code', code: 'DFS(G, u):\n  tandai u sudah dikunjungi\n  untuk setiap tetangga v dari u:\n    jika v belum dikunjungi:\n      induk[v] = u\n      DFS(G, v)' },
      { kind: 'text', text: 'Versi rekursif di atas memakai tumpukan pemanggilan fungsi (call stack) sebagai tumpukannya. Setiap pemanggilan DFS(G, v) menaruh v di puncak, dan setiap pemanggilan yang selesai berarti mundur satu simpul.' },
      { kind: 'points', items: ['Sisi dari induk[v] ke v membentuk pohon DFS.', 'Setiap simpul dikunjungi sekali dan setiap sisi diperiksa dua kali, jadi waktunya O(V + E), sama seperti BFS.', 'DFS tidak menjamin jalur terpendek. Untuk jalur dengan sisi paling sedikit, pakai BFS.', 'DFS cocok untuk mencari jalan keluar labirin, mendeteksi siklus, dan mengurutkan tugas yang saling bergantung.'] },
      { kind: 'demo', presetId: 'peta-kota' },
    ],
  },
]
