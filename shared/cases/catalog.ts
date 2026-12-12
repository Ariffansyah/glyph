import type { ReachCase, RouteCase, StudyCase, TreeCase, WordsCase } from '../types/studyCase'

export const angkotCase: RouteCase = {
  id: 'angkot-alun-alun',
  kind: 'route',
  topic: 'bfs',
  title: 'Ke Alun-alun dengan angkot paling sedikit',
  setting: 'Transportasi kota · Bandung',
  story: [
    'Rara baru pindah ke Bandung dan ingin pergi dari Terminal Ledeng ke Alun-alun.',
    'Setiap garis pada peta adalah satu trayek angkot langsung. Ongkosnya sama di setiap trayek, jadi yang penting bukan jarak di peta, melainkan berapa kali Rara harus naik angkot.',
  ],
  task: 'Klik titik satu per satu untuk menyusun rute dari Ledeng ke Alun-alun dengan jumlah angkot paling sedikit. Klik titik yang sudah dilewati untuk mundur.',
  insight: 'Inilah yang dilakukan BFS: memeriksa semua titik yang berjarak 1 angkot, lalu 2 angkot, dan seterusnya. Titik tujuan pertama kali ditemukan lewat rute dengan sisi paling sedikit, walaupun jalur Cihampelas terlihat lebih lurus.',
  source: ['LDG SBD', 'LDG DGO', 'SBD CHP', 'CHP STA', 'STA ALN', 'DGO GSB', 'GSB ALN', 'CHP GSB'].join('\n'),
  places: {
    LDG: { name: 'Ledeng', x: 220, y: 45 },
    SBD: { name: 'Setiabudi', x: 120, y: 125 },
    DGO: { name: 'Dago', x: 340, y: 125 },
    CHP: { name: 'Cihampelas', x: 100, y: 235 },
    GSB: { name: 'Gasibu', x: 330, y: 240 },
    STA: { name: 'Stasiun', x: 140, y: 340 },
    ALN: { name: 'Alun-alun', x: 270, y: 350 },
  },
  start: 'LDG',
  goal: 'ALN',
  unit: 'angkot',
}

const blackout: ReachCase = {
  id: 'listrik-padam',
  kind: 'reach',
  topic: 'dfs',
  title: 'Titik mana yang masih menyala?',
  setting: 'Layanan publik · Sukamaju',
  story: [
    'Badai semalam memutus banyak kabel listrik di Kecamatan Sukamaju. Peta ini hanya menampilkan kabel yang masih utuh.',
    'Listrik mengalir dari Gardu induk ke dua arah lewat kabel mana pun. Petugas perlu tahu titik mana yang masih menyala sebelum mengirim genset ke titik lainnya.',
  ],
  task: 'Tandai semua titik yang masih mendapat listrik dari Gardu induk. Klik titik untuk menandai atau membatalkannya.',
  insight: 'DFS menjawab pertanyaan ini dengan menelusuri satu kabel sedalam mungkin, mundur saat buntu, lalu mencoba kabel lain. Semua titik yang tersentuh pasti tersambung ke gardu. Rumah sakit tidak ikut walaupun letaknya paling dekat, karena tidak ada kabel yang menuju ke sana.',
  source: ['GRD PSR', 'PSR SKL', 'PSR MSJ', 'MSJ PRM', 'RSU PBK', 'PBK KTR', 'KTR RSU'].join('\n'),
  places: {
    GRD: { name: 'Gardu induk', x: 80, y: 60 },
    RSU: { name: 'Rumah sakit', x: 210, y: 70 },
    PBK: { name: 'Pabrik', x: 360, y: 60 },
    KTR: { name: 'Kantor desa', x: 340, y: 195 },
    PSR: { name: 'Pasar', x: 90, y: 195 },
    SKL: { name: 'Sekolah', x: 215, y: 230 },
    MSJ: { name: 'Masjid', x: 100, y: 335 },
    PRM: { name: 'Perumahan', x: 330, y: 335 },
  },
  start: 'GRD',
}

