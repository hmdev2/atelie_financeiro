import AppLayout from '@/layouts/app-layout';
import { Head, usePage } from '@inertiajs/react';

export default function Module({ title }: { title: string }) {
    const { url, props } = usePage();
    const preview = props.preview === true;
    return (
        <AppLayout breadcrumbs={[{ title: 'Visão geral', href: preview ? '/demonstracao' : '/dashboard' }, { title, href: url }]}>
            <Head title={title} />
            <main className="space-y-5 p-5 md:p-8">
                <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
                {preview && <p className="text-sm text-teal-700">Prévia visual · dados fictícios</p>}
                <section className="rounded-xl border bg-card p-6">
                    <h2 className="font-medium">Área em preparação</h2>
                    <p className="mt-2 text-sm text-muted-foreground">Os registros desta área estarão disponíveis em uma próxima etapa.</p>
                </section>
            </main>
        </AppLayout>
    );
}
