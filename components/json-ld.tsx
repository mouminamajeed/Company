export function JsonLd() {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'TechNova',
        url: 'https://technova.inc',
        logo: 'https://technova.inc/logo.png',
        description: 'Expert web development, app development, and digital marketing services.',
        address: {
            '@type': 'PostalAddress',
            streetAddress: '123 Tech Park Avenue',
            addressLocality: 'Silicon Valley',
            addressRegion: 'CA',
            postalCode: '94000',
            addressCountry: 'US'
        },
        contactPoint: {
            '@type': 'ContactPoint',
            telephone: '+1-555-123-4567',
            contactType: 'Sales'
        },
        sameAs: [
            'https://twitter.com/technova',
            'https://linkedin.com/company/technova',
            'https://github.com/technova'
        ]
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    )
}
