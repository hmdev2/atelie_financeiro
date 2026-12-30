import AppLayout from '@/layouts/app-layout';
import { CatalogFeedback } from '@/components/catalog-feedback';
import InputError from '@/components/input-error';
import { formatMoney } from '@/components/money-input';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { type Transaction } from '@/types/domain';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { localDate, statusLabel } from './index';

export default function TransactionShow({ transaction: t }: { transaction: Transaction }) {
    const sale = t.type === 'sale';
    const path = sale ? '/vendas' : '/doacoes';
    const payment = useForm({ paid_at: '' });
    const [cancelling, setCancelling] = useState(false);
    const errors = usePage().props.errors as Record<string, string>;
    const total = (t.items ?? []).reduce((sum, item) => sum + Number(item.subtotal_cents), 0);
    return <AppLayout breadcrumbs={[{ title: sale ? 'Vendas' : 'Doações', href: path }, { title: 'Detalhes', href: '/movimentacoes/' + t.id }]}>
        <Head title="Detalhes da movimentação" />
        <main className="space-y-5 p-5 md:p-8">
            <h1 className="text-3xl font-semibold">{sale ? 'Venda' : 'Doação'} #{t.id}</h1>
            <CatalogFeedback />
            {(errors.payment || errors.cancel) && <p role="alert" className="text-sm text-destructive">{errors.payment || errors.cancel}</p>}
            <section className="space-y-2 rounded-xl border bg-card p-5">
                <p>Data {localDate(t.date)}</p><p>{sale ? 'Cliente' : 'Destinatário'} {t.customer_name ?? t.recipient_name}</p>
                <p>Situação {statusLabel(t)}</p>
                {t.payment_method && <p>Método {t.payment_method}</p>}
                {t.paid_at && <p>Pagamento em {localDate(t.paid_at)}</p>}
                {t.cancelled_at && <p>Cancelada em {localDate(t.cancelled_at)}</p>}
                {t.notes && <p>Observações {t.notes}</p>}
            </section>
            <section className="space-y-3 rounded-xl border bg-card p-5">
                <h2 className="text-xl font-semibold">Itens históricos</h2>
                {t.items?.map(item => <div key={item.id} className="border-t py-3">
                    <p className="font-medium">{item.title_snapshot}</p>
                    <p className="whitespace-pre-line text-sm text-muted-foreground">{item.description_snapshot}</p>
                    <p>{item.quantity} × {formatMoney(Number(item.unit_price_cents))} = {formatMoney(Number(item.subtotal_cents))}</p>
                </div>)}
                <p className="font-semibold">Total {formatMoney(total)}</p>
            </section>
            {!t.cancelled_at && sale && t.payment_status === 'pending' && <form className="flex flex-wrap items-end gap-3" onSubmit={e => {
                e.preventDefault();
                if (window.confirm('Confirmar o pagamento integral desta venda?')) payment.patch('/movimentacoes/' + t.id + '/pagar');
            }}>
                <label className="grid gap-1">Data do pagamento<Input type="date" required value={payment.data.paid_at} onChange={e => payment.setData('paid_at', e.target.value)} />
                    <InputError message={payment.errors.paid_at} /></label>
                <Button disabled={payment.processing}>Marcar como paga</Button>
            </form>}
            {!t.cancelled_at && <Button variant="outline" disabled={cancelling} onClick={() => {
                if (window.confirm('Cancelar esta movimentação? O histórico será preservado.')) router.patch('/movimentacoes/' + t.id + '/cancelar', {}, {
                    onStart: () => setCancelling(true), onFinish: () => setCancelling(false),
                });
            }}>Cancelar movimentação</Button>}
            <Button variant="outline" asChild><Link href={path}>Voltar</Link></Button>
        </main>
    </AppLayout>;
}
