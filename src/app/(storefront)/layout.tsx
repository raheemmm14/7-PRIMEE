'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, ShoppingCart, X, Smartphone, Search } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { STORE_CONFIG, CATEGORIES, QUICK_PICK_PHONE_MODELS } from '@/lib/constants';
import { useCartStore } from '@/store/useCartStore';
import { useDeviceStore } from '@/store/useDeviceStore';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
  SheetFooter,
} from '@/components/ui/sheet';

/* ─── Cart Drawer ─────────────────────────────────────────────────────── */
function CartDrawer() {
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore((s) => s.subtotal);
  const itemCount = useCartStore((s) => s.itemCount);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);

  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button variant="ghost" size="icon" className="relative min-h-[44px] min-w-[44px]" />
        }
      >
        <ShoppingCart className="size-5" />
        {itemCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
            {itemCount > 99 ? '99+' : itemCount}
          </span>
        )}
        <span className="sr-only">Open cart</span>
      </SheetTrigger>

      <SheetContent side="right" className="flex flex-col w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle>Your Cart ({itemCount})</SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 text-muted-foreground">
            <ShoppingCart className="size-12 opacity-30" />
            <p>Your cart is empty</p>
            <SheetClose
              render={<Button variant="outline" className="min-h-[44px]" />}
            >
              <Link href="/products">Browse accessories</Link>
            </SheetClose>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y overflow-y-auto px-4">
              {items.map((item) => (
                <li key={item.id} className="flex gap-3 py-4">
                  <div className="size-16 shrink-0 rounded-md bg-muted" />
                  <div className="flex flex-1 flex-col gap-1">
                    <p className="text-sm font-medium leading-tight line-clamp-2">
                      {item.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {item.phoneModel}
                      {item.color ? ` · ${item.color}` : ''}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Button
                        variant="outline"
                        size="icon-sm"
                        className="min-h-[44px] min-w-[44px]"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        −
                      </Button>
                      <span className="w-6 text-center text-sm">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon-sm"
                        className="min-h-[44px] min-w-[44px]"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </Button>
                      <span className="ml-auto text-sm font-semibold">
                        {STORE_CONFIG.currencySymbol}
                        {(item.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    className="shrink-0 min-h-[44px] min-w-[44px]"
                    onClick={() => removeItem(item.id)}
                  >
                    <X className="size-4" />
                    <span className="sr-only">Remove</span>
                  </Button>
                </li>
              ))}
            </ul>

            <SheetFooter>
              <div className="flex items-center justify-between text-base font-semibold">
                <span>Subtotal</span>
                <span>
                  {STORE_CONFIG.currencySymbol}
                  {subtotal.toLocaleString('en-IN')}
                </span>
              </div>
              <SheetClose
                render={
                  <Button className="w-full min-h-[44px]" />
                }
              >
                <Link href="/checkout" className="w-full text-center">
                  Checkout
                </Link>
              </SheetClose>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

/* ─── Mobile Menu ─────────────────────────────────────────────────────── */
function MobileMenu() {
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button variant="ghost" size="icon" className="lg:hidden min-h-[44px] min-w-[44px]" />
        }
      >
        <Menu className="size-5" />
        <span className="sr-only">Open menu</span>
      </SheetTrigger>

      <SheetContent side="left" className="w-4/5 max-w-xs">
        <SheetHeader>
          <SheetTitle>{STORE_CONFIG.name}</SheetTitle>
        </SheetHeader>

        <nav className="flex flex-col gap-1 px-4">
          <SheetClose
            render={
              <Link
                href="/"
                className="rounded-md px-3 py-3 text-sm font-medium hover:bg-muted min-h-[44px] flex items-center"
              />
            }
          >
            Home
          </SheetClose>

          {CATEGORIES.map((cat) => (
            <SheetClose
              key={cat.slug}
              render={
                <Link
                  href={`/products?category=${cat.slug}`}
                  className="rounded-md px-3 py-3 text-sm hover:bg-muted min-h-[44px] flex items-center"
                />
              }
            >
              {cat.label}
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}

/* ─── Navbar ──────────────────────────────────────────────────────────── */
function Navbar() {
  const selectedModel = useDeviceStore((s) => s.selectedModel);
  const setSelectedModel = useDeviceStore((s) => s.setSelectedModel);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-sm supports-backdrop-filter:bg-background/60">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        {/* Mobile menu */}
        <MobileMenu />

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-lg shrink-0">
          <Smartphone className="size-5 text-primary" />
          <span className="hidden sm:inline">{STORE_CONFIG.name}</span>
        </Link>

        {/* Desktop nav links */}
        <nav className="hidden lg:flex items-center gap-1 ml-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products?category=${cat.slug}`}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-muted ${
                pathname.includes(cat.slug) ? 'bg-muted text-foreground' : 'text-muted-foreground'
              }`}
            >
              {cat.shortLabel}
            </Link>
          ))}
        </nav>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Phone model quick-selector (desktop) */}
        <div className="hidden md:flex items-center gap-1.5">
          <select
            value={selectedModel ?? ''}
            onChange={(e) => setSelectedModel(e.target.value || null)}
            className="h-9 rounded-md border bg-background px-2 text-xs"
          >
            <option value="">All Phones</option>
            {QUICK_PICK_PHONE_MODELS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        {/* Search (placeholder) */}
        <Button variant="ghost" size="icon" className="min-h-[44px] min-w-[44px]">
          <Search className="size-5" />
          <span className="sr-only">Search</span>
        </Button>

        {/* Cart drawer */}
        <CartDrawer />
      </div>
    </header>
  );
}

/* ─── Footer ──────────────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          <div>
            <h4 className="text-sm font-semibold mb-3">{STORE_CONFIG.name}</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {STORE_CONFIG.tagline}
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3">Shop</h4>
            <ul className="space-y-2">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/products?category=${cat.slug}`}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3">Support</h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>Shipping & Returns</li>
              <li>FAQs</li>
              <li>Contact Us</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3">Trust</h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>✅ Genuine Products</li>
              <li>🚚 Free Shipping ₹999+</li>
              <li>🔄 7-Day Easy Returns</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} {STORE_CONFIG.name}. Prototype — not a real store.
        </div>
      </div>
    </footer>
  );
}

/* ─── Storefront Layout ───────────────────────────────────────────────── */
export default function StorefrontLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
