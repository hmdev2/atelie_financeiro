import { Link } from '@inertiajs/react';
import { type Paginated } from '@/types/domain';

export function CatalogPagination({ page }: { page: Paginated<unknown> }) {
    if (page.last_page <= 1) return null;
    const previous = page.links[0]?.url;
    const next = page.links[page.links.length - 1]?.url;
    return <nav aria-label="Paginação" className="flex items-center justify-between gap-3 text-sm">
        {previous ? <Link className="rounded border px-3 py-2" href={previous}>Anterior</Link> : <span />}
        <span>Página {page.current_page} de {page.last_page}</span>
        {next ? <Link className="rounded border px-3 py-2" href={next}>Próxima</Link> : <span />}
    </nav>;
}