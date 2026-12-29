import AppLayout from '@/layouts/app-layout';
import { CatalogFeedback } from '@/components/catalog-feedback';
import { CatalogPagination } from '@/components/catalog-pagination';
import { MoneyInput, formatMoney } from '@/components/money-input';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { type Artwork, type Paginated, type ProductVariant } from '@/types/domain';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { type FormEvent } from 'react';

type Choice = Pick<Artwork, 'id' | 'title'>;
type VariantRow = ProductVariant & { artwork: Artwork };

function PriceEditor({ variant }: { variant: VariantRow }) {
    const form = useForm({ price_cents: variant.price_cents as number | null });
    return <form className="flex flex-wrap items-center gap-2" onSubmit={(event: FormEvent) => { event.preventDefault(); form.put('/fine-art/' + variant.id); }}>
        <MoneyInput id={'price-' + variant.id} value={form.data.price_cents} onChange={value => form.setData('price_cents', value)} />
        <Button variant="outline" disabled={form.processing}>Salvar preço</Button>
        <InputError message={form.errors.price_cents} />
    </form>;
}

export default function VariantIndex({ variants, artworks, archived, artworkId }: {
    variants: Paginated<VariantRow>; artworks: Choice[]; archived: boolean; artworkId: number;
}) {
    const form = useForm({ artwork_id: artworkId || 0, paper_type: '', size: '', frame_type: '', price_cents: null as number | null });
    function submit(event: FormEvent) {
        event.preventDefault();
        form.post('/fine-art', { onSuccess: () => form.reset('paper_type', 'size', 'frame_type', 'price_cents') });
    }
    return <AppLayout breadcrumbs={[{ title: 'Fine Art e preços', href: '/fine-art' }]}>
        <Head title="Fine Art e preços" />
        <main className="space-y-6 p-5 md:p-8">
            <header><h1 className="text-3xl font-semibold">Fine Art e preços</h1><p className="text-muted-foreground">Configurações de reprodução e seus preços.</p></header>
            <CatalogFeedback />
            {artworks.length > 0 && <details className="rounded-xl border bg-card p-5">
                <summary className="cursor-pointer font-medium">Cadastrar configuração</summary>
                <form onSubmit={submit} className="mt-4 grid max-w-xl gap-4">
                    <div className="grid gap-2"><Label htmlFor="artwork">Reprodução</Label>
                        <select id="artwork" className="rounded-md border bg-background p-2" value={form.data.artwork_id} onChange={e => form.setData('artwork_id', Number(e.target.value))}>
                            <option value={0}>Selecione uma reprodução</option>{artworks.map(a => <option key={a.id} value={a.id}>{a.title}</option>)}
                        </select><InputError message={form.errors.artwork_id} /></div>
                    {(['paper_type', 'size', 'frame_type'] as const).map((field, i) => <div key={field} className="grid gap-2">
                        <Label htmlFor={field}>{['Papel', 'Tamanho', 'Moldura'][i]}</Label>
                        <Input id={field} value={form.data[field]} onChange={e => form.setData(field, e.target.value)} />
                        <InputError message={form.errors[field]} />
                    </div>)}
                    <div className="grid gap-2"><Label htmlFor="variant-price">Preço em R$</Label>
                        <MoneyInput id="variant-price" value={form.data.price_cents} onChange={value => form.setData('price_cents', value)} />
                        <InputError message={form.errors.price_cents} /></div>
                    <Button disabled={form.processing}>Cadastrar configuração</Button>
                </form>
            </details>}
            {artworks.length === 0 && <p className="rounded-lg border p-4">Cadastre uma reprodução em Aquarelas para criar configurações. <Link className="underline" href="/aquarelas/criar">Cadastrar aquarela</Link></p>}
            <div className="flex flex-wrap gap-2">
                <Button variant="outline" asChild><Link href={'/fine-art?archived=' + (archived ? '0' : '1')}>{archived ? 'Ver ativas' : 'Ver arquivadas'}</Link></Button>
            </div>
            {variants.data.length === 0 ? <p className="text-muted-foreground">Nenhuma configuração encontrada.</p> :
                <div className="space-y-3">{variants.data.map(variant => <article key={variant.id} className="space-y-3 rounded-xl border bg-card p-4">
                    <h2 className="font-semibold">{variant.artwork.title}</h2>
                    <p className="text-sm text-muted-foreground">{variant.paper_type} · {variant.size} · {variant.frame_type}</p>
                    {archived || variant.archived_at ? <p>{formatMoney(variant.price_cents)} · Arquivada</p> : <>
                        <PriceEditor variant={variant} />
                        <Button variant="outline" onClick={() => { if (window.confirm('Arquivar esta configuração? O histórico será mantido.')) router.patch('/fine-art/' + variant.id + '/arquivar'); }}>Arquivar</Button>
                    </>}
                </article>)}</div>}
            <CatalogPagination page={variants} />
        </main>
    </AppLayout>;
}