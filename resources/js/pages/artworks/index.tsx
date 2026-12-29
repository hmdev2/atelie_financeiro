import AppLayout from '@/layouts/app-layout';
import { CatalogFeedback } from '@/components/catalog-feedback';
import { CatalogPagination } from '@/components/catalog-pagination';
import { formatMoney } from '@/components/money-input';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { type Artwork, type Paginated } from '@/types/domain';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function ArtworkIndex({ artworks, search, archived }: { artworks: Paginated<Artwork>; search: string; archived: boolean }) {
    const [term, setTerm] = useState(search);
    return <AppLayout breadcrumbs={[{ title: 'Aquarelas', href: '/aquarelas' }]}>
        <Head title="Aquarelas" />
        <main className="space-y-6 p-5 md:p-8">
            <header className="flex flex-wrap items-center justify-between gap-3">
                <div><h1 className="text-3xl font-semibold">Aquarelas</h1><p className="text-muted-foreground">Catálogo de obras do ateliê.</p></div>
                <Button asChild><Link href="/aquarelas/criar">Cadastrar aquarela</Link></Button>
            </header>
            <CatalogFeedback />
            <form className="flex flex-wrap gap-2" onSubmit={(event) => { event.preventDefault(); router.get('/aquarelas', { search: term, archived: archived ? 1 : 0 }); }}>
                <Input aria-label="Pesquisar título" className="max-w-sm" placeholder="Pesquisar pelo título" value={term} onChange={(e) => setTerm(e.target.value)} />
                <Button type="submit" variant="outline">Pesquisar</Button>
                <Button variant="outline" asChild><Link href={'/aquarelas?archived=' + (archived ? '0' : '1') + '&search=' + encodeURIComponent(term)}>{archived ? 'Ver ativas' : 'Ver arquivadas'}</Link></Button>
            </form>
            {artworks.data.length === 0 ? <p className="rounded-xl border p-6 text-muted-foreground">Nenhuma aquarela encontrada.</p> :
                <div className="overflow-x-auto rounded-xl border"><table className="w-full text-left text-sm">
                    <thead className="bg-muted"><tr><th className="p-3">Título</th><th className="p-3">Tipo</th><th className="p-3">Preço sugerido</th><th className="p-3">Ações</th></tr></thead>
                    <tbody>{artworks.data.map((artwork) => <tr key={artwork.id} className="border-t">
                        <td className="p-3 font-medium">{artwork.title}</td><td className="p-3">{artwork.type === 'original' ? 'Original' : 'Reprodução'}</td>
                        <td className="p-3">{formatMoney(artwork.suggested_price_cents)}</td>
                        <td className="p-3">{artwork.archived_at ? 'Arquivada' : <div className="flex gap-2">
                            <Button variant="outline" asChild><Link href={'/aquarelas/' + artwork.id + '/editar'}>Editar</Link></Button>
                            <Button variant="outline" onClick={() => { if (window.confirm('Arquivar esta aquarela? O histórico será mantido.')) router.patch('/aquarelas/' + artwork.id + '/arquivar'); }}>Arquivar</Button>
                        </div>}</td>
                    </tr>)}</tbody>
                </table></div>}
            <CatalogPagination page={artworks} />
        </main>
    </AppLayout>;
}