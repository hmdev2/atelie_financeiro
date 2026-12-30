<?php

namespace App\Actions\Transactions;

use App\Models\Transaction;
use Illuminate\Validation\ValidationException;

class UpdateTransactionState
{
    public function pay(Transaction $transaction, string $date): void
    {
        $updated = Transaction::whereKey($transaction->id)->where('type', 'sale')
            ->where('payment_status', 'pending')->whereNull('cancelled_at')
            ->update(['payment_status' => 'paid', 'paid_at' => $date]);
        if (! $updated) {
            throw ValidationException::withMessages(['payment' => 'Somente vendas pendentes e ativas podem ser pagas.']);
        }
    }

    public function cancel(Transaction $transaction): void
    {
        $updated = Transaction::whereKey($transaction->id)->whereNull('cancelled_at')
            ->update(['cancelled_at' => now()]);
        if (! $updated) {
            throw ValidationException::withMessages(['cancel' => 'Esta movimentação já foi cancelada.']);
        }
    }
}
