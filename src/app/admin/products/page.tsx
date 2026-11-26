import Link from 'next/link';
import { SEED_PRODUCTS } from '@/lib/seed-data';
import { STORE_CONFIG } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function AdminProductsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Products</h1>
        <Link href="/admin/products/new">
          <Button className="min-h-[44px]">+ Add Product</Button>
        </Link>
      </div>

      <div className="rounded-xl border bg-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              <th className="px-4 py-3 text-left font-medium">Product</th>
              <th className="px-4 py-3 text-left font-medium hidden sm:table-cell">Category</th>
              <th className="px-4 py-3 text-right font-medium">Price</th>
              <th className="px-4 py-3 text-right font-medium hidden md:table-cell">Variants</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {SEED_PRODUCTS.map((product) => (
              <tr key={product.id} className="hover:bg-muted/30">
                <td className="px-4 py-3">
                  <p className="font-medium line-clamp-1">{product.name}</p>
                  <p className="text-xs text-muted-foreground">{product.brand}</p>
                </td>
                <td className="px-4 py-3 hidden sm:table-cell">
                  <Badge variant="secondary">{product.category}</Badge>
                </td>
                <td className="px-4 py-3 text-right">
                  {STORE_CONFIG.currencySymbol}{product.price.toLocaleString('en-IN')}
                </td>
                <td className="px-4 py-3 text-right hidden md:table-cell">
                  {product.variants.length}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
