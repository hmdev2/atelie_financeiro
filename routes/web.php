<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    foreach ([
        'aquarelas' => 'Aquarelas',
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
