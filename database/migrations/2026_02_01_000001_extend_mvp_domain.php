<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('artworks', function (Blueprint $table) {
            $table->unsignedBigInteger('suggested_price_cents')->nullable();
            $table->timestamp('archived_at')->nullable();
        });
        Schema::table('product_variants', function (Blueprint $table) {
            $table->timestamp('archived_at')->nullable();
        });
        Schema::table('transactions', function (Blueprint $table) {
            $table->timestamp('cancelled_at')->nullable();
            $table->date('paid_at')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('transactions', function (Blueprint $table) {
            $table->dropColumn(['cancelled_at', 'paid_at']);
        });
        Schema::table('product_variants', function (Blueprint $table) {
            $table->dropColumn('archived_at');
        });
        Schema::table('artworks', function (Blueprint $table) {
            $table->dropColumn(['suggested_price_cents', 'archived_at']);
        });
    }
};