<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class ModulePagesTest extends TestCase
{
    use RefreshDatabase;

    public function test_module_pages_are_available_in_the_administrative_layout(): void
    {
        $user = User::factory()->create();
        $this->actingAs($user)->get('/aquarelas')->assertOk()->assertInertia(
            fn (AssertableInertia $page) => $page->component('artworks/index')->has('artworks.data')
        );

        $this->actingAs($user)->get('/fine-art')->assertOk()->assertInertia(
            fn (AssertableInertia $page) => $page->component('variants/index')->has('variants.data')
        );

        foreach (['vendas', 'doacoes'] as $path) {
            $this->actingAs($user)->get('/'.$path)->assertOk()->assertInertia(
                fn (AssertableInertia $page) => $page->component('transactions/index')->has('transactions.data')
            );
        }
        foreach (['despesas' => 'Despesas', 'relatorios' => 'Relatórios'] as $path => $title) {
            $this->actingAs($user)->get('/'.$path)->assertOk()->assertInertia(
                fn (AssertableInertia $page) => $page->component('module')->where('title', $title)
            );
        }
    }
}
