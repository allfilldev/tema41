import type { MetadataRoute } from 'next'

/** Demo dengan brand fiktif: disembunyikan dari mesin pencari. Tanpa sitemap. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', disallow: '/' } }
}
