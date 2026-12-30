<?php

namespace App\Actions\Transactions;

use App\Enums\TransactionType;
use App\Models\Artwork;
use App\Models\ProductVariant;
use App\Models\Transaction;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class RegisterTransaction
{
    public function execute(TransactionType $type, array $data): Transaction
    {
        return DB::transaction(function () use ($type, $data) {
            // The initial write acquires SQLite's write lock before availability is read.
            $transaction = Transaction::create([
                'type' => $type->value, 'date' => $data['date'],
                'customer_name' => $data['customer_name'] ?? null,
                'recipient_name' => $data['recipient_name'] ?? null,
                'payment_method' => $data['payment_method'] ?? null,
                'payment_status' => $type === TransactionType::Sale ? $data['payment_status'] : null,
                'paid_at' => $type === TransactionType::Sale ? ($data['paid_at'] ?? null) : null,
                'notes' => $data['notes'] ?? null,
            ]);
            $ids = collect($data['items'])->pluck('artwork_id')->unique()->sort()->values();
            $artworks = Artwork::whereIn('id', $ids)->orderBy('id')->lockForUpdate()->get()->keyBy('id');
            $variantIds = collect($data['items'])->pluck('product_variant_id')->filter()->unique()->sort();
            $variants = ProductVariant::whereIn('id', $variantIds)->orderBy('id')->lockForUpdate()->get()->keyBy('id');
            $seen = [];
            $total = 0;
            foreach ($data['items'] as $index => $item) {
                $fail = function (string $field, string $message) use ($index) {
                    throw ValidationException::withMessages(["items.$index.$field" => $message]);
                };
                $artwork = $artworks->get($item['artwork_id']);
                if (! $artwork || $artwork->archived_at) {
                    $fail('artwork_id', 'Selecione uma obra ativa.');
                }
                $variant = null;
                if ($artwork->type === 'original') {
                    if (! empty($item['product_variant_id']) || (int) $item['quantity'] !== 1) {
                        $fail('quantity', 'Originais exigem quantidade 1 e não possuem configuração.');
                    }
                    if (isset($seen[$artwork->id]) || $artwork->items()->whereHas('transaction', fn ($q) => $q->whereNull('cancelled_at'))->exists()) {
                        $fail('artwork_id', 'Este original já participa de uma movimentação ativa.');
                    }
                    $seen[$artwork->id] = true;
                } elseif ($artwork->type === 'reproduction') {
                    $variant = $variants->get($item['product_variant_id'] ?? 0);
                    if (! $variant || $variant->artwork_id != $artwork->id || $variant->archived_at || ! $variant->is_active) {
                        $fail('product_variant_id', 'Selecione uma configuração ativa desta obra.');
                    }
                } else {
                    $fail('artwork_id', 'Tipo de obra inválido.');
                }
                $price = $type === TransactionType::Donation ? 0 : (int) $item['unit_price_cents'];
                $quantity = (int) $item['quantity'];
                // Bound the multiplication before computing the subtotal.
                if ($price > intdiv(999999999999 - $total, $quantity)) {
                    $fail('unit_price_cents', 'O total excede o limite permitido.');
                }
                $subtotal = $price * $quantity;
                $total += $subtotal;
                $description = array_filter([
                    $artwork->description, $artwork->dimensions,
                    $variant ? "Papel: {$variant->paper_type}; tamanho: {$variant->size}; moldura: {$variant->frame_type}" : null,
                ], fn ($value) => $value !== null && $value !== '');
                $transaction->items()->create([
                    'artwork_id' => $artwork->id, 'product_variant_id' => $variant?->id,
                    'title_snapshot' => $artwork->title,
                    'description_snapshot' => $description ? implode("\n", $description) : null,
                    'quantity' => $quantity, 'unit_price_cents' => $price, 'subtotal_cents' => $subtotal,
                ]);
            }
            return $transaction->load('items');
        }, 5);
    }
}
