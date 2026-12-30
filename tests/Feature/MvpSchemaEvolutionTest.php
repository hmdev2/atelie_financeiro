<?php

namespace Tests\Feature;

use App\Models\Artwork;
use App\Models\ProductVariant;
use App\Models\Transaction;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Schema;
use Tests\TestCase;

class MvpSchemaEvolutionTest extends TestCase
{
    use RefreshDatabase;

    public function test_extension_preserves_existing_catalog_and_transactions(): void
    {
        $migration = require database_path('migrations/2026_02_01_000001_extend_mvp_domain.php');
        $indexes = require database_path('migrations/2026_04_01_000001_index_transaction_queries.php');
        $indexes->down();
        $migration->down();

        $artwork = Artwork::create(['title' => 'Estudo', 'type' => 'reproduction']);
        $variant = $artwork->variants()->create([
            'paper_type' => 'Papel', 'size' => '30x40', 'frame_type' => 'Madeira',
            'price_cents' => 15050,
        ]);
        $transaction = Transaction::create(['type' => 'sale', 'date' => '2026-01-10']);

        $migration->up();
        $indexes->up();

        $this->assertTrue(Schema::hasColumns('artworks', ['suggested_price_cents', 'archived_at']));
        $this->assertNull($artwork->fresh()->suggested_price_cents);
        $this->assertSame(15050, ProductVariant::findOrFail($variant->id)->price_cents);
        $this->assertNull($transaction->fresh()->paid_at);
        $this->assertNull($transaction->fresh()->cancelled_at);
    }
}