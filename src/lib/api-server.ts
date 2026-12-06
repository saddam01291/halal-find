import { createClient } from '@supabase/supabase-js';
import { DbPlace } from './supabase';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Create a standard server/node client for data fetching in Server Components
export const supabaseServer = createClient(supabaseUrl, supabaseAnonKey);

export const PLACE_LIST_COLUMNS = 'id, created_at, slug, name, cuisine, address, city, rating, review_count, image, lat, lng, tags, verified, verification_status, halal_status, halal_source, serves_alcohol, phone, email';

export async function getPlacesServer(): Promise<DbPlace[]> {
    // Prioritize verified & OSM-tagged halal spots first, then top-rated
    const { data, error } = await supabaseServer
        .from('places')
        .select(PLACE_LIST_COLUMNS)
        .not('address', 'is', null)
        .neq('address', '')
        .neq('address', 'Address not listed')
        .order('verified', { ascending: false })
        .order('rating', { ascending: false })
        .order('review_count', { ascending: false })
        .limit(1000);

    if (error) {
        console.error('Error fetching places on server:', error);
        return [];
    }
    return data || [];
}

export async function getPlaceByIdServer(id: string): Promise<DbPlace | null> {
    const { data, error } = await supabaseServer
        .from('places')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        console.error('Error fetching place on server:', error);
        return null;
    }
    return data || null;
}

export async function getPlaceByCityAndSlugServer(city: string, slug: string): Promise<DbPlace | null> {
    // Decode city from URL format back to plain text (e.g., "new-delhi" → "new delhi")
    const cityText = city.replace(/-/g, ' ');

    // 1. Primary lookup: slug + city (case-insensitive)
    const { data, error } = await supabaseServer
        .from('places')
        .select('*')
        .ilike('city', cityText)
        .eq('slug', slug)
        .maybeSingle();

    if (data) return data;

    if (error) console.error('Error fetching place by city+slug:', error);

    // 2. Fallback: slug only (in case city stored differently)
    const { data: bySlugOnly, error: slugError } = await supabaseServer
        .from('places')
        .select('*')
        .eq('slug', slug)
        .maybeSingle();

    if (bySlugOnly) return bySlugOnly;
    if (slugError) console.error('Error fetching place by slug only:', slugError);

    // 3. Last resort: try matching by name derived from slug
    const nameGuess = slug.replace(/-/g, ' ');
    const { data: byName } = await supabaseServer
        .from('places')
        .select('*')
        .ilike('city', cityText)
        .ilike('name', nameGuess)
        .maybeSingle();

    return byName || null;
}


export async function getReviewsForPlaceServer(placeId: string): Promise<any[]> {
    const { data, error } = await supabaseServer
        .from('reviews')
        .select('*')
        .eq('place_id', placeId)
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching reviews on server:', error);
        return [];
    }
    return data || [];
}

export async function searchPlacesServer(query: string, coords?: { lat: number; lng: number }): Promise<DbPlace[]> {
    const trimmed = (query || '').trim();
    if (!trimmed) {
        const { data, error } = await supabaseServer
            .from('places')
            .select(PLACE_LIST_COLUMNS)
            .not('address', 'is', null)
            .neq('address', '')
            .neq('address', 'Address not listed')
            .order('verified', { ascending: false })
            .order('rating', { ascending: false })
            .order('review_count', { ascending: false })
            .limit(100);

        if (error || !data) {
            console.error('Error fetching places for search on server:', error);
            return [];
        }
        return data;
    }

    // Sanitize for PostgREST .or() filter syntax
    const safeTerm = trimmed.replace(/[,()%*]/g, ' ').replace(/\s+/g, ' ').trim();
    const { data, error } = await supabaseServer
        .from('places')
        .select(PLACE_LIST_COLUMNS)
        .not('address', 'is', null)
        .neq('address', '')
        .neq('address', 'Address not listed')
        .or(`name.ilike.%${safeTerm}%,city.ilike.%${safeTerm}%,address.ilike.%${safeTerm}%,cuisine.ilike.%${safeTerm}%`)
        .order('verified', { ascending: false })
        .order('rating', { ascending: false })
        .order('review_count', { ascending: false })
        .limit(150);

    if (error) {
        console.error('Error searching places on server:', error);
        return [];
    }

    if (data && data.length > 0) {
        return data;
    }

    // Multi-word fallback: match primary token (e.g. "Biryani London" -> matches either token)
    const tokens = safeTerm.split(' ').filter(t => t.length >= 3);
    if (tokens.length > 1) {
        const orClauses = tokens
            .slice(0, 3)
            .flatMap(t => [`name.ilike.%${t}%`, `city.ilike.%${t}%`, `cuisine.ilike.%${t}%`])
            .join(',');
        const { data: tokenData } = await supabaseServer
            .from('places')
            .select(PLACE_LIST_COLUMNS)
            .not('address', 'is', null)
            .neq('address', '')
            .neq('address', 'Address not listed')
            .or(orClauses)
            .order('verified', { ascending: false })
            .order('rating', { ascending: false })
            .limit(100);

        if (tokenData) {
            return tokenData.filter(p => {
                const hay = `${p.name || ''} ${p.city || ''} ${p.address || ''} ${p.cuisine || ''}`.toLowerCase();
                return tokens.every(t => hay.includes(t.toLowerCase()));
            });
        }
    }

    return [];
}

