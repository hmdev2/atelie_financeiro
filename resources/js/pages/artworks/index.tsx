import AppLayout from '@/layouts/app-layout';
import { ArtworkImage } from '@/components/artwork-image';
import { CatalogFeedback } from '@/components/catalog-feedback';
import { CatalogPagination } from '@/components/catalog-pagination';
import { formatMoney } from '@/components/money-input';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { type Artwork, type Paginated } from '@/types/domain';
import { Head, Link, router } from '@inertiajs/react';
import { useRef, useState } from 'react';

export default function ArtworkIndex({ artworks, search, archived }: { artworks: Paginated<Artwork>; search: string; archived: boolean }) {
    const [term, setTerm] = useState(search);
    const [selected, setSelected] = useState<Artwork | null>(null);
    const dialog = useRef<HTMLDialogElement>(null);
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
                    <thead className="bg-muted"><tr><th className="p-3">Imagem</th><th className="p-3">Título</th><th className="p-3">Tipo</th><th className="p-3">Preço sugerido</th><th className="p-3">Ações</th></tr></thead>
                    <tbody>{artworks.data.map((artwork) => <tr key={artwork.id} className="border-t">
                        <td className="p-3">{artwork.image_url
                            ? <button type="button" aria-label={'Ampliar imagem de ' + artwork.title}
                                onClick={() => { setSelected(artwork); dialog.current?.showModal(); }}
                                className="block h-16 w-16 overflow-hidden rounded-md border">
                                <ArtworkImage src={artwork.image_url} alt="" className="h-full w-full object-cover" />
                            </button>
                            : <div className="w-16 text-center"><ArtworkImage src={null} alt="" className="h-16 w-16 rounded-md border object-cover" /><span className="text-xs text-muted-foreground">Sem imagem</span></div>}
                        </td>
                        <td className="p-3 font-medium">{artwork.title}</td><td className="p-3">{artwork.type === 'original' ? 'Original' : 'Reprodução'}</td>
                        <td className="p-3">{formatMoney(artwork.suggested_price_cents)}</td>
                        <td className="p-3">{artwork.archived_at ? 'Arquivada' : <div className="flex gap-2">
                            <Button variant="outline" asChild><Link href={'/aquarelas/' + artwork.id + '/editar'}>Editar</Link></Button>
                            <Button variant="outline" onClick={() => { if (window.confirm('Arquivar esta aquarela? O histórico será mantido.')) router.patch('/aquarelas/' + artwork.id + '/arquivar'); }}>Arquivar</Button>
                        </div>}</td>
                    </tr>)}</tbody>
                </table></div>}
            <CatalogPagination page={artworks} />
            <dialog ref={dialog} onClose={() => setSelected(null)}
                className="m-auto max-h-[90vh] max-w-[90vw] rounded-xl border bg-card p-4 text-foreground backdrop:bg-black/70">
                {selected && <div className="grid gap-3">
                    <div className="flex items-center justify-between gap-4">
                        <h2 className="font-semibold">{selected.title}</h2>
                        <Button type="button" variant="outline" onClick={() => dialog.current?.close()}>Fechar</Button>
                    </div>
                    <ArtworkImage src={selected.image_url} alt={selected.title}
                        className="max-h-[75vh] max-w-[80vw] object-contain" />
                </div>}
            </dialog>
        </main>
    </AppLayout>;
}