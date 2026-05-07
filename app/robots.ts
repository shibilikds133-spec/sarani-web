import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
<<<<<<< HEAD
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://sarani-web-master.vercel.app'
=======
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://sarani.in'
>>>>>>> c0850740193028891a21bcd41de25e2609bda39d

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/api/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
