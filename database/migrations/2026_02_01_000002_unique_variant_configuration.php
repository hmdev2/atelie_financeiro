<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        $duplicate = DB::table('product_variants')
            ->select('artwork_id', 'paper_type', 'size', 'frame_type')
            ->groupBy('artwork_id', 'paper_type', 'size', 'frame_type')
            ->havingRaw('COUNT(*) > 1')->exists();

        if ($duplicate) {
            throw new RuntimeException('Existem configurações duplicadas. Revise os registros antes de aplicar esta migration.');
        }

        Schema::table('product_variants', function (Blueprint $table) {
            $table->unique(['artwork_id', 'paper_type', 'size', 'frame_type'], 'variant_configuration_unique');
        });
    }

    public function down(): void
    {
        Schema::table('product_variants', function (Blueprint $table) {
            $table->dropUnique('variant_configuration_unique');
        });
    }
};