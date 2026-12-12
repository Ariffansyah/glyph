import { useHead, useRequestURL, useRoute, useRuntimeConfig, useSeoMeta } from '#imports'

export function useSiteOrigin(): string {
  return useRuntimeConfig().public.siteUrl || useRequestURL().origin
}

export function usePageMeta(title: string, description: string, indexable = true): void {
  const origin = useSiteOrigin()
  const url = new URL(useRoute().path, origin).href
  useHead({ link: [{ rel: 'canonical', href: url }] })
  useSeoMeta({
    title,
    description,
    robots: indexable ? 'index, follow' : 'noindex, nofollow',
    ogTitle: `${title} · Glyph`,
    ogDescription: description,
    ogUrl: url,
    ogImage: new URL('/pixel/og.png', origin).href,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: 'Glyph: belajar algoritma graf dan automata langkah demi langkah',
    twitterCard: 'summary_large_image',
  })
}
