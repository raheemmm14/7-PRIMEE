'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import { SEED_PRODUCTS } from '@/lib/seed-data';
import { STORE_CONFIG } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCartStore } from '@/store/useCartStore';
import type { ProductVariant } from '@/types';

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const product = SEED_PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-2">Product Not Found</h1>
        <p className="text-muted-foreground mb-6">
          We couldn&apos;t find that accessory.
        </p>
        <Link href="/products">
          <Button className="min-h-[44px]">Browse All Products</Button>
        </Link>
      </div>
    );
  }

  return <ProductDetails product={product} />;
}

/* ─── Inner client component with all the interactive state ───────────── */
function ProductDetails({
  product,
}: {
  product: (typeof SEED_PRODUCTS)[number];
}) {
  const addItem = useCartStore((s) => s.addItem);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    product.variants[0]
  );
  const [added, setAdded] = useState(false);

  const phoneModels = [...new Set(product.variants.map((v) => v.phone_model))];
  const colors = [
    ...new Set(
      product.variants
        .filter((v) => v.phone_model === selectedVariant.phone_model)
        .map((v) => v.color)
        .filter(Boolean)
    ),
  ];

  function handleAdd() {
    addItem(product, selectedVariant, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="text-xs text-muted-foreground mb-6">
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>{' '}
        /{' '}
        <Link href="/products" className="hover:text-foreground">
          Products
        </Link>{' '}
        / <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Image area */}
        <div className="aspect-square rounded-xl bg-muted flex items-center justify-center text-6xl text-muted-foreground/20">
          {product.category === 'cases' && '📱'}
          {product.category === 'chargers-cables' && '🔌'}
          {product.category === 'audio' && '🎧'}
          {product.category === 'screen-protectors' && '🛡️'}
        </div>

        {/* Details */}
        <div>
          <p className="text-sm text-muted-foreground mb-1">{product.brand}</p>
          <h1 className="text-2xl font-bold mb-2">{product.name}</h1>

          {product.rating && (
            <p className="text-sm text-muted-foreground mb-4">
              ⭐ {product.rating} ({product.review_count} reviews)
            </p>
          )}

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-bold">
              {STORE_CONFIG.currencySymbol}
              {selectedVariant.price.toLocaleString('en-IN')}
            </span>
            {selectedVariant.compare_at_price && (
              <span className="text-lg text-muted-foreground line-through">
                {STORE_CONFIG.currencySymbol}
                {selectedVariant.compare_at_price.toLocaleString('en-IN')}
              </span>
            )}
            {product.discount_percent && (
              <Badge className="text-xs">-{product.discount_percent}% OFF</Badge>
            )}
          </div>

          {/* Phone model selector */}
          <div className="mb-4">
            <p className="text-sm font-medium mb-2">Phone Model</p>
            <div className="flex flex-wrap gap-2">
              {phoneModels.map((model) => (
                <Button
                  key={model}
                  variant={
                    selectedVariant.phone_model === model ? 'default' : 'outline'
                  }
                  className="min-h-[44px] text-sm"
                  onClick={() => {
                    const v = product.variants.find(
                      (v) => v.phone_model === model
                    );
                    if (v) setSelectedVariant(v);
                  }}
                >
                  {model}
                </Button>
              ))}
            </div>
          </div>

          {/* Color selector */}
          {colors.length > 0 && (
            <div className="mb-4">
              <p className="text-sm font-medium mb-2">
                Color: {selectedVariant.color}
              </p>
              <div className="flex gap-2">
                {product.variants
                  .filter(
                    (v) => v.phone_model === selectedVariant.phone_model && v.color
                  )
                  .map((v) => (
                    <button
                      key={v.id}
                      className={`min-h-[44px] min-w-[44px] rounded-full border-2 transition-all ${
                        selectedVariant.id === v.id
                          ? 'border-primary ring-2 ring-primary/20'
                          : 'border-border'
                      }`}
                      style={{ backgroundColor: v.color_hex ?? '#ccc' }}
                      onClick={() => setSelectedVariant(v)}
                      title={v.color ?? ''}
                    />
                  ))}
              </div>
            </div>
          )}

          {/* Stock */}
          <p className="text-sm mb-6">
            {selectedVariant.stock > 0 ? (
              <span className="text-green-600">
                ✓ In stock ({selectedVariant.stock} left)
              </span>
            ) : (
              <span className="text-destructive">Out of stock</span>
            )}
          </p>

          {/* Add to cart / Buy now */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <Button
              className="flex-1 min-h-[44px]"
              disabled={selectedVariant.stock <= 0}
              onClick={handleAdd}
            >
              {added ? '✓ Added!' : 'Add to Cart'}
            </Button>
            <Link href="/checkout" className="flex-1">
              <Button
                variant="outline"
                className="w-full min-h-[44px]"
                disabled={selectedVariant.stock <= 0}
                onClick={handleAdd}
              >
                Buy Now
              </Button>
            </Link>
          </div>

          {/* Description */}
          <p className="text-sm text-muted-foreground leading-relaxed mb-6">
            {product.description}
          </p>

          {/* Specs */}
          <div>
            <h3 className="text-sm font-semibold mb-2">Key Specs</h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              {product.specs.map((spec, i) => (
                <li key={i}>{spec}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Sticky mobile bottom bar */}
      <div className="fixed bottom-0 inset-x-0 border-t bg-background p-3 flex gap-3 lg:hidden z-30">
        <div className="flex flex-col justify-center">
          <span className="text-lg font-bold">
            {STORE_CONFIG.currencySymbol}
            {selectedVariant.price.toLocaleString('en-IN')}
          </span>
        </div>
        <Button
          className="flex-1 min-h-[44px]"
          disabled={selectedVariant.stock <= 0}
          onClick={handleAdd}
        >
          {added ? '✓ Added!' : 'Add to Cart'}
        </Button>
      </div>
      {/* Spacer for mobile sticky bar */}
      <div className="h-20 lg:hidden" />
    </div>
  );
}