export async function getAllPlaceIdsForSitemap(): Promise<{ id: string, name: string | null, city: string | null, slug: string | null, created_at: string | null }[]> {
    const PAGE_SIZE = 1000;
    const all: { id: string, name: string | null, city: string | null, slug: string | null, created_at: string | null }[] = [];
    for (let page = 0; page < 50; page++) {
        const from = page * PAGE_SIZE;
        const to = from + PAGE_SIZE - 1;
        const { data, error } = await supabaseServer
            .from('places')
            .select('id, name, city, slug, created_at')
            .not('slug', 'is', null)
            .order('created_at', { ascending: false })
            .range(from, to);

        if (error) {
            console.error('Error fetching place IDs for sitemap:', error);
            break;
        }
        if (!data || data.length === 0) break;
        all.push(...data);
        if (data.length < PAGE_SIZE) break;
    }
    return all;
}

// ─── City SEO Pages ──────────────────────

export interface SeoCityPage {
    id: string;
    city_slug: string;
    city_name: string;
    state: string | null;
    country: string | null;
    restaurant_count: number;
    top_cuisines: string[];
    top_restaurants: any[];
    ai_intro: string | null;
    ai_faq: { q: string; a: string }[];
    meta_title: string | null;
    meta_description: string | null;
    nearby_cities: { name: string; slug: string; count: number }[];
    avg_rating: number;
    generated_at: string;
    image_url: string | null;
}

export async function getCityPageBySlug(slug: string): Promise<SeoCityPage | null> {
    const { data, error } = await supabaseServer
        .from('seo_city_pages')
        .select('*')
        .eq('city_slug', slug)
        .single();

    if (error) {
        console.error('Error fetching city page:', error);
        return null;
    }
    return data || null;
}

export async function getPlacesByCity(cityName: string): Promise<DbPlace[]> {
    const { data, error } = await supabaseServer
        .from('places')
        .select(PLACE_LIST_COLUMNS)
        .ilike('city', cityName)
        .not('address', 'is', null)
        .neq('address', '')
        .neq('address', 'Address not listed')
        .order('verified', { ascending: false })
        .order('rating', { ascending: false })
        .order('review_count', { ascending: false })
        .limit(100);

    if (error) {
        console.error('Error fetching places by city:', error);
        return [];
    }
    return data || [];
}

export async function getAllCitySlugsForSitemap(): Promise<{ city_slug: string; generated_at: string | null }[]> {
    const { data, error } = await supabaseServer
        .from('seo_city_pages')
        .select('city_slug, generated_at')
        .order('restaurant_count', { ascending: false })
        .limit(10000);

    if (error) {
        console.error('Error fetching city slugs for sitemap:', error);
        return [];
    }
    return data || [];
}

export async function getPopularCitiesServer(): Promise<{ city_name: string, city_slug: string, restaurant_count: number }[]> {
    const { data, error } = await supabaseServer
        .from('seo_city_pages')
        .select('city_name, city_slug, restaurant_count')
        .order('restaurant_count', { ascending: false })
        .limit(12);

    if (error) {
        console.error('Error fetching popular cities on server:', error);
        return [];
    }
    return data || [];
}
