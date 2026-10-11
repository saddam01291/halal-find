import { Metadata } from 'next';
import { getCityPageBySlug, getPlacesByCity } from '@/lib/api-server';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
    const { city: citySlug } = await params;
    
    // Only handle slugs that start with 'halal-restaurants-'
    if (!citySlug.startsWith('halal-restaurants-')) {
        return {};
    }

    const slug = citySlug.replace('halal-restaurants-', '');
    const cityPage = await getCityPageBySlug(slug);

    if (!cityPage) {
        return { title: 'City Not Found | FindHalalOnly' };
    }

    return {
        title: cityPage.meta_title || `Halal Restaurants in ${cityPage.city_name} | FindHalal`,
        description: cityPage.meta_description || `Find verified Halal restaurants in ${cityPage.city_name}. Community-rated and owner-verified.`,
        openGraph: {
            title: cityPage.meta_title || `Halal Restaurants in ${cityPage.city_name}`,
            description: cityPage.meta_description || '',
            url: `https://www.findhalalonly.com/halal-restaurants-${slug}`,
            siteName: 'Find Halal',
            type: 'website',
        },
        twitter: {
            card: 'summary_large_image',
            title: cityPage.meta_title || '',
            description: cityPage.meta_description || '',
        },
        alternates: {
            canonical: `/halal-restaurants-${slug}`,
        },
    };
}

export default async function CityLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ city: string }>;
}) {
    const { city: citySlug } = await params;

    // If not a halal-restaurants- city SEO page, pass through to child routes (e.g. /[city]/[restaurant])
    if (!citySlug.startsWith('halal-restaurants-')) {
        return <>{children}</>;
    }

    const slug = citySlug.replace('halal-restaurants-', '');
    const cityPage = await getCityPageBySlug(slug);

    if (!cityPage) {
        notFound();
    }

    // JSON-LD: ItemList schema for city page
    const restaurants = await getPlacesByCity(cityPage.city_name);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: `Halal Restaurants in ${cityPage.city_name}`,
        description: cityPage.meta_description || `Verified Halal restaurants in ${cityPage.city_name}`,
        url: `https://www.findhalalonly.com/halal-restaurants-${slug}`,
        numberOfItems: restaurants.length,
        itemListElement: restaurants.slice(0, 30).map((place, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
                '@type': 'Restaurant',
                name: place.name,
                url: `https://www.findhalalonly.com/${(place.city || 'india').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}/${(place.name || 'restaurant').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${place.id}`,
                address: {
                    '@type': 'PostalAddress',
                    streetAddress: place.address || '',
                    addressLocality: place.city || cityPage.city_name,
                    addressRegion: cityPage.state || '',
                    addressCountry: cityPage.country || 'IN',
                },
                servesCuisine: ['Halal', place.cuisine || 'Halal Food'],
                ...(place.lat && place.lng ? {
                    geo: {
                        '@type': 'GeoCoordinates',
                        latitude: place.lat,
                        longitude: place.lng,
                    }
                } : {}),
                ...(place.rating ? {
                    aggregateRating: {
                        '@type': 'AggregateRating',
                        ratingValue: place.rating,
                        reviewCount: place.review_count || 1,
                        bestRating: '5',
                        worstRating: '1',
                    }
                } : {}),
            }
        })),
    };

    // FAQPage schema
    const faqSchema = cityPage.ai_faq && cityPage.ai_faq.length > 0 ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: cityPage.ai_faq.map(faq => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.a,
            }
        }))
    } : null;

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            {faqSchema && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
                />
            )}
            {children}
        </>
    );
}
