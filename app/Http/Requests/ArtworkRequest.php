<?php

namespace App\Http\Requests;

use App\Enums\ArtworkType;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Log;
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
            'image.uploaded' => $this->uploadErrorMessage(),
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
    private function uploadErrorMessage(): string
    {
        $file = $this->file('image');
        $error = $file instanceof UploadedFile ? $file->getError() : null;

        return match ($error) {
            UPLOAD_ERR_INI_SIZE => 'A imagem excede o limite de upload do PHP. Reinicie o servidor pelo script de desenvolvimento.',
            UPLOAD_ERR_FORM_SIZE => 'A imagem excede o limite de tamanho permitido.',
            UPLOAD_ERR_PARTIAL => 'A imagem chegou incompleta. Selecione o arquivo novamente e tente outra vez.',
            UPLOAD_ERR_NO_TMP_DIR => 'O PHP não encontrou a pasta temporária de uploads. Inicie o servidor pelo script de desenvolvimento.',
            UPLOAD_ERR_CANT_WRITE => 'O PHP não conseguiu gravar a imagem temporária. Verifique o espaço em disco e a pasta temporária.',
            UPLOAD_ERR_EXTENSION => 'Uma extensão do PHP interrompeu o upload da imagem. Consulte o log do servidor.',
            default => 'O PHP não conseguiu receber a imagem. Selecione o arquivo novamente e consulte o log do servidor se persistir.',
        };
    }

    protected function failedValidation(Validator $validator): void
    {
        $file = $this->file('image');
        if ($file instanceof UploadedFile && ! $file->isValid()) {
            Log::warning('Falha no recebimento da imagem da aquarela.', [
                'php_upload_error' => $file->getError(),
                'upload_max_filesize' => ini_get('upload_max_filesize'),
                'post_max_size' => ini_get('post_max_size'),
            ]);
        }

        parent::failedValidation($validator);
    }
}