const courier: RouteCase = {
  id: 'kurir-tercepat',
  kind: 'route',
  topic: 'dijkstra',
  title: 'Kurir paket tercepat',
  setting: 'Logistik · Bandung',
  story: [
    'Kamu kurir yang harus mengantar paket dari gudang di Gedebage ke pelanggan di Ciumbuleuit sebelum jam makan siang.',
    'Angka pada setiap jalan adalah waktu tempuh dalam menit saat jam sibuk. Jalan dari Supratman ke Ciumbuleuit memang langsung, tetapi sedang macet.',
  ],
  task: 'Susun rute dari Gudang ke Ciumbuleuit dengan total waktu tempuh paling singkat.',
  insight: 'Rute tercepat justru melewati lebih banyak jalan. Dijkstra menemukannya karena selalu menetapkan titik dengan waktu sementara terkecil lebih dulu, lalu memperbaiki waktu tetangganya. Begitulah aplikasi peta memilih rute saat jalan utama macet.',
  source: ['GDG ANT 10', 'GDG BBK 6', 'ANT CCK 7', 'ANT SPR 18', 'BBK SPR 9', 'CCK DGO 15', 'SPR DGO 5', 'SPR CMB 25', 'DGO CMB 6'].join('\n'),
  places: {
    GDG: { name: 'Gudang', x: 380, y: 340 },
    BBK: { name: 'Buahbatu', x: 240, y: 350 },
    ANT: { name: 'Antapani', x: 375, y: 210 },
    SPR: { name: 'Supratman', x: 225, y: 220 },
    CCK: { name: 'Cicaheum', x: 365, y: 85 },
    DGO: { name: 'Dago', x: 190, y: 105 },
    CMB: { name: 'Ciumbuleuit', x: 65, y: 60 },
  },
  start: 'GDG',
  goal: 'CMB',
  unit: 'menit',
}

const villageNetwork: TreeCase = {
  id: 'internet-desa',
  kind: 'tree',
  topic: 'prim',
  title: 'Internet untuk seluruh desa',
  setting: 'Infrastruktur desa · Sukamaju',
  story: [
    'Desa Sukamaju mendapat bantuan jaringan internet fiber optik. Enam fasilitas umum harus tersambung, boleh lewat fasilitas lain.',
    'Angka pada setiap jalur adalah biaya menggali dan memasang kabel dalam juta rupiah. Anggarannya terbatas, jadi kepala desa meminta biaya total sekecil mungkin.',
  ],
  task: 'Klik angka biaya pada jalur untuk memasang atau melepas kabel. Sambungkan keenam fasilitas dengan biaya total paling kecil.',
  insight: 'Jaringan termurah selalu berbentuk pohon: enam titik cukup disambung lima kabel, karena kabel keenam pasti membentuk putaran. Prim membangunnya dengan menambah kabel termurah yang menyambung titik baru, satu per satu.',
  source: ['BLD SKL 4', 'BLD PKM 3', 'SKL PKM 2', 'SKL MSJ 6', 'PKM MSJ 5', 'MSJ PSR 3', 'MSJ LPG 4', 'PSR LPG 2'].join('\n'),
  places: {
    BLD: { name: 'Balai desa', x: 70, y: 90 },
    SKL: { name: 'Sekolah', x: 220, y: 55 },
    PKM: { name: 'Puskesmas', x: 150, y: 225 },
    MSJ: { name: 'Masjid', x: 300, y: 190 },
    PSR: { name: 'Pasar', x: 385, y: 300 },
    LPG: { name: 'Lapangan', x: 235, y: 340 },
  },
  unit: 'juta rupiah',
}

const vendingMachine: WordsCase = {
  id: 'mesin-minuman',
  kind: 'words',
  topic: 'dfa',
  title: 'Mesin minuman koin',
  setting: 'Mesin otomatis · kantin kampus',
  story: [
    'Mesin minuman di kantin kampus menerima koin Rp1.000 dan Rp2.000. Minuman keluar hanya jika total uangnya tepat Rp3.000. Jika lebih, mesin menolak transaksi dan mengembalikan semua koin.',
    'Mesin ini adalah DFA. Simbol 1 berarti koin Rp1.000 dan simbol 2 berarti koin Rp2.000. State r0 sampai r3 mencatat total uang dalam ribuan, sedangkan rx berarti uangnya sudah lebih.',
  ],
  task: 'Untuk setiap urutan koin, tebak apakah minuman keluar. Jalankan DFA di kepalamu: mulai dari r0 dan ikuti panah sesuai koin yang masuk.',
  insight: 'Mesin tidak perlu mengingat koin apa saja yang sudah masuk, cukup state-nya sekarang. Urutan 1, 2, 1 sempat mencapai r3, tetapi koin terakhir membawanya ke rx, jadi ditolak. DFA hanya melihat state saat input habis.',
  // States are laid out on a circle in order of first mention; this order keeps the transition labels apart.
  source: ['start r0', 'accept r3', 'r0 1 r1', 'r1 2 r3', 'r3 1 rx', 'r3 2 rx', 'rx 1 rx', 'rx 2 rx', 'r0 2 r2', 'r1 1 r2', 'r2 1 r3', 'r2 2 rx'].join('\n'),
  words: ['111', '12', '22', '2', '121', '21'],
  symbols: { 1: 'Rp1.000', 2: 'Rp2.000' },
}

export const studyCases: readonly StudyCase[] = [angkotCase, blackout, courier, villageNetwork, vendingMachine]

export function findCase(id: string): StudyCase | undefined {
  return studyCases.find(studyCase => studyCase.id === id)
}
