<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class TransactionRequest extends FormRequest
{
    public function rules(): array
    {
        $sale = $this->routeIs('sales.store');
        return [
            'date' => ['required', 'date_format:Y-m-d'],
            'customer_name' => [$sale ? 'required' : 'prohibited', 'string', 'max:255'],
            'recipient_name' => [$sale ? 'prohibited' : 'required', 'string', 'max:255'],
            'payment_method' => [$sale ? 'nullable' : 'prohibited', 'string', 'max:255'],
            'payment_status' => [$sale ? 'required' : 'prohibited', Rule::in(['pending', 'paid'])],
            'paid_at' => [$sale && $this->input('payment_status') === 'paid' ? 'required' : 'prohibited', 'date_format:Y-m-d'],
            'notes' => ['nullable', 'string', 'max:5000'],
            'items' => ['required', 'array', 'min:1', 'max:100'],
            'items.*' => ['array:artwork_id,product_variant_id,quantity,unit_price_cents'],
            'items.*.artwork_id' => ['required', 'integer'],
            'items.*.product_variant_id' => ['nullable', 'integer'],
            'items.*.quantity' => ['required', 'integer', 'min:1', 'max:10000'],
            'items.*.unit_price_cents' => [$sale ? 'required' : 'prohibited', 'integer', 'min:0', 'max:999999999999'],
        ];
    }
}
