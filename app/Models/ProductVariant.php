<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class ProductVariant extends Model
{
    protected $guarded = [];

    public function artwork(): BelongsTo { return $this->belongsTo(Artwork::class); }
    public function items(): HasMany { return $this->hasMany(TransactionItem::class); }
}
