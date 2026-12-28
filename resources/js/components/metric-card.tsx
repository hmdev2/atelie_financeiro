export function MetricCard({ title, value, detail }: { title: string; value: string; detail: string }) {
    return (
        <section className="rounded-xl border border-teal-900/10 bg-white p-5 shadow-sm dark:bg-card">
            <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
            <p className="mt-3 text-2xl font-semibold tracking-tight">{value}</p>
            <p className="mt-2 text-xs text-muted-foreground">{detail}</p>
        </section>
    );
}
