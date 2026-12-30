<?php

namespace App\Http\Controllers;

use App\Models\Artwork;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ArtworkImageController extends Controller
{
    public function show(Artwork $artwork): StreamedResponse
    {
        abort_unless($artwork->image_path && Storage::disk('local')->exists($artwork->image_path), 404);

        return Storage::disk('local')->response($artwork->image_path, null, [
            'Cache-Control' => 'private, max-age=300',
        ], 'inline');
    }
}