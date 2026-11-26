'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { STORE_CONFIG, PAYMENT_METHODS } from '@/lib/constants';
import { useCartStore } from '@/store/useCartStore';
import type { PaymentMethod, ShippingAddress } from '@/types';

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore((s) => s.subtotal);
  const clearCart = useCartStore((s) => s.clearCart);
  const [submitting, setSubmitting] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [form, setForm] = useState<ShippingAddress>({
    fullName: '',
    email: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    postalCode: '',
  });

  const shippingFee =
    subtotal >= STORE_CONFIG.freeShippingThreshold ? 0 : STORE_CONFIG.flatShippingFee;
  const total = subtotal + shippingFee;

  function update(field: keyof ShippingAddress, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);

    // Simulate order placement
    const orderId = `ORD-${Date.now().toString(36).toUpperCase()}`;
    await new Promise((r) => setTimeout(r, 800));

    clearCart();
    router.push(`/order-success/${orderId}`);
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-2">Nothing to check out</h1>
        <p className="text-muted-foreground">Your cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-bold mb-8">Guest Checkout</h1>

      <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-5">
        {/* Shipping info */}
        <div className="lg:col-span-3 space-y-5">
          <h2 className="text-lg font-semibold">Shipping Address</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              placeholder="Full name *"
              required
              value={form.fullName}
              onChange={(e) => update('fullName', e.target.value)}
              className="min-h-[44px]"
            />
            <Input
              placeholder="Email *"
              type="email"
              required
              value={form.email}
              onChange={(e) => update('email', e.target.value)}
              className="min-h-[44px]"
            />
            <Input
              placeholder="Phone *"
              type="tel"
              required
              value={form.phone}
              onChange={(e) => update('phone', e.target.value)}
              className="min-h-[44px]"
            />
            <Input
              placeholder="Address Line 1 *"
              required
              value={form.addressLine1}
              onChange={(e) => update('addressLine1', e.target.value)}
              className="min-h-[44px] sm:col-span-2"
            />
            <Input
              placeholder="Address Line 2"
              value={form.addressLine2}
              onChange={(e) => update('addressLine2', e.target.value)}
              className="min-h-[44px] sm:col-span-2"
            />
            <Input
              placeholder="City *"
              required
              value={form.city}
              onChange={(e) => update('city', e.target.value)}
              className="min-h-[44px]"
            />
            <Input
              placeholder="State *"
              required
              value={form.state}
              onChange={(e) => update('state', e.target.value)}
              className="min-h-[44px]"
            />
            <Input
              placeholder="Postal Code *"
              required
              value={form.postalCode}
              onChange={(e) => update('postalCode', e.target.value)}
              className="min-h-[44px]"
            />
          </div>

          {/* Payment selector */}
          <h2 className="text-lg font-semibold mt-6">Payment Method</h2>
          <div className="space-y-2">
            {PAYMENT_METHODS.map((pm) => (
              <label
                key={pm.id}
                className={`flex items-center gap-3 rounded-lg border p-4 cursor-pointer transition-colors min-h-[44px] ${
                  paymentMethod === pm.id
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:bg-muted/50'
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value={pm.id}
                  checked={paymentMethod === pm.id}
                  onChange={() => setPaymentMethod(pm.id)}
                  className="accent-primary"
                />
                <div className="flex-1">
                  <p className="text-sm font-medium">{pm.label}</p>
                  <p className="text-xs text-muted-foreground">{pm.description}</p>
                </div>
                {pm.badge && (
                  <span className="text-xs font-medium text-primary">{pm.badge}</span>
                )}
              </label>
            ))}
          </div>
        </div>

        {/* Order summary */}
        <div className="lg:col-span-2">
          <div className="rounded-xl border bg-card p-6 sticky top-20">
            <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
            <ul className="divide-y mb-4 max-h-48 overflow-y-auto">
              {items.map((item) => (
                <li key={item.id} className="flex justify-between py-2 text-sm">
                  <span className="line-clamp-1 flex-1">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="ml-2 shrink-0">
                    {STORE_CONFIG.currencySymbol}
                    {(item.price * item.quantity).toLocaleString('en-IN')}
                  </span>
                </li>
              ))}
            </ul>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Subtotal</dt>
                <dd>
                  {STORE_CONFIG.currencySymbol}
                  {subtotal.toLocaleString('en-IN')}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Shipping</dt>
                <dd>{shippingFee === 0 ? 'FREE' : `${STORE_CONFIG.currencySymbol}${shippingFee}`}</dd>
              </div>
              <hr />
              <div className="flex justify-between text-base font-bold">
                <dt>Total</dt>
                <dd>
                  {STORE_CONFIG.currencySymbol}
                  {total.toLocaleString('en-IN')}
                </dd>
              </div>
            </dl>
            <Button
              type="submit"
              className="w-full min-h-[44px] mt-6"
              disabled={submitting}
            >
              {submitting ? 'Placing Order…' : `Pay ${STORE_CONFIG.currencySymbol}${total.toLocaleString('en-IN')}`}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
