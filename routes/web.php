<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::redirect('/', '/demonstracao')->name('home');

$modules = [
    'aquarelas' => 'Aquarelas',
    'fine-art' => 'Fine Art e preços',
    'vendas' => 'Vendas',
    'doacoes' => 'Doações',
    'despesas' => 'Despesas',
    'relatorios' => 'Relatórios',
];

Route::get('demonstracao', fn () => Inertia::render('dashboard', [
    'preview' => true,
]))->name('preview.dashboard');

foreach ($modules as $slug => $title) {
    Route::get('demonstracao/'.$slug, fn () => Inertia::render('module', [
        'title' => $title,
        'preview' => true,
    ]))->name('preview.'.$slug);
}

Route::middleware(['auth'])->group(function () use ($modules) {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    foreach ($modules as $slug => $title) {
        Route::get($slug, fn () => Inertia::render('module', [
            'title' => $title,
        ]))->name('modules.'.$slug);
    }
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
