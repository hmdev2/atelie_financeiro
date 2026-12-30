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

export interface TransactionItem {
    id: number;
    artwork_id: number;
    product_variant_id: number | null;
    title_snapshot: string;
    description_snapshot: string | null;
    quantity: number;
    unit_price_cents: number;
    subtotal_cents: number;
}

export interface Transaction {
    id: number;
    type: TransactionType;
    date: string;
    customer_name: string | null;
    recipient_name: string | null;
    payment_method: string | null;
    payment_status: PaymentStatus | null;
    paid_at: string | null;
    cancelled_at: string | null;
    notes: string | null;
    items?: TransactionItem[];
    items_sum_subtotal_cents?: number | string | null;
}

export type CatalogArtwork = Pick<Artwork, 'id' | 'title' | 'type' | 'suggested_price_cents'>;
