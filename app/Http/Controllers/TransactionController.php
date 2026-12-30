<?php

namespace App\Http\Controllers;

use App\Actions\Transactions\RegisterTransaction;
use App\Actions\Transactions\UpdateTransactionState;
use App\Enums\TransactionType;
use App\Http\Requests\PayTransactionRequest;
use App\Http\Requests\TransactionRequest;
use App\Models\Artwork;
use App\Models\ProductVariant;
use App\Models\Transaction;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class TransactionController extends Controller
{
    private function type(Request $request): TransactionType
    {
        return $request->is('vendas*') ? TransactionType::Sale : TransactionType::Donation;
    }

    public function index(Request $request): Response
    {
        $filters = $request->validate([
            'from' => ['nullable', 'date_format:Y-m-d'],
            'to' => ['nullable', 'date_format:Y-m-d', ...($request->filled('from') ? ['after_or_equal:from'] : [])],
            'status' => ['nullable', 'in:active,cancelled,pending,paid'],
        ]);
        $type = $this->type($request)->value;
        $transactions = Transaction::query()->where('type', $type)
            ->when($filters['from'] ?? null, fn ($q, $v) => $q->whereDate('date', '>=', $v))
            ->when($filters['to'] ?? null, fn ($q, $v) => $q->whereDate('date', '<=', $v))
            ->when($filters['status'] ?? null, function ($q, $status) {
                if ($status === 'cancelled') {
                    $q->whereNotNull('cancelled_at');
                } else {
                    $q->whereNull('cancelled_at');
                    if ($status !== 'active') {
                        $q->where('payment_status', $status)->where('type', 'sale');
                    }
                }
            })
            ->withSum('items', 'subtotal_cents')->orderByDesc('date')->orderByDesc('id')
            ->paginate(15)->withQueryString();
        return Inertia::render('transactions/index', compact('type', 'transactions', 'filters'));
    }

    public function create(Request $request): Response
    {
        $type = $this->type($request)->value;
        $artworks = Artwork::query()->whereNull('archived_at')
            ->where(function ($q) {
                $q->where('type', 'reproduction')->orWhere(function ($q) {
                    $q->where('type', 'original')->whereDoesntHave('items.transaction', fn ($q) => $q->whereNull('cancelled_at'));
                });
            })->orderBy('title')->get(['id', 'title', 'type', 'suggested_price_cents']);
        $variants = ProductVariant::whereIn('artwork_id', $artworks->pluck('id'))
            ->whereNull('archived_at')->where('is_active', true)->get();
        return Inertia::render('transactions/form', compact('type', 'artworks', 'variants'));
    }

    public function store(TransactionRequest $request, RegisterTransaction $action): RedirectResponse
    {
        $transaction = $action->execute($this->type($request), $request->validated());
        return to_route('transactions.show', $transaction)->with('success', 'Movimentação registrada.');
    }

    public function show(Transaction $transaction): Response
    {
        $transaction->load('items');
        return Inertia::render('transactions/show', compact('transaction'));
    }

    public function pay(PayTransactionRequest $request, Transaction $transaction, UpdateTransactionState $action): RedirectResponse
    {
        $action->pay($transaction, $request->validated('paid_at'));
        return back()->with('success', 'Venda marcada como paga.');
    }

    public function cancel(Transaction $transaction, UpdateTransactionState $action): RedirectResponse
    {
        $action->cancel($transaction);
        return back()->with('success', 'Movimentação cancelada.');
    }
}
