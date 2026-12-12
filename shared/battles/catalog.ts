import type { Battle, DfaBattle, GraphBattle } from '../types/battle'

const countOf = (word: string, symbol: string): number => [...word].filter(item => item === symbol).length

const stairLight: DfaBattle = {
  id: 'lampu-tangga',
  kind: 'dfa',
  topic: 'dfa',
  title: 'Lampu tangga',
  difficulty: 'Mudah',
  brief: [
    'Lampu tangga dikendalikan satu tombol. Lampu mulai dalam keadaan mati, dan setiap tekanan membalik keadaannya.',
    'Rancang DFA yang menerima urutan tekanan yang membuat lampu menyala di akhir.',
  ],
  goal: 'Terima jumlah tekanan ganjil.',
  alphabet: ['t'],
  symbols: { t: 'tekan tombol' },
  maxLength: 12,
  accepts: word => word.length % 2 === 1,
  par: 2,
}

const newRoutes: GraphBattle = {
  id: 'trayek-baru',
  kind: 'graph',
  topic: 'bfs',
  title: 'Trayek angkot baru',
  difficulty: 'Mudah',
  brief: [
    'Dinas perhubungan merancang trayek angkot baru dari Terminal. Setiap baris yang kamu tulis adalah satu trayek langsung, misalnya "TRM PSR".',
    'BFS dari Terminal harus menemukan titik dengan urutan yang sama seperti target, dan jumlah naik angkotnya juga harus sama. Ingat, BFS memeriksa tetangga urut abjad.',
  ],
  goal: 'Samakan urutan BFS dan jumlah naik angkot ke setiap titik.',
  places: {
    TRM: { name: 'Terminal', x: 220, y: 50 },
    ALN: { name: 'Alun-alun', x: 80, y: 120 },
    STA: { name: 'Stasiun', x: 360, y: 110 },
    PSR: { name: 'Pasar', x: 250, y: 200 },
    KMP: { name: 'Kampus', x: 120, y: 250 },
    RS: { name: 'Rumah sakit', x: 370, y: 260 },
    TMN: { name: 'Taman', x: 230, y: 345 },
  },
  start: 'TRM',
  order: ['TRM', 'PSR', 'STA', 'ALN', 'KMP', 'RS', 'TMN'],
  values: { TRM: 0, PSR: 1, STA: 1, ALN: 2, KMP: 2, RS: 2, TMN: 3 },
  valueLabel: 'kali naik',
  par: 6,
}

const parityBit: DfaBattle = {
  id: 'bit-paritas',
  kind: 'dfa',
  topic: 'dfa',
  title: 'Bit paritas',
  difficulty: 'Mudah',
  brief: [
    'Modem memeriksa setiap paket data biner. Paket dianggap utuh jika jumlah bit 1 di dalamnya genap.',
    'Rancang DFA pemeriksanya. Satu state untuk setiap hal yang perlu diingat sudah cukup.',
  ],
  goal: 'Terima string biner dengan jumlah bit 1 genap.',
  alphabet: ['0', '1'],
  symbols: { 0: 'bit 0', 1: 'bit 1' },
  maxLength: 7,
  accepts: word => countOf(word, '1') % 2 === 0,
  par: 4,
}

const turnstile: DfaBattle = {
  id: 'pintu-putar',
  kind: 'dfa',
  topic: 'dfa',
  title: 'Pintu putar stasiun',
  difficulty: 'Sedang',
  brief: [
    'Pintu putar stasiun terkunci di awal. Kartu yang ditempel (k) membuka kunci, dan dorongan (d) saat terbuka meloloskan satu orang lalu mengunci pintu lagi.',
    'Dorongan saat pintu terkunci adalah pelanggaran. Terima urutan kejadian yang tidak pernah melanggar. Transisi yang tidak ditulis langsung menolak string, jadi kamu tidak perlu state buangan.',
  ],
  goal: 'Terima urutan tanpa dorongan saat pintu terkunci.',
  alphabet: ['d', 'k'],
  symbols: { d: 'dorong pintu', k: 'tempel kartu' },
  maxLength: 7,
  accepts: (word) => {
    let locked = true
    for (const symbol of word) {
      if (symbol === 'k') locked = false
      else if (locked) return false
      else locked = true
    }
    return true
  },
  par: 3,
}

const ambulance: GraphBattle = {
  id: 'rute-ambulans',
  kind: 'graph',
  topic: 'dijkstra',
  title: 'Waktu tempuh ambulans',
  difficulty: 'Sedang',
  brief: [
    'Kabupaten membangun jalan baru agar ambulans dari Rumah sakit menjangkau enam desa. Tulis setiap jalan sebagai "asal tujuan menit", misalnya "RS CBD 2".',
    'Waktu tercepat yang dihitung Dijkstra harus persis sama dengan target. Semakin sedikit jalan yang dibangun, semakin hemat anggarannya.',
  ],
  goal: 'Samakan waktu tempuh tercepat dari Rumah sakit ke setiap desa.',
  places: {
    RS: { name: 'Rumah sakit', x: 210, y: 190 },
    SKM: { name: 'Sukamaju', x: 80, y: 70 },
    CBD: { name: 'Cibodas', x: 340, y: 70 },
    MKS: { name: 'Mekarsari', x: 380, y: 210 },
    WGN: { name: 'Wangun', x: 320, y: 340 },
    SDG: { name: 'Sindang', x: 120, y: 330 },
    CPR: { name: 'Ciparay', x: 60, y: 200 },
  },
  start: 'RS',
  order: ['RS', 'CBD', 'SKM', 'MKS', 'WGN', 'SDG', 'CPR'],
  values: { RS: 0, CBD: 2, SKM: 4, MKS: 5, WGN: 7, SDG: 8, CPR: 9 },
  valueLabel: 'menit',
  par: 6,
}

