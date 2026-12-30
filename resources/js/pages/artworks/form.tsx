import AppLayout from '@/layouts/app-layout';
import { ArtworkImage } from '@/components/artwork-image';
import { MoneyInput } from '@/components/money-input';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import InputError from '@/components/input-error';
import { type Artwork, type ArtworkType } from '@/types/domain';
import { Head, Link, useForm } from '@inertiajs/react';
import { type FormEvent, useEffect, useState } from 'react';

export default function ArtworkForm({ artwork }: { artwork: Artwork | null }) {
    const form = useForm({
        image: null as File | null,
        title: artwork?.title ?? '', description: artwork?.description ?? '',
        type: (artwork?.type ?? 'original') as ArtworkType, dimensions: artwork?.dimensions ?? '',
        suggested_price_cents: artwork?.suggested_price_cents ?? null as number | null,
    });

    const [preview, setPreview] = useState<string | null>(null);
    useEffect(() => {
        if (!form.data.image) {
            setPreview(null);
            return;
        }
        const url = URL.createObjectURL(form.data.image);
        setPreview(url);
        return () => URL.revokeObjectURL(url);
    }, [form.data.image]);

    function submit(event: FormEvent) {
        event.preventDefault();
        if (artwork) {
            form.transform(data => ({ ...data, _method: 'put' }));
            form.post('/aquarelas/' + artwork.id, { forceFormData: true });
        } else {
            form.post('/aquarelas', { forceFormData: true });
        }
    }

    const title = artwork ? 'Editar aquarela' : 'Cadastrar aquarela';

    return <AppLayout breadcrumbs={[{ title: 'Aquarelas', href: '/aquarelas' }, { title, href: '/aquarelas' }]}>
        <Head title={title} />
        <main className="space-y-6 p-5 md:p-8">

            <h1 className="text-3xl font-semibold">{title}</h1>

            <form onSubmit={submit} className="grid max-w-xl gap-4 rounded-xl border bg-card p-6">
                <div className="grid gap-2">
                    <Label htmlFor="image">Imagem da aquarela</Label>
                    <Input id="image" type="file" accept="image/jpeg,image/png,image/webp"
                        onChange={e => {
                            const file = e.target.files?.[0] ?? null;
                            form.clearErrors('image');
                            if (file && file.size > 50 * 1024 * 1024) {
                                e.target.value = '';
                                form.setData('image', null);
                                form.setError('image', 'A imagem deve ter até 50 MB.');
                                return;
                            }
                            form.setData('image', file);
                        }} />
                    <p className="text-sm text-muted-foreground">JPG, PNG ou WebP, até 50 MB. Opcional.</p>
                    <InputError message={form.errors.image} />
                    <ArtworkImage src={preview || artwork?.image_url || null} alt="Prévia da aquarela"
                        className="max-h-64 w-full rounded-md object-contain" />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="title">Título</Label>
                    <Input id="title" value={form.data.title} onChange={e => form.setData('title', e.target.value)} />
                    <InputError message={form.errors.title} />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="type">Tipo</Label>
                    <select
                        id="type"
                        className="rounded-md border bg-background p-2"
                        value={form.data.type}
                        onChange={
                            e => {
                                const type = e.target.value as ArtworkType;
                                form.setData(data => ({
                                    ...data,
                                    type,
                                    suggested_price_cents: type === 'reproduction' ? null : data.suggested_price_cents
                                }));
                            }
                        }
                    >
                        <option value="original">Original</option>
                        <option value="reproduction">Reprodução</option>
                    </select>
                    <InputError message={form.errors.type} />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="description">Descrição</Label>
                    <Input
                        id="description"
                        value={form.data.description}
                        onChange={
                            e => form.setData('description', e.target.value)
                        }
                    />
                    <InputError message={form.errors.description} />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="dimensions">Dimensões</Label>
                    <Input
                        id="dimensions"
                        placeholder="30 × 40 cm"
                        value={form.data.dimensions}
                        onChange={e => form.setData('dimensions', e.target.value)}
                    />
                    <InputError message={form.errors.dimensions} />
                </div>
                {
                    form.data.type === 'original' &&
                    <div className="grid gap-2">
                        <Label htmlFor="price">Preço sugerido em R$</Label>
                        <MoneyInput
                            id="price"
                            value={form.data.suggested_price_cents}
                            onChange={value => form.setData('suggested_price_cents', value)}
                        />
                        <InputError message={form.errors.suggested_price_cents} />
                    </div>
                }
                <div className="flex gap-2">
                    <Button disabled={form.processing || Boolean(form.errors.image)}>Salvar</Button>
                    <Button variant="outline" asChild>
                        <Link href="/aquarelas">Voltar</Link>
                    </Button>
                </div>
            </form>
        </main>
    </AppLayout>;
}
