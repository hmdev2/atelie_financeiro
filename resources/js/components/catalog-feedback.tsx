import { usePage } from '@inertiajs/react';

export function CatalogFeedback() {
    const flash = usePage().props.flash as { success?: string } | undefined;
    return flash?.success ? <p role="status" className="rounded-lg bg-teal-100 p-3 text-sm text-teal-900">{flash.success}</p> : null;
}