const vending: DfaBattle = {
  id: 'mesin-minuman',
  kind: 'dfa',
  topic: 'dfa',
  title: 'Mesin minuman',
  difficulty: 'Sedang',
  brief: [
    'Di studi kasus kamu menebak cara kerja mesin minuman koin. Sekarang rancang mesinnya sendiri.',
    'Koin 1 bernilai Rp1.000 dan koin 2 bernilai Rp2.000. Minuman keluar hanya jika total uangnya tepat Rp3.000.',
  ],
  goal: 'Terima urutan koin yang totalnya tepat 3.',
  alphabet: ['1', '2'],
  symbols: { 1: 'koin Rp1.000', 2: 'koin Rp2.000' },
  maxLength: 7,
  accepts: word => countOf(word, '1') + 2 * countOf(word, '2') === 3,
  par: 5,
}

const powerGrid: GraphBattle = {
  id: 'jaringan-listrik',
  kind: 'graph',
  topic: 'prim',
  title: 'Jaringan listrik desa',
  difficulty: 'Sulit',
  brief: [
    'Petugas listrik desa menyambung lima titik ke Gardu. Tulis setiap kabel sebagai "asal tujuan biaya", misalnya "GRD SKL 2".',
    'Saat Prim dijalankan dari Gardu, urutan titik yang masuk pohon dan key setiap titik (biaya kabel yang menyambungnya) harus sama dengan target.',
  ],
  goal: 'Samakan urutan Prim dan key setiap titik.',
  places: {
    GRD: { name: 'Gardu', x: 70, y: 70 },
    SKL: { name: 'Sekolah', x: 220, y: 60 },
    WRG: { name: 'Warung', x: 370, y: 80 },
    MSJ: { name: 'Masjid', x: 120, y: 230 },
    PSR: { name: 'Pasar', x: 260, y: 220 },
    KBN: { name: 'Kebun', x: 360, y: 330 },
  },
  start: 'GRD',
  order: ['GRD', 'SKL', 'MSJ', 'PSR', 'KBN', 'WRG'],
  values: { GRD: 0, SKL: 2, MSJ: 3, PSR: 1, KBN: 4, WRG: 5 },
  valueLabel: 'key',
  par: 5,
}

const nightPatrol: GraphBattle = {
  id: 'patroli-malam',
  kind: 'graph',
  topic: 'dfs',
  title: 'Patroli malam kampus',
  difficulty: 'Sulit',
  brief: [
    'Satpam kampus berpatroli dengan aturan DFS: dari gedung sekarang ia berjalan ke tetangga pertama menurut abjad yang belum dikunjungi, dan mundur saat buntu.',
    'Bangun jalan setapak antargedung, misalnya "POS LAB", agar urutan patroli dan kedalaman setiap gedung sama dengan target.',
  ],
  goal: 'Samakan urutan DFS dan kedalaman setiap gedung.',
  places: {
    POS: { name: 'Pos satpam', x: 220, y: 200 },
    AUL: { name: 'Aula', x: 90, y: 80 },
    LAB: { name: 'Lab', x: 220, y: 60 },
    PRP: { name: 'Perpustakaan', x: 350, y: 70 },
    REK: { name: 'Rektorat', x: 370, y: 220 },
    KTN: { name: 'Kantin', x: 300, y: 340 },
    MSJ: { name: 'Masjid', x: 110, y: 320 },
  },
  start: 'POS',
  order: ['POS', 'LAB', 'AUL', 'PRP', 'REK', 'KTN', 'MSJ'],
  values: { POS: 0, LAB: 1, AUL: 2, PRP: 3, REK: 1, KTN: 2, MSJ: 2 },
  valueLabel: 'kedalaman',
  par: 6,
}

const divisibleByThree: DfaBattle = {
  id: 'kelipatan-tiga',
  kind: 'dfa',
  topic: 'dfa',
  title: 'Barcode kelipatan tiga',
  difficulty: 'Sulit',
  brief: [
    'Gudang menandai rak dengan nomor biner. Pemindai harus mengenali nomor yang habis dibagi 3. String kosong dianggap 0.',
    'DFA membaca nomor dari bit paling kiri. Petunjuk: cukup ingat sisa pembagiannya.',
  ],
  goal: 'Terima bilangan biner kelipatan 3.',
  alphabet: ['0', '1'],
  symbols: { 0: 'bit 0', 1: 'bit 1' },
  maxLength: 7,
  accepts: word => word === '' || Number.parseInt(word, 2) % 3 === 0,
  par: 6,
}

export const battles: readonly Battle[] = [stairLight, newRoutes, parityBit, turnstile, ambulance, vending, powerGrid, nightPatrol, divisibleByThree]

export function findBattle(id: string): Battle | undefined {
  return battles.find(battle => battle.id === id)
}
