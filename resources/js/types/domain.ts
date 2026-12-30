export type ArtworkType = 'original' | 'reproduction';
export type TransactionType = 'sale' | 'donation';
export type PaymentStatus = 'pending' | 'paid';

export interface Artwork {
    id: number;
    title: string;
    description: string | null;
    type: ArtworkType;
    dimensions: string | null;
    status: string;
    suggested_price_cents: number | null;
    image_url: string | null;
    archived_at: string | null;
}

export interface ProductVariant {
    id: number;
    artwork_id: number;
    paper_type: string;
    size: string;
    frame_type: string;
    price_cents: number;
    is_active: boolean;
    archived_at: string | null;
    artwork?: Artwork;
}

export interface Paginated<T> {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    links: { url: string | null; label: string; active: boolean }[];
}

export interface ArtworkForm {
    title: string;
    description: string;
    type: ArtworkType;
    dimensions: string;
    suggested_price_cents: number | null;
}

export interface VariantForm {
    artwork_id: number;
    paper_type: string;
    size: string;
    frame_type: string;
    price_cents: number | null;
}