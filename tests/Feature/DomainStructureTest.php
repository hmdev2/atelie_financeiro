<?php

namespace Tests\Feature;

use App\Models\Artwork;
use App\Models\ExpenseCategory;
use App\Models\Transaction;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DomainStructureTest extends TestCase
{
    use RefreshDatabase;

    public function test_artworks_retain_reproduction_configurations(): void
    {
        $artwork = Artwork::create(['title' => 'Paisagem de estudo', 'type' => 'reproduction']);
        $variant = $artwork->variants()->create([
            'paper_type' => 'Papel de estudo', 'size' => '30x40',
            'frame_type' => 'Madeira', 'price_cents' => 15050,
        ]);

        $this->assertTrue($variant->artwork->is($artwork));
        $this->assertSame(1, $artwork->variants()->count());
        $this->assertSame(15050, $variant->price_cents);
    }

    public function test_transactions_retain_snapshots_and_optional_expenses(): void
    {
        $artwork = Artwork::create(['title' => 'Estudo original', 'type' => 'original']);
        $transaction = Transaction::create(['type' => 'donation', 'date' => '2026-01-10']);
        $transaction->items()->create([
            'artwork_id' => $artwork->id, 'title_snapshot' => $artwork->title,
            'quantity' => 1, 'unit_price_cents' => 0, 'subtotal_cents' => 0,
        ]);
        $category = ExpenseCategory::create(['name' => 'Embalagem']);
        $category->expenses()->create([
            'transaction_id' => $transaction->id, 'description' => 'Papel de embalagem',
            'amount_cents' => 1200, 'date' => '2026-01-10',
        ]);
        $artwork->update(['title' => 'Título alterado']);

        $this->assertSame('Estudo original', $transaction->items()->first()->title_snapshot);
        $this->assertEquals(1200, $transaction->expenses()->sum('amount_cents'));
    }
}
