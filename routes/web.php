<?php

use App\Http\Controllers\ArtworkController;
use App\Http\Controllers\ArtworkImageController;
use App\Http\Controllers\VariantController;
use App\Http\Controllers\TransactionController;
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

    foreach (['vendas' => 'sales', 'doacoes' => 'donations'] as $path => $name) {
        Route::get($path, [TransactionController::class, 'index'])->name($name.'.index');
        Route::get($path.'/criar', [TransactionController::class, 'create'])->name($name.'.create');
        Route::post($path, [TransactionController::class, 'store'])->name($name.'.store');
    }
    Route::get('movimentacoes/{transaction}', [TransactionController::class, 'show'])->name('transactions.show');
    Route::patch('movimentacoes/{transaction}/pagar', [TransactionController::class, 'pay'])->name('transactions.pay');
    Route::patch('movimentacoes/{transaction}/cancelar', [TransactionController::class, 'cancel'])->name('transactions.cancel');

    foreach ([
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
