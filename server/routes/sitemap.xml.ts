import { escapeXml, siteOrigin, sitePaths } from '../utils/site'

export default defineEventHandler((event) => {
  const origin = siteOrigin(event)
  const urls = sitePaths().map(path => `  <url><loc>${escapeXml(new URL(path, origin).href)}</loc></url>`)
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls, '</urlset>', ''].join('\n')
})
