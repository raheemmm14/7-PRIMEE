import Link from 'next/link';
import { SEED_PRODUCTS, } from '@/lib/seed-data';
import { CATEGORIES, STORE_CONFIG } from '@/lib/constants';
import { Badge } from '@/components/ui/badge';

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; model?: string }>;
}) {
  const { category, model } = await searchParams;

  let products = SEED_PRODUCTS;
  if (category) {
    products = products.filter((p) => p.category === category);
  }
  if (model) {
    products = products.filter((p) =>
      p.compatible_models.some((m) => m.toLowerCase() === model.toLowerCase())
    );
  }

  const activeCategory = CATEGORIES.find((c) => c.slug === category);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold mb-1">
        {activeCategory ? activeCategory.label : 'All Accessories'}
      </h1>
      <p className="text-sm text-muted-foreground mb-6">
        {products.length} product{products.length !== 1 && 's'} found
        {model ? ` for ${model}` : ''}
      </p>

      {/* Category filter pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        <Link href="/products">
          <Badge variant={!category ? 'default' : 'secondary'} className="min-h-[44px] px-4 flex items-center cursor-pointer">
            All
          </Badge>
        </Link>
        {CATEGORIES.map((cat) => (
          <Link key={cat.slug} href={`/products?category=${cat.slug}${model ? `&model=${encodeURIComponent(model)}` : ''}`}>
            <Badge
              variant={category === cat.slug ? 'default' : 'secondary'}
              className="min-h-[44px] px-4 flex items-center cursor-pointer"
            >
              {cat.shortLabel}
            </Badge>
          </Link>
        ))}
      </div>

      {products.length === 0 ? (
        <div className="py-20 text-center text-muted-foreground">
          <p className="text-lg">No products found</p>
          <Link href="/products" className="text-primary hover:underline text-sm mt-2 inline-block">
            Clear filters
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/product/${product.slug}`}
              className="group rounded-xl border bg-card overflow-hidden transition-shadow hover:shadow-md"
            >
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
          ))}
        </div>
      )}
    </div>
  );
}
