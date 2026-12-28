<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TransactionItem extends Model
{
    protected $guarded = [];

    public function transaction(): BelongsTo { return $this->belongsTo(Transaction::class); }
    public function artwork(): BelongsTo { return $this->belongsTo(Artwork::class); }
    public function variant(): BelongsTo { return $this->belongsTo(ProductVariant::class, 'product_variant_id'); }
}
