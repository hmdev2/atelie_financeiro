<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Artwork extends Model
{
    protected $guarded = [];

    protected function casts(): array
    {
        return [
            'suggested_price_cents' => 'integer',
            'archived_at' => 'datetime',
        ];
    }

    public function variants(): HasMany { return $this->hasMany(ProductVariant::class); }
    public function items(): HasMany { return $this->hasMany(TransactionItem::class); }
}