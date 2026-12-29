<?php

namespace App\Http\Controllers;

use App\Http\Requests\ArtworkRequest;
use App\Models\Artwork;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ArtworkController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->query('search', ''));
        $archived = $request->boolean('archived');

        $artworks = Artwork::query()
            ->when($archived, fn ($query) => $query->whereNotNull('archived_at'), fn ($query) => $query->whereNull('archived_at'))
            ->when($search !== '', fn ($query) => $query->where('title', 'like', '%'.$search.'%'))
            ->orderBy('title')->orderBy('id')
            ->paginate(15)->withQueryString();

        return Inertia::render('artworks/index', compact('artworks', 'search', 'archived'));
    }

    public function create(): Response
    {
        return Inertia::render('artworks/form', ['artwork' => null]);
    }

    public function store(ArtworkRequest $request): RedirectResponse
    {
        Artwork::create($request->validated());

        return to_route('artworks.index')->with('success', 'Aquarela cadastrada.');
    }

    public function edit(Artwork $artwork): Response
    {
        abort_if($artwork->archived_at !== null, 404);

        return Inertia::render('artworks/form', compact('artwork'));
    }

    public function update(ArtworkRequest $request, Artwork $artwork): RedirectResponse
    {
        abort_if($artwork->archived_at !== null, 404);
        if ($request->input('type') !== $artwork->type && ($artwork->variants()->exists() || $artwork->items()->exists())) {
            return back()->withErrors(['type' => 'Não é possível alterar o tipo de uma obra já utilizada.']);
        }
        $artwork->update($request->validated());

        return to_route('artworks.index')->with('success', 'Aquarela atualizada.');
    }

    public function archive(Artwork $artwork): RedirectResponse
    {
        $artwork->update(['archived_at' => now()]);

        return to_route('artworks.index')->with('success', 'Aquarela arquivada.');
    }
}