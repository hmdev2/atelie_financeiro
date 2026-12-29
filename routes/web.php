<?php

use App\Http\Controllers\ArtworkController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::redirect('/', '/login')->name('home');

Route::middleware(['auth'])->group(function () {
    Route::get('dashboard', fn () => Inertia::render('dashboard'))->name('dashboard');

    Route::get('aquarelas', [ArtworkController::class, 'index'])->name('artworks.index');
    Route::get('aquarelas/criar', [ArtworkController::class, 'create'])->name('artworks.create');
    Route::post('aquarelas', [ArtworkController::class, 'store'])->name('artworks.store');
    Route::get('aquarelas/{artwork}/editar', [ArtworkController::class, 'edit'])->name('artworks.edit');
    Route::put('aquarelas/{artwork}', [ArtworkController::class, 'update'])->name('artworks.update');
    Route::patch('aquarelas/{artwork}/arquivar', [ArtworkController::class, 'archive'])->name('artworks.archive');

    foreach ([
        'fine-art' => 'Fine Art e preços',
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