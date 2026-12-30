<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('transactions', function (Blueprint $table) {
            $table->index(['type', 'cancelled_at', 'date']);
        });
        Schema::table('transaction_items', function (Blueprint $table) {
            $table->index(['artwork_id', 'transaction_id']);
        });
    }

    public function down(): void
    {
        Schema::table('transaction_items', function (Blueprint $table) {
            $table->dropIndex(['artwork_id', 'transaction_id']);
        });
        Schema::table('transactions', function (Blueprint $table) {
            $table->dropIndex(['type', 'cancelled_at', 'date']);
        });
    }
};
