<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class PreviewPagesTest extends TestCase
{
    use RefreshDatabase;

    public function test_visitors_can_open_the_visual_preview(): void
    {
        $this->get('/')->assertRedirect('/demonstracao');
        $this->get('/demonstracao')->assertOk()->assertInertia(
            fn (AssertableInertia $page) => $page->component('dashboard')->where('preview', true)
        );
    }

    public function test_preview_navigation_opens_each_module(): void
    {
        foreach (['aquarelas', 'fine-art', 'vendas', 'doacoes', 'despesas', 'relatorios'] as $slug) {
            $this->get('/demonstracao/'.$slug)->assertOk()->assertInertia(
                fn (AssertableInertia $page) => $page->component('module')->where('preview', true)
            );
        }
    }
}
