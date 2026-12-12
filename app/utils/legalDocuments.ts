interface LegalSection {
  readonly heading: string
  readonly paragraphs: readonly string[]
}

export interface LegalDocument {
  readonly title: string
  readonly summary: string
  readonly updated: string
  readonly sections: readonly LegalSection[]
}

export const CONTACT_EMAIL = 'arppthef@outlook.co.id'

const contact = (topic: string): LegalSection => ({
  heading: 'Kontak',
  paragraphs: [`Pertanyaan tentang ${topic} dapat dikirim ke ${CONTACT_EMAIL}.`],
})

export const termsOfService: LegalDocument = {
  title: 'Syarat Layanan',
  summary: 'Aturan memakai Glyph, platform belajar algoritma graf dan automata yang dikelola oleh Tim Glyph.',
  updated: '2 Desember 2026',
  sections: [
    {
      heading: 'Tentang Glyph',
      paragraphs: ['Glyph adalah platform belajar BFS, DFS, Dijkstra, Prim, dan DFA yang dikelola oleh Tim Glyph. Dengan memakai Glyph, kamu menyetujui syarat ini.'],
    },
    {
      heading: 'Akun',
      paragraphs: [
        'Semua materi bisa dipelajari tanpa akun. Akun hanya dibutuhkan untuk menyimpan XP, lencana, dan posisi di peringkat.',
        'Kamu bertanggung jawab menjaga kerahasiaan kata sandimu. Nama penggunamu terlihat publik di peringkat, jadi jangan memakai nama yang menyinggung atau berisi data pribadi.',
      ],
    },
    {
      heading: 'Penggunaan yang wajar',
      paragraphs: [
        'Jangan mencoba merusak, membebani, atau mengakali sistem, termasuk mengirim jawaban otomatis untuk menaikkan XP.',
        'Tim Glyph dapat menghapus akun atau XP yang didapat dengan cara tidak wajar.',
      ],
    },
    {
      heading: 'Konten dan kode',
      paragraphs: [
        'Materi pelajaran, soal, ilustrasi piksel, dan kode sumber Glyph adalah milik Tim Glyph.',
        'Kode yang kamu tulis di tantangan tetap milikmu. Kode itu hanya dijalankan di browsermu dan tidak disimpan oleh Glyph.',
      ],
    },
    {
      heading: 'Ketersediaan layanan',
      paragraphs: ['Glyph disediakan apa adanya, tanpa jaminan selalu tersedia atau bebas kesalahan. Fitur, materi, dan aturan XP dapat berubah.'],
    },
    {
      heading: 'Perubahan syarat',
      paragraphs: ['Syarat ini dapat diperbarui. Tanggal pembaruan terakhir selalu tertulis di bagian atas halaman ini.'],
    },
    contact('syarat layanan ini'),
  ],
}

export const privacyPolicy: LegalDocument = {
  title: 'Kebijakan Privasi',
  summary: 'Data apa yang Glyph simpan, untuk apa, dan bagaimana kamu menghapusnya.',
  updated: '2 Desember 2026',
  sections: [
    {
      heading: 'Data yang disimpan',
      paragraphs: [
        'Saat kamu membuat akun, Glyph menyimpan nama pengguna dan hash kata sandi (scrypt). Kata sandi aslinya tidak pernah disimpan.',
        'Saat kamu belajar dengan akun, Glyph menyimpan langkah yang selesai, XP yang didapat, dan waktunya. Tanpa akun, progres tidak disimpan di server.',
      ],
    },
    {
      heading: 'Data yang tidak dikumpulkan',
      paragraphs: [
        'Glyph tidak meminta email, nama asli, atau nomor telepon, dan tidak memakai iklan, analitik, atau pelacak pihak ketiga.',
        'Kode yang kamu tulis di tantangan dijalankan di browsermu. Yang dikirim ke server hanya hasil keluaran fungsimu untuk dinilai.',
      ],
    },
    {
      heading: 'Cookie',
      paragraphs: ['Glyph memakai satu cookie sesi terenkripsi agar kamu tetap masuk. Cookie ini tidak dipakai untuk melacak aktivitasmu di situs lain.'],
    },
    {
      heading: 'Data yang terlihat publik',
      paragraphs: ['Nama pengguna, total XP, dan jumlah langkah selesai tampil di halaman peringkat setelah kamu mendapat XP.'],
    },
    {
      heading: 'Layanan pihak ketiga',
      paragraphs: ['Situs dihosting di Vercel dan data akun disimpan di database Turso. Huruf dimuat dari Google Fonts, sehingga browsermu mengirim alamat IP ke Google saat memuat huruf.'],
    },
    {
      heading: 'Menghapus data',
      paragraphs: ['Kamu bisa menghapus akun beserta seluruh XP dan progresnya kapan saja dari halaman Akun. Penghapusan langsung terjadi dan tidak bisa dibatalkan.'],
    },
    contact('privasi'),
  ],
}
