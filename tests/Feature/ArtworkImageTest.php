<?php

namespace Tests\Feature;

use App\Models\Artwork;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class ArtworkImageTest extends TestCase
{
    use RefreshDatabase;

    private function image(string $name = 'obra.png'): UploadedFile
    {
        return UploadedFile::fake()->createWithContent($name, base64_decode(
            'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII='
        ));
    }

    public function test_upload_replace_and_archive_preserve_the_current_image(): void
    {
        Storage::fake('local');
        $this->actingAs(User::factory()->create());
        $data = ['title' => 'Rio', 'type' => 'original', 'suggested_price_cents' => 10000];
        $this->post('/aquarelas', [...$data, 'image' => $this->image()])->assertRedirect(route('artworks.index'));
        $artwork = Artwork::firstOrFail();
        $previous = $artwork->image_path;
        Storage::disk('local')->assertExists($previous);
        $this->get(route('artworks.image', $artwork))->assertOk();
        $this->get('/aquarelas')->assertInertia(fn ($page) => $page->where('artworks.data.0.image_url', $artwork->image_url));

        $this->post('/aquarelas/'.$artwork->id, [
            ...$data, '_method' => 'put', 'image' => $this->image('nova.png'),
        ])->assertRedirect(route('artworks.index'));
        $current = $artwork->fresh()->image_path;
        Storage::disk('local')->assertExists($current);
        Storage::disk('local')->assertMissing($previous);

        $this->put('/aquarelas/'.$artwork->id, $data)->assertRedirect();
        $this->assertSame($current, $artwork->fresh()->image_path);
        $this->patch('/aquarelas/'.$artwork->id.'/arquivar')->assertRedirect();
        Storage::disk('local')->assertExists($current);
        $this->get(route('artworks.image', $artwork))->assertOk();
    }

    public function test_images_larger_than_the_default_php_limit_can_be_saved(): void
    {
        Storage::fake('local');
        $this->actingAs(User::factory()->create());
        $image = UploadedFile::fake()->createWithContent('grande.png', base64_decode(
            'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII='
        ).str_repeat('x', 3 * 1024 * 1024));
        $this->post('/aquarelas', [
            'title' => 'Estudo grande', 'type' => 'reproduction', 'image' => $image,
        ])->assertRedirect(route('artworks.index'));
        Storage::disk('local')->assertExists(Artwork::firstOrFail()->image_path);
    }

    public function test_php_upload_failure_has_a_readable_message(): void
    {
        $this->actingAs(User::factory()->create());
        $image = new UploadedFile(__FILE__, 'obra.png', 'image/png', UPLOAD_ERR_INI_SIZE, true);
        $this->post('/aquarelas', [
            'title' => 'Estudo', 'type' => 'reproduction', 'image' => $image,
        ])->assertSessionHasErrors(['image' => 'O PHP não conseguiu receber a imagem. Verifique o limite de upload do servidor e tente novamente.']);
    }

    public function test_image_is_optional_and_non_images_are_rejected(): void
    {
        Storage::fake('local');
        $this->actingAs(User::factory()->create());
        $data = ['title' => 'Mar', 'type' => 'reproduction'];
        $this->post('/aquarelas', [...$data, 'image' => UploadedFile::fake()->create('arquivo.txt', 1, 'text/plain')])
            ->assertSessionHasErrors('image');
        $this->post('/aquarelas', $data)->assertRedirect();
        $artwork = Artwork::firstOrFail();
        $this->assertNull($artwork->image_path);
        $this->get(route('artworks.image', $artwork))->assertNotFound();
    }
}
