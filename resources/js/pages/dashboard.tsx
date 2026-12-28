import { MetricCard } from '@/components/metric-card';
import AppLayout from '@/layouts/app-layout';
import { modules } from '@/lib/modules';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Dashboard() {
    const preview = usePage().props.preview === true;
    const home = preview ? '/demonstracao' : '/dashboard';
    return (
        <AppLayout breadcrumbs={[{ title: 'Visão geral', href: home }]}>
            <Head title="Visão geral" />
            <main className="space-y-8 p-5 md:p-8">
                <header className="space-y-2">
                    {preview && <p className="inline-block rounded-full bg-teal-100 px-3 py-1 text-xs font-medium text-teal-900">Prévia visual · dados fictícios</p>}
                    <p className="text-sm font-medium text-teal-700 dark:text-teal-400">Ateliê Financeiro</p>
                    <h1 className="text-3xl font-semibold tracking-tight">Visão geral</h1>
                    <p className="text-muted-foreground">Acompanhe a organização financeira do seu ateliê.</p>
                </header>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {['Total vendido', 'Total recebido', 'Total de despesas', 'Gastos com doações', 'Resultado estimado'].map((title, index) => (
                        <MetricCard key={title} title={title} value={preview ? ['R$ 2.450,00', 'R$ 1.850,00', 'R$ 430,00', 'R$ 65,00', 'R$ 2.020,00'][index] : '—'} detail={preview ? 'Exemplo ilustrativo' : 'Indicador disponível após o registro de movimentações'} />
                    ))}
                </div>
                <section>
                    <h2 className="mb-4 text-xl font-semibold">Áreas do ateliê</h2>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {modules.map(({ title, url, icon: Icon }) => (
                            <Link key={url} href={preview ? `/demonstracao${url}` : url} className="flex items-center gap-3 rounded-lg border bg-card p-4 font-medium hover:border-teal-600">
                                <Icon className="size-5 text-teal-700 dark:text-teal-400" />{title}
                            </Link>
                        ))}
                    </div>
                </section>
            </main>
        </AppLayout>
    );
}
