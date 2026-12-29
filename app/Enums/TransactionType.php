<?php

namespace App\Enums;

enum TransactionType: string
{
    case Sale = 'sale';
    case Donation = 'donation';
}