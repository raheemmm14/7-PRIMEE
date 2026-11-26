import Link from 'next/link';
import { CATEGORIES, QUICK_PICK_PHONE_MODELS, STORE_CONFIG } from '@/lib/constants';
import { SEED_PRODUCTS } from '@/lib/seed-data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

/* ─── Hero Banner ─────────────────────────────────────────────────────── */
function HeroBanner() {
  return (
    <section className="bg-gradient-to-br from-primary/5 via-background to-primary/10 py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <Badge variant="secondary" className="mb-4">
          🔥 Launch Offer — Up to 44% Off
        </Badge>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
          {STORE_CONFIG.tagline}
        </h1>
        <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
          Cases, chargers, audio &amp; screen protectors for iPhone, Galaxy, OnePlus, and
          Pixel — all under one roof.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link href="/products">
            <Button className="min-h-[44px] px-6">Shop All Accessories</Button>
          </Link>
          <Link href="/products?category=cases">
            <Button variant="outline" className="min-h-[44px] px-6">
              Browse Cases
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Shop by Phone Model ─────────────────────────────────────────────── */
function ShopByPhone() {
  return (
    <section className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl font-semibold mb-5">Shop by Phone Model</h2>
        <div className="flex flex-wrap gap-2">
          {QUICK_PICK_PHONE_MODELS.map((model) => (
            <Link key={model} href={`/products?model=${encodeURIComponent(model)}`}>
              <Button
                variant="outline"
                className="min-h-[44px] rounded-full text-sm"
              >
                {model}
              </Button>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Category Cards ──────────────────────────────────────────────────── */
function CategoryCards() {
  return (
    <section className="py-10 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl font-semibold mb-5">Shop by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products?category=${cat.slug}`}
              className="group rounded-xl border bg-card p-5 text-center transition-shadow hover:shadow-md"
            >
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary text-xl">
                {cat.icon === 'Smartphone' && '📱'}
                {cat.icon === 'Zap' && '⚡'}
                {cat.icon === 'Headphones' && '🎧'}
                {cat.icon === 'ShieldCheck' && '🛡️'}
                {cat.icon === 'Car' && '🚗'}
              </div>
              <h3 className="text-sm font-medium group-hover:text-primary transition-colors">
                {cat.shortLabel}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                {cat.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Product Card ────────────────────────────────────────────────────── */
function ProductCard({
  product,
}: {
  product: (typeof SEED_PRODUCTS)[number];
}) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className="group rounded-xl border bg-card overflow-hidden transition-shadow hover:shadow-md"
    >
      {/* Image placeholder */}
      <div className="aspect-square bg-muted relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/30 text-4xl">
          {product.category === 'cases' && '📱'}
          {product.category === 'chargers-cables' && '🔌'}
          {product.category === 'audio' && '🎧'}
          {product.category === 'screen-protectors' && '🛡️'}
        </div>
        {product.discount_percent && (
          <Badge className="absolute top-2 left-2 text-xs">
            -{product.discount_percent}%
          </Badge>
        )}
        {product.is_bestseller && (
          <Badge variant="secondary" className="absolute top-2 right-2 text-xs">
            Bestseller
          </Badge>
        )}
      </div>

      <div className="p-3 sm:p-4">
        <p className="text-xs text-muted-foreground mb-1">{product.brand}</p>
        <h3 className="text-sm font-medium leading-tight line-clamp-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-base font-bold">
            {STORE_CONFIG.currencySymbol}
            {product.price.toLocaleString('en-IN')}
          </span>
          {product.compare_at_price && (
            <span className="text-xs text-muted-foreground line-through">
              {STORE_CONFIG.currencySymbol}
              {product.compare_at_price.toLocaleString('en-IN')}
            </span>
          )}
        </div>
        {product.rating && (
          <p className="mt-1 text-xs text-muted-foreground">
            ⭐ {product.rating} ({product.review_count})
          </p>
        )}
      </div>
    </Link>
  );
}

/* ─── Bestsellers Grid ────────────────────────────────────────────────── */
function BestsellersGrid() {
  const bestsellers = SEED_PRODUCTS.filter((p) => p.is_bestseller);

  return (
    <section className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-semibold">Bestsellers</h2>
          <Link href="/products" className="text-sm text-primary hover:underline">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {bestsellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── All Products Preview ────────────────────────────────────────────── */
function FeaturedGrid() {
  const featured = SEED_PRODUCTS.filter((p) => p.is_featured);

  return (
    <section className="py-10 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-semibold">Featured Picks</h2>
          <Link href="/products" className="text-sm text-primary hover:underline">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Homepage ────────────────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <div className="overflow-x-hidden">
      <HeroBanner />
      <ShopByPhone />
      <CategoryCards />
      <BestsellersGrid />
      <FeaturedGrid />
    </div>
  );
}
