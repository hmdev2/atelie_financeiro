<?php

namespace Tests\Feature;

use App\Models\Artwork;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TransactionWorkflowTest extends TestCase
{
    use RefreshDatabase;

    public function test_sale_and_donation_routes_enforce_availability_and_payment(): void
    {
        $this->actingAs(User::factory()->create());
        $original = Artwork::create(['title' => 'Rio', 'type' => 'original', 'suggested_price_cents' => 1000]);
        $sale = ['date' => '2026-04-01', 'customer_name' => 'Cliente', 'payment_status' => 'paid',
            'paid_at' => '2026-04-02', 'items' => [['artwork_id' => $original->id, 'quantity' => 1, 'unit_price_cents' => 1200]]];
        $this->post('/vendas', $sale)->assertSessionHasNoErrors();
        $transaction = Transaction::firstOrFail();
        $this->assertSame('paid', $transaction->payment_status);
        $donation = ['date' => '2026-04-03', 'recipient_name' => 'Museu',
            'items' => [['artwork_id' => $original->id, 'quantity' => 1]]];
        $this->post('/doacoes', $donation)->assertSessionHasErrors('items.0.artwork_id');
        $this->patch('/movimentacoes/'.$transaction->id.'/pagar', ['paid_at' => '2026-04-03'])->assertSessionHasErrors('payment');
        $this->patch('/movimentacoes/'.$transaction->id.'/cancelar')->assertSessionHasNoErrors();
        $this->assertSame('2026-04-02', $transaction->fresh()->paid_at->format('Y-m-d'));
        $this->post('/doacoes', $donation)->assertSessionHasNoErrors();
        $gift = Transaction::where('type', 'donation')->firstOrFail();
        $this->patch('/movimentacoes/'.$gift->id.'/pagar', ['paid_at' => '2026-04-03'])->assertSessionHasErrors('payment');
        $this->patch('/movimentacoes/'.$transaction->id.'/cancelar')->assertSessionHasErrors('cancel');
        $this->get('/vendas?status=cancelled')->assertOk()->assertInertia(fn ($page) => $page->has('transactions.data', 1));
        $this->get('/movimentacoes/'.$gift->id)->assertOk()->assertInertia(fn ($page) => $page->has('transaction.items', 1));
    }

    public function test_rejects_invalid_associations_quantities_and_archived_catalog(): void
    {
        $this->actingAs(User::factory()->create());
        $a = Artwork::create(['title' => 'A', 'type' => 'reproduction']);
        $b = Artwork::create(['title' => 'B', 'type' => 'reproduction']);
        $variant = $b->variants()->create(['paper_type' => 'Papel', 'size' => '30', 'frame_type' => 'Sem', 'price_cents' => 100]);
        $data = ['date' => '2026-04-01', 'recipient_name' => 'Museu',
            'items' => [['artwork_id' => $a->id, 'product_variant_id' => $variant->id, 'quantity' => 1]]];
        $this->post('/doacoes', $data)->assertSessionHasErrors('items.0.product_variant_id');
        $data['items'][0]['artwork_id'] = $b->id;
        $data['items'][0]['quantity'] = 0;
        $this->post('/doacoes', $data)->assertSessionHasErrors('items.0.quantity');
        $data['items'][0]['quantity'] = 1;
        $variant->update(['archived_at' => now()]);
        $this->post('/doacoes', $data)->assertSessionHasErrors('items.0.product_variant_id');
        $b->update(['archived_at' => now()]);
        $this->post('/doacoes', $data)->assertSessionHasErrors('items.0.artwork_id');
        $this->assertDatabaseCount('transactions', 0);
    }
}
