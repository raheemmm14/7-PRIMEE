'use client';

import Link from 'next/link';
import { Trash2, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { STORE_CONFIG } from '@/lib/constants';
import { useCartStore } from '@/store/useCartStore';

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore((s) => s.subtotal);
  const savings = useCartStore((s) => s.savings);
  const itemCount = useCartStore((s) => s.itemCount);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const clearCart = useCartStore((s) => s.clearCart);

  const shippingFee =
    subtotal >= STORE_CONFIG.freeShippingThreshold ? 0 : STORE_CONFIG.flatShippingFee;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6">
        <ShoppingCart className="mx-auto size-16 text-muted-foreground/30 mb-4" />
        <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
        <p className="text-muted-foreground mb-6">
          Browse our collection and find the perfect accessory.
        </p>
        <Link href="/products">
          <Button className="min-h-[44px]">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Shopping Cart ({itemCount})</h1>
        <Button variant="ghost" className="text-destructive text-sm" onClick={clearCart}>
          Clear all
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Items */}
        <div className="lg:col-span-2 divide-y">
          {items.map((item) => (
            <div key={item.id} className="flex gap-4 py-5">
              <div className="size-20 shrink-0 rounded-lg bg-muted" />
              <div className="flex-1 min-w-0">
                <Link
                  href={`/product/${item.slug}`}
                  className="text-sm font-medium hover:text-primary line-clamp-2"
                >
                  {item.name}
                </Link>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {item.phoneModel}
                  {item.color ? ` · ${item.color}` : ''}
                </p>
                <div className="flex items-center gap-2 mt-3">
                  <Button
                    variant="outline"
                    size="icon-sm"
                    className="min-h-[44px] min-w-[44px]"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    −
                  </Button>
                  <span className="w-8 text-center text-sm">{item.quantity}</span>
                  <Button
                    variant="outline"
                    size="icon-sm"
                    className="min-h-[44px] min-w-[44px]"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </Button>
                </div>
              </div>
              <div className="flex flex-col items-end justify-between">
                <span className="text-sm font-semibold">
                  {STORE_CONFIG.currencySymbol}
                  {(item.price * item.quantity).toLocaleString('en-IN')}
                </span>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="text-destructive min-h-[44px] min-w-[44px]"
                  onClick={() => removeItem(item.id)}
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="rounded-xl border bg-card p-6 h-fit">
          <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Subtotal</dt>
              <dd>
                {STORE_CONFIG.currencySymbol}
                {subtotal.toLocaleString('en-IN')}
              </dd>
            </div>
            {savings > 0 && (
              <div className="flex justify-between text-green-600">
                <dt>You save</dt>
                <dd>
                  −{STORE_CONFIG.currencySymbol}
                  {savings.toLocaleString('en-IN')}
                </dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Shipping</dt>
              <dd>
                {shippingFee === 0
                  ? 'FREE'
                  : `${STORE_CONFIG.currencySymbol}${shippingFee}`}
              </dd>
            </div>
            <hr />
            <div className="flex justify-between text-base font-semibold">
              <dt>Total</dt>
              <dd>
                {STORE_CONFIG.currencySymbol}
                {(subtotal + shippingFee).toLocaleString('en-IN')}
              </dd>
            </div>
          </dl>
          <Link href="/checkout">
            <Button className="w-full min-h-[44px] mt-6">Proceed to Checkout</Button>
          </Link>
          {shippingFee > 0 && (
            <p className="text-xs text-muted-foreground text-center mt-3">
              Add {STORE_CONFIG.currencySymbol}
              {(STORE_CONFIG.freeShippingThreshold - subtotal).toLocaleString('en-IN')}{' '}
              more for free shipping
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
