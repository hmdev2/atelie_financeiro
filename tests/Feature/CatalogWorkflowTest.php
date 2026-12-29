<?php

namespace Tests\Feature;

use App\Models\Artwork;
use App\Models\ProductVariant;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CatalogWorkflowTest extends TestCase
{
    use RefreshDatabase;

    public function test_original_requires_a_suggested_price_and_can_be_edited(): void
    {
        $this->actingAs(User::factory()->create());
        $this->post('/aquarelas', ['title' => 'Estudo', 'type' => 'original'])
            ->assertSessionHasErrors('suggested_price_cents');

        $this->post('/aquarelas', [
            'title' => 'Estudo', 'type' => 'original', 'suggested_price_cents' => 15050,
        ])->assertRedirect(route('artworks.index'));

        $artwork = Artwork::firstOrFail();
        $this->put('/aquarelas/'.$artwork->id, [
            'title' => 'Estudo azul', 'type' => 'original', 'suggested_price_cents' => 20000,
        ])->assertRedirect(route('artworks.index'));
        $this->assertSame(20000, $artwork->fresh()->suggested_price_cents);
        $this->get('/aquarelas?search=azul')->assertOk()->assertInertia(
            fn ($page) => $page->has('artworks.data', 1)
        );
    }

    public function test_variants_are_unique_and_only_accept_active_reproductions(): void
    {
        $this->actingAs(User::factory()->create());
        $artwork = Artwork::create(['title' => 'Paisagem', 'type' => 'reproduction']);
        $original = Artwork::create(['title' => 'Original', 'type' => 'original']);
        $data = ['artwork_id' => $artwork->id, 'paper_type' => 'Papel',
            'size' => '30x40', 'frame_type' => 'Madeira', 'price_cents' => 15050];

        $this->post('/fine-art', [...$data, 'artwork_id' => $original->id])->assertSessionHasErrors('artwork_id');
        $this->post('/fine-art', $data)->assertRedirect(route('variants.index'));
        $this->post('/fine-art', $data)->assertSessionHasErrors('paper_type');
        $this->assertDatabaseCount('product_variants', 1);

        $this->patch('/aquarelas/'.$artwork->id.'/arquivar')->assertRedirect();
        $this->post('/fine-art', [...$data, 'size' => '40x50'])->assertSessionHasErrors('artwork_id');
        $this->assertNotNull($artwork->fresh()->archived_at);
    }

    public function test_price_changes_and_archiving_preserve_historical_items(): void
    {
        $this->actingAs(User::factory()->create());
        $artwork = Artwork::create(['title' => 'Paisagem', 'type' => 'reproduction']);
        $variant = $artwork->variants()->create([
            'paper_type' => 'Papel', 'size' => '30x40', 'frame_type' => 'Madeira', 'price_cents' => 15050,
        ]);
        $transaction = Transaction::create(['type' => 'sale', 'date' => '2026-01-10']);
        $item = $transaction->items()->create([
            'artwork_id' => $artwork->id, 'product_variant_id' => $variant->id,
            'title_snapshot' => 'Paisagem', 'quantity' => 1,
            'unit_price_cents' => 15050, 'subtotal_cents' => 15050,
        ]);

        $this->put('/fine-art/'.$variant->id, ['price_cents' => 18000])->assertRedirect();
        $this->patch('/fine-art/'.$variant->id.'/arquivar')->assertRedirect();
        $this->assertSame(15050, (int) $item->fresh()->unit_price_cents);
        $this->assertFalse(ProductVariant::findOrFail($variant->id)->is_active);
        $this->assertNotNull($variant->fresh()->archived_at);
        $this->put('/fine-art/'.$variant->id, ['price_cents' => 19000])->assertNotFound();
    }

    public function test_archived_artworks_are_listed_only_when_requested(): void
    {
        $this->actingAs(User::factory()->create());
        $artwork = Artwork::create(['title' => 'Estudo', 'type' => 'original', 'suggested_price_cents' => 100]);
        $this->patch('/aquarelas/'.$artwork->id.'/arquivar')->assertRedirect();
        $this->get('/aquarelas')->assertOk()->assertInertia(fn ($page) => $page->has('artworks.data', 0));
        $this->get('/aquarelas?archived=1')->assertOk()->assertInertia(fn ($page) => $page->has('artworks.data', 1));
        $this->get('/aquarelas/'.$artwork->id.'/editar')->assertNotFound();
    }
}