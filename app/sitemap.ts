import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://technova.inc'

    const routes = [
        '',
        '/about',
        '/services',
        '/services/web-development',
        '/services/app-development',
        '/services/wordpress',
        '/services/ui-ux',
        '/services/seo',
        '/portfolio',
        '/contact',
        '/careers',
        '/blog',
    ]

    return routes.map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: route === '' ? 1 : 0.8,
    }))
}
