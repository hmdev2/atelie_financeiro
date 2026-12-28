<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Transaction extends Model
{
    protected $guarded = [];

    public function items(): HasMany { return $this->hasMany(TransactionItem::class); }
    public function expenses(): HasMany { return $this->hasMany(Expense::class); }
}
