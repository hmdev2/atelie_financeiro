<?php

namespace Tests\Feature;

use App\Actions\Transactions\RegisterTransaction;
use App\Actions\Transactions\UpdateTransactionState;
use App\Enums\TransactionType;
use App\Models\Artwork;
use App\Models\Transaction;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Validation\ValidationException;
use Tests\TestCase;

class TransactionDomainTest extends TestCase
{
    use RefreshDatabase;

    public function test_snapshots_totals_payment_and_cancellation(): void
    {
        $original = Artwork::create(['title' => 'Rio', 'type' => 'original', 'suggested_price_cents' => 10000]);
        $reproduction = Artwork::create(['title' => 'Mar', 'type' => 'reproduction']);
        $variant = $reproduction->variants()->create(['paper_type' => 'Papel', 'size' => '30x40', 'frame_type' => 'Madeira', 'price_cents' => 500]);
        $action = new RegisterTransaction;
        $data = ['date' => '2026-04-01', 'customer_name' => 'Cliente', 'payment_status' => 'pending', 'items' => [
            ['artwork_id' => $original->id, 'quantity' => 1, 'unit_price_cents' => 12000],
            ['artwork_id' => $reproduction->id, 'product_variant_id' => $variant->id, 'quantity' => 3, 'unit_price_cents' => 600],
        ]];
        $sale = $action->execute(TransactionType::Sale, $data);
        $this->assertEquals(13800, $sale->items->sum('subtotal_cents'));
        $original->update(['title' => 'Outro']);
        $variant->update(['price_cents' => 900]);
        $this->assertSame('Rio', $sale->items->first()->title_snapshot);
        $this->assertEquals(600, $sale->items->last()->unit_price_cents);
        $state = new UpdateTransactionState;
        $state->pay($sale, '2026-04-02');
        $state->cancel($sale);
        $this->assertNotNull($sale->fresh()->cancelled_at);
        $this->assertSame('2026-04-02', $sale->fresh()->paid_at->format('Y-m-d'));
        $donation = $action->execute(TransactionType::Donation, ['date' => '2026-04-03', 'recipient_name' => 'Museu',
            'items' => [['artwork_id' => $original->id, 'quantity' => 1]]]);
        $this->assertEquals(0, $donation->items->sum('subtotal_cents'));
        $this->assertNull($donation->payment_status);
    }

    public function test_duplicate_original_rolls_back_everything(): void
    {
        $original = Artwork::create(['title' => 'Rio', 'type' => 'original']);
        $item = ['artwork_id' => $original->id, 'quantity' => 1];
        try {
            (new RegisterTransaction)->execute(TransactionType::Donation, [
                'date' => '2026-04-01', 'recipient_name' => 'Museu', 'items' => [$item, $item],
            ]);
            $this->fail('Original duplicado deveria falhar.');
        } catch (ValidationException) {
            $this->assertSame(0, Transaction::count());
            $this->assertDatabaseCount('transaction_items', 0);
        }
    }
}
