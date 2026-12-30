<?php

use App\Http\Controllers\ArtworkController;
use App\Http\Controllers\ArtworkImageController;
use App\Http\Controllers\VariantController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::redirect('/', '/login')->name('home');

Route::middleware(['auth'])->group(function () {
    Route::get('dashboard', fn () => Inertia::render('dashboard'))->name('dashboard');

    Route::get('aquarelas', [ArtworkController::class, 'index'])->name('artworks.index');
    Route::get('aquarelas/criar', [ArtworkController::class, 'create'])->name('artworks.create');
    Route::post('aquarelas', [ArtworkController::class, 'store'])->name('artworks.store');
    Route::get('aquarelas/{artwork}/imagem', [ArtworkImageController::class, 'show'])->name('artworks.image');
    Route::get('aquarelas/{artwork}/editar', [ArtworkController::class, 'edit'])->name('artworks.edit');
    Route::put('aquarelas/{artwork}', [ArtworkController::class, 'update'])->name('artworks.update');
    Route::patch('aquarelas/{artwork}/arquivar', [ArtworkController::class, 'archive'])->name('artworks.archive');

    Route::get('fine-art', [VariantController::class, 'index'])->name('variants.index');
    Route::post('fine-art', [VariantController::class, 'store'])->name('variants.store');
    Route::put('fine-art/{variant}', [VariantController::class, 'update'])->name('variants.update');
    Route::patch('fine-art/{variant}/arquivar', [VariantController::class, 'archive'])->name('variants.archive');

    foreach ([
        'vendas' => 'Vendas',
        'doacoes' => 'Doações',
        'despesas' => 'Despesas',
        'relatorios' => 'Relatórios',
    ] as $slug => $title) {
        Route::get($slug, fn () => Inertia::render('module', [
            'title' => $title,
        ]))->name('modules.'.$slug);
    }
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';