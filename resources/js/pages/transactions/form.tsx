import AppLayout from '@/layouts/app-layout';
import InputError from '@/components/input-error';
import { MoneyInput, formatMoney } from '@/components/money-input';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { type CatalogArtwork, type PaymentStatus, type ProductVariant, type TransactionType } from '@/types/domain';
import { Head, Link, useForm } from '@inertiajs/react';

type Item = { artwork_id: number; product_variant_id: number | null; quantity: number; unit_price_cents: number | null };
const emptyItem = (): Item => ({ artwork_id: 0, product_variant_id: null, quantity: 1, unit_price_cents: null });
const today = () => {
    const d = new Date();
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
};

export default function TransactionForm({ type, artworks, variants }: {
    type: TransactionType; artworks: CatalogArtwork[]; variants: ProductVariant[];
}) {
    const sale = type === 'sale';
    const path = sale ? '/vendas' : '/doacoes';
    const title = sale ? 'Nova venda' : 'Nova doação';
    const form = useForm({
        date: today(), customer_name: '', recipient_name: '', payment_method: '',
        payment_status: 'pending' as PaymentStatus, paid_at: '', notes: '', items: [emptyItem()],
    });
    const errors = form.errors as Record<string, string>;
    function changeItem(index: number, patch: Partial<Item>) {
        form.setData('items', form.data.items.map((item, i) => i === index ? { ...item, ...patch } : item));
    }
    const total = form.data.items.reduce((sum, item) => sum + (item.unit_price_cents ?? 0) * item.quantity, 0);
    return <AppLayout breadcrumbs={[{ title: sale ? 'Vendas' : 'Doações', href: path }, { title, href: path }]}>
        <Head title={title} />
        <main className="space-y-6 p-5 md:p-8">
            <h1 className="text-3xl font-semibold">{title}</h1>
            <form className="grid max-w-3xl gap-4" onSubmit={e => {
                e.preventDefault();
                form.transform(data => ({
                    date: data.date, notes: data.notes,
                    ...(sale ? { customer_name: data.customer_name, payment_method: data.payment_method,
                        payment_status: data.payment_status, ...(data.payment_status === 'paid' ? { paid_at: data.paid_at } : {}) }
                        : { recipient_name: data.recipient_name }),
                    items: data.items.map(item => ({ artwork_id: item.artwork_id, quantity: item.quantity,
                        product_variant_id: item.product_variant_id, ...(sale ? { unit_price_cents: item.unit_price_cents } : {}) })),
                }));
                form.post(path);
            }}>
                <label className="grid gap-1">Data<Input type="date" value={form.data.date} onChange={e => form.setData('date', e.target.value)} /><InputError message={errors.date} /></label>
                <label className="grid gap-1">{sale ? 'Cliente' : 'Destinatário'}
                    <Input value={sale ? form.data.customer_name : form.data.recipient_name} onChange={e => form.setData(sale ? 'customer_name' : 'recipient_name', e.target.value)} />
                    <InputError message={sale ? errors.customer_name : errors.recipient_name} />
                </label>
                {sale && <>
                    <label className="grid gap-1">Método de pagamento<Input value={form.data.payment_method} onChange={e => form.setData('payment_method', e.target.value)} /></label>
                    <label className="grid gap-1">Pagamento
                        <select className="rounded border bg-background p-2" value={form.data.payment_status} onChange={e => form.setData('payment_status', e.target.value as PaymentStatus)}>
                            <option value="pending">Pendente</option><option value="paid">Pago</option>
                        </select><InputError message={errors.payment_status} />
                    </label>
                    {form.data.payment_status === 'paid' && <label className="grid gap-1">Data do pagamento
                        <Input type="date" value={form.data.paid_at} onChange={e => form.setData('paid_at', e.target.value)} /><InputError message={errors.paid_at} />
                    </label>}
                </>}
                <label className="grid gap-1">Observações<Input value={form.data.notes} onChange={e => form.setData('notes', e.target.value)} /></label>
                <InputError message={errors.notes} />
                <h2 className="text-xl font-semibold">Itens</h2>
                <InputError message={errors.items} />
                {form.data.items.map((item, index) => {
                    const artwork = artworks.find(a => a.id === item.artwork_id);
                    const original = artwork?.type === 'original';
                    const options = variants.filter(v => v.artwork_id === item.artwork_id);
                    const prefix = 'items.' + index + '.';
                    return <section key={index} className="grid gap-3 rounded-xl border bg-card p-4">
                        <label className="grid gap-1">Obra
                            <select className="rounded border bg-background p-2" value={item.artwork_id} onChange={e => {
                                const id = Number(e.target.value);
                                const selected = artworks.find(a => a.id === id);
                                changeItem(index, { artwork_id: id, product_variant_id: null, quantity: 1,
                                    unit_price_cents: sale && selected?.type === 'original' ? selected.suggested_price_cents : null });
                            }}>
                                <option value={0}>Selecione uma obra</option>
                                {artworks.map(a => <option key={a.id} value={a.id}>{a.title} · {a.type === 'original' ? 'Original' : 'Reprodução'}</option>)}
                            </select><InputError message={errors[prefix + 'artwork_id']} />
                        </label>
                        {artwork?.type === 'reproduction' && <label className="grid gap-1">Configuração Fine Art
                            <select className="rounded border bg-background p-2" value={item.product_variant_id ?? 0} onChange={e => {
                                const variant = options.find(v => v.id === Number(e.target.value));
                                changeItem(index, { product_variant_id: variant?.id ?? null, unit_price_cents: sale ? variant?.price_cents ?? null : null });
                            }}>
                                <option value={0}>Selecione uma configuração</option>
                                {options.map(v => <option key={v.id} value={v.id}>{v.paper_type} · {v.size} · {v.frame_type}</option>)}
                            </select><InputError message={errors[prefix + 'product_variant_id']} />
                        </label>}
                        <label className="grid gap-1">Quantidade
                            <Input type="number" min={1} max={10000} disabled={original} value={item.quantity}
                                onChange={e => changeItem(index, { quantity: Number(e.target.value) })} />
                            <InputError message={errors[prefix + 'quantity']} />
                        </label>
                        {sale && <div className="grid gap-1">
                            <label htmlFor={'price-' + index}>Preço unitário</label>
                            <MoneyInput id={'price-' + index} value={item.unit_price_cents} onChange={value => changeItem(index, { unit_price_cents: value })} />
                            <InputError message={errors[prefix + 'unit_price_cents']} />
                        </div>}
                        <p>Subtotal estimado {formatMoney(sale ? (item.unit_price_cents ?? 0) * item.quantity : 0)}</p>
                        <Button type="button" variant="outline" onClick={() => form.setData('items', form.data.items.filter((_, i) => i !== index))}>Remover item</Button>
                    </section>;
                })}
                <Button type="button" variant="outline" disabled={form.data.items.length >= 100} onClick={() => form.setData('items', [...form.data.items, emptyItem()])}>Adicionar item</Button>
                <p className="font-semibold">Total estimado {formatMoney(sale ? total : 0)}</p>
                <div className="flex gap-2"><Button disabled={form.processing}>Registrar</Button><Button variant="outline" asChild><Link href={path}>Voltar</Link></Button></div>
            </form>
        </main>
    </AppLayout>;
}
