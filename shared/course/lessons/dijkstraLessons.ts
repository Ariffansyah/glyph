import type { Lesson } from '../../types/course'

export const dijkstraLessons: readonly Lesson[] = [
  {
    id: 'dijkstra-relaksasi',
    title: 'Bobot sisi dan relaksasi',
    summary: 'Pada graf berbobot, jalur dengan sisi paling sedikit belum tentu paling murah.',
    blocks: [
      { kind: 'text', text: 'Pada graf berbobot, setiap sisi punya biaya, misalnya jarak dalam kilometer atau waktu tempuh. Jalur langsung S ke T berbiaya 9, sedangkan S ke A ke B ke T hanya 2 + 2 + 2 = 6. BFS memilih jalur pertama karena hanya menghitung sisi.' },
      { kind: 'text', text: 'Dijkstra menyimpan dist[v], jarak sementara terbaik ke setiap simpul. Awalnya dist[s] = 0 dan simpul lain ∞. Setiap kali memeriksa sisi u ke v dengan bobot w, Dijkstra melakukan relaksasi:' },
      { kind: 'code', code: 'jika dist[u] + w < dist[v]:\n  dist[v] = dist[u] + w\n  induk[v] = u' },
      { kind: 'points', items: ['Relaksasi hanya pernah menurunkan dist[v], tidak pernah menaikkannya.', 'Jika dist[u] + w tidak lebih kecil, dist[v] dipertahankan.', 'Nilai ∞ berarti belum ada jalur yang ditemukan.'] },
      { kind: 'demo', presetId: 'jalan-pintas' },
    ],
  },
  {
    id: 'dijkstra-prioritas',
    title: 'Antrean prioritas dan jarak final',
    summary: 'Mengapa simpul dengan jarak sementara terkecil boleh langsung dianggap final.',
    blocks: [
      { kind: 'text', text: 'Dijkstra selalu mengambil simpul yang belum final dengan dist terkecil. Struktur data yang cocok untuk tugas ini adalah antrean prioritas (priority queue).' },
      { kind: 'text', text: 'Mengapa jaraknya langsung final? Jalur lain menuju simpul itu harus melewati simpul belum final yang dist-nya sudah lebih besar atau sama. Karena bobot tidak negatif, menambah sisi tidak bisa membuat jalur itu lebih murah.' },
      { kind: 'code', code: 'Dijkstra(G, s):\n  dist[s] = 0, simpul lain ∞\n  selama masih ada simpul belum final dengan dist < ∞:\n    u = simpul belum final dengan dist terkecil\n    tandai u final\n    untuk setiap tetangga v dari u yang belum final:\n      relaksasi(u, v)' },
      { kind: 'points', items: ['Syarat utama: semua bobot harus 0 atau positif.', 'Dengan binary heap, waktunya O((V + E) log V).', 'Simpul yang tidak pernah terjangkau tetap bernilai ∞.'] },
      { kind: 'demo', presetId: 'peta-kota' },
    ],
  },
]
