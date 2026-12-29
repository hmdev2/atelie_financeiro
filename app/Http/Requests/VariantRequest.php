<?php

namespace App\Http\Requests;

use App\Enums\ArtworkType;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class VariantRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'artwork_id' => ['required', 'integer', Rule::exists('artworks', 'id')
                ->where('type', ArtworkType::Reproduction->value)->whereNull('archived_at')],
            'paper_type' => ['required', 'string', 'max:255'],
            'size' => ['required', 'string', 'max:255'],
            'frame_type' => ['required', 'string', 'max:255'],
            'price_cents' => ['required', 'integer', 'min:0', 'max:999999999999'],
        ];
    }

    public function messages(): array
    {
        return [
            'artwork_id.exists' => 'Selecione uma reprodução ativa.',
            'artwork_id.required' => 'Selecione uma reprodução.',
            'price_cents.required' => 'Informe o preço.',
            'price_cents.integer' => 'Informe um preço válido.',
        ];
    }
}