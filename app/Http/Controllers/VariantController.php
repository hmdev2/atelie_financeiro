<?php

namespace App\Http\Controllers;

use App\Enums\ArtworkType;
use App\Http\Requests\VariantPriceRequest;
use App\Http\Requests\VariantRequest;
use App\Models\Artwork;
use App\Models\ProductVariant;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class VariantController extends Controller
{
    public function index(Request $request): Response
    {
        $archived = $request->boolean('archived');
        $artworkId = $request->integer('artwork_id');
        $variants = ProductVariant::query()->with('artwork')
            ->where(function ($query) use ($archived) {
                if ($archived) {
                    $query->whereNotNull('archived_at')->orWhereHas('artwork', fn ($q) => $q->whereNotNull('archived_at'));
                } else {
                    $query->whereNull('archived_at')->where('is_active', true)
                        ->whereHas('artwork', fn ($q) => $q->whereNull('archived_at'));
                }
            })
            ->when($artworkId, fn ($query) => $query->where('artwork_id', $artworkId))
            ->orderBy('id', 'desc')->paginate(15)->withQueryString();

        return Inertia::render('variants/index', [
            'variants' => $variants, 'archived' => $archived, 'artworkId' => $artworkId,
            'artworks' => $this->availableArtworks(),
        ]);
    }

    private function availableArtworks()
    {
        return Artwork::query()->where('type', ArtworkType::Reproduction->value)
            ->whereNull('archived_at')->orderBy('title')->get(['id', 'title']);
    }

    public function store(VariantRequest $request): RedirectResponse
    {
        try {
            ProductVariant::create($request->validated());
        } catch (UniqueConstraintViolationException) {
            return back()->withErrors(['paper_type' => 'Esta combinação já está cadastrada para a obra.']);
        }

        return to_route('variants.index')->with('success', 'Configuração cadastrada.');
    }

    public function update(VariantPriceRequest $request, ProductVariant $variant): RedirectResponse
    {
        abort_if($variant->archived_at !== null || $variant->artwork->archived_at !== null, 404);
        $variant->update($request->validated());

        return to_route('variants.index')->with('success', 'Preço atualizado.');
    }

    public function archive(ProductVariant $variant): RedirectResponse
    {
        $variant->update(['archived_at' => now(), 'is_active' => false]);

        return to_route('variants.index')->with('success', 'Configuração arquivada.');
    }
}