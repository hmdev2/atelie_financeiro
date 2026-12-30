<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class PayTransactionRequest extends FormRequest
{
    public function rules(): array
    {
        return ['paid_at' => ['required', 'date_format:Y-m-d']];
    }
}
