import { tracks } from '#shared/course/catalog'

const DESCRIPTION = 'Belajar BFS, DFS, Dijkstra, Prim, dan DFA lewat simulasi, lab hitung, latihan prediksi, studi kasus nyata, tantangan kode, dan duel langsung. Gratis dan berbahasa Indonesia.'

export function landingSchema(origin: string) {
  const provider = { '@type': 'Organization', name: 'Glyph', url: origin, logo: new URL('/apple-touch-icon.png', origin).href }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', name: 'Glyph', url: origin, inLanguage: 'id', description: DESCRIPTION, publisher: provider },
      ...tracks.map(track => ({
        '@type': 'Course',
        name: track.title,
        description: track.summary,
        url: new URL(`/belajar#topik-${track.topic}`, origin).href,
        inLanguage: 'id',
        isAccessibleForFree: true,
        educationalLevel: 'Pemula',
        provider,
      })),
    ],
  }
}

// "<" is escaped so the JSON can never close the surrounding script tag.
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
