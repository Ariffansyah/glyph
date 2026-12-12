import type { Lesson } from '../../types/course'

export const primLessons: readonly Lesson[] = [
  {
    id: 'prim-kabel',
    title: 'Menyambung semua simpul semurah mungkin',
    summary: 'Apa itu pohon merentang minimum, dan bagaimana Prim membangunnya satu sisi demi satu sisi.',
    blocks: [
      { kind: 'text', text: 'Bayangkan desa yang ingin menyambung semua rumah dengan kabel internet. Setiap sisi adalah kabel yang bisa dipasang, dan bobotnya adalah panjang kabel. Tujuannya bukan jalur termurah dari satu rumah, tetapi memastikan semua rumah tersambung dengan total kabel sependek mungkin.' },
      { kind: 'text', text: 'Himpunan sisi yang menyambung semua simpul tanpa membentuk siklus disebut pohon merentang (spanning tree). Pohon merentang dengan total bobot terkecil disebut pohon merentang minimum (minimum spanning tree, MST). Graf dengan V simpul punya MST dengan tepat V - 1 sisi.' },
      { kind: 'points', items: ['Awalnya pohon hanya berisi simpul awal.', 'Pilih sisi termurah yang keluar dari pohon menuju simpul baru.', 'Ulangi sampai semua simpul masuk pohon.'] },
      { kind: 'text', text: 'Putar demo di bawah. Angka di bawah simpul adalah key: bobot kabel termurah yang sudah diketahui dari pohon ke simpul itu.' },
      { kind: 'demo', presetId: 'kabel-desa' },
    ],
  },
  {
    id: 'prim-key',
    title: 'Key dan bedanya dengan Dijkstra',
    summary: 'Prim dan Dijkstra hampir kembar. Bedanya hanya pada angka yang dibandingkan.',
    blocks: [
      { kind: 'text', text: 'Prim menyimpan key[v], bobot sisi termurah dari pohon ke v. Awalnya key[s] = 0 dan simpul lain ∞. Setelah u masuk pohon, setiap tetangga v di luar pohon diperiksa:' },
      { kind: 'code', code: 'jika w(u, v) < key[v]:\n  key[v] = w(u, v)\n  induk[v] = u' },
      { kind: 'text', text: 'Strukturnya sama dengan Dijkstra. Bedanya hanya pada angka yang dibandingkan: Dijkstra memakai dist[u] + w, total jarak dari simpul awal, sedangkan Prim hanya memakai w, bobot satu sisi. Pada demo kabel desa, Dijkstra menyambung B langsung dari A karena jaraknya 4, sedangkan Prim menyambung B lewat C karena kabel C ke B hanya 2.' },
      { kind: 'code', code: 'Prim(G, s):\n  key[s] = 0, simpul lain ∞\n  selama masih ada simpul di luar pohon dengan key < ∞:\n    u = simpul di luar pohon dengan key terkecil\n    masukkan u ke pohon\n    untuk setiap tetangga v dari u di luar pohon:\n      jika w(u, v) < key[v]:\n        key[v] = w(u, v), induk[v] = u' },
      { kind: 'points', items: ['Total bobot MST adalah jumlah key semua simpul setelah Prim selesai.', 'Dengan binary heap, waktunya O((V + E) log V), sama seperti Dijkstra.', 'Prim boleh dimulai dari simpul mana saja, karena total bobot MST selalu sama.', 'Jika graf tidak terhubung, Prim hanya mencakup simpul yang sekomponen dengan simpul awal.'] },
      { kind: 'demo', presetId: 'peta-kota' },
    ],
  },
]
