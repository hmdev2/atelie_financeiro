<?php

namespace App\Http\Requests;

use App\Enums\ArtworkType;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ArtworkRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:51200'],
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'type' => ['required', Rule::enum(ArtworkType::class)],
            'dimensions' => ['nullable', 'string', 'max:255'],
            'suggested_price_cents' => [
                'nullable', 'required_if:type,original', 'integer', 'min:0', 'max:999999999999',
                Rule::prohibitedIf($this->input('type') === 'reproduction' && $this->input('suggested_price_cents') !== null),
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'image.uploaded' => 'O PHP não conseguiu receber a imagem. Verifique o limite de upload do servidor e tente novamente.',
            'image.image' => 'Envie uma imagem válida.',
            'image.mimes' => 'Use uma imagem JPG, PNG ou WebP.',
            'image.max' => 'A imagem deve ter até 50 MB.',
            'title.required' => 'Informe o título da aquarela.',
            'type.required' => 'Selecione o tipo de aquarela.',
            'suggested_price_cents.required_if' => 'Informe o preço sugerido do original.',
            'suggested_price_cents.integer' => 'Informe um preço válido.',
            'suggested_price_cents.min' => 'O preço não pode ser negativo.',
            'suggested_price_cents.prohibited' => 'Reproduções usam os preços das configurações Fine Art.',
        ];
    }
}
