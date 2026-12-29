<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class VariantPriceRequest extends FormRequest
{
    public function rules(): array
    {
        return ['price_cents' => ['required', 'integer', 'min:0', 'max:999999999999']];
    }
}