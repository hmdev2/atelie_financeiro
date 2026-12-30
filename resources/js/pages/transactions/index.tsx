import AppLayout from '@/layouts/app-layout';
import { CatalogFeedback } from '@/components/catalog-feedback';
import { CatalogPagination } from '@/components/catalog-pagination';
import { formatMoney } from '@/components/money-input';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { type Paginated, type Transaction, type TransactionType } from '@/types/domain';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export const localDate = (date: string) => date.slice(0, 10).split('-').reverse().join('/');
export const statusLabel = (t: Transaction) => t.cancelled_at ? 'Cancelada' : t.type === 'donation' ? 'Registrada' : t.payment_status === 'paid' ? 'Paga' : 'Pendente';

export default function TransactionIndex({ type, transactions, filters }: {
    type: TransactionType; transactions: Paginated<Transaction>; filters: { from?: string; to?: string; status?: string };
}) {
    const sale = type === 'sale';
    const path = sale ? '/vendas' : '/doacoes';
    const title = sale ? 'Vendas' : 'Doações';
    const [values, setValues] = useState({ from: filters.from ?? '', to: filters.to ?? '', status: filters.status ?? '' });
    return <AppLayout breadcrumbs={[{ title, href: path }]}>
        <Head title={title} />
        <main className="space-y-6 p-5 md:p-8">
            <header className="flex items-center justify-between gap-3">
                <h1 className="text-3xl font-semibold">{title}</h1>
                <Button asChild><Link href={path + '/criar'}>{sale ? 'Nova venda' : 'Nova doação'}</Link></Button>
            </header>
            <CatalogFeedback />
            <form className="flex flex-wrap items-end gap-3" onSubmit={e => { e.preventDefault(); router.get(path, values); }}>
                <label className="grid gap-1 text-sm">De<Input type="date" value={values.from} onChange={e => setValues({ ...values, from: e.target.value })} /></label>
                <label className="grid gap-1 text-sm">Até<Input type="date" value={values.to} onChange={e => setValues({ ...values, to: e.target.value })} /></label>
                <label className="grid gap-1 text-sm">Situação
                    <select className="rounded-md border bg-background p-2" value={values.status} onChange={e => setValues({ ...values, status: e.target.value })}>
                        <option value="">Todas</option><option value="active">Ativas</option><option value="cancelled">Canceladas</option>
                        {sale && <><option value="pending">Pendentes</option><option value="paid">Pagas</option></>}
                    </select>
                </label>
                <Button variant="outline">Filtrar</Button>
            </form>
            {transactions.data.length === 0 ? <p className="rounded-xl border p-6">Nenhuma movimentação encontrada.</p> :
                <div className="overflow-x-auto rounded-xl border"><table className="w-full text-left text-sm">
                    <thead className="bg-muted"><tr>{['Data', sale ? 'Cliente' : 'Destinatário', 'Situação', 'Total', ''].map((h, i) => <th key={i} className="p-3">{h}</th>)}</tr></thead>
                    <tbody>{transactions.data.map(t => <tr key={t.id} className="border-t">
                        <td className="p-3">{localDate(t.date)}</td><td className="p-3">{t.customer_name ?? t.recipient_name}</td>
                        <td className="p-3">{statusLabel(t)}</td><td className="p-3">{formatMoney(Number(t.items_sum_subtotal_cents ?? 0))}</td>
                        <td className="p-3"><Button variant="outline" asChild><Link href={'/movimentacoes/' + t.id}>Detalhes</Link></Button></td>
                    </tr>)}</tbody>
                </table></div>}
            <CatalogPagination page={transactions} />
        </main>
    </AppLayout>;
}
