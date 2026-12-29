import { Input } from '@/components/ui/input';

export function formatMoney(cents: number | null) {
    return cents === null ? '—' : new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cents / 100);
}

export function MoneyInput({ id, value, onChange }: { id: string; value: number | null; onChange: (value: number | null) => void }) {
    return <Input id={id} inputMode="numeric" value={value === null ? '' : (value / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        onChange={(event) => {
            const digits = event.target.value.replace(/\D/g, '');
            const cents = Number(digits);
            if (!digits) onChange(null);
            else if (Number.isSafeInteger(cents) && cents <= 999999999999) onChange(cents);
        }} />;
}