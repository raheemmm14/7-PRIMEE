import Link from 'next/link';
import { SEED_PRODUCTS } from '@/lib/seed-data';

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border bg-card p-6">
          <p className="text-sm text-muted-foreground">Total Products</p>
          <p className="text-3xl font-bold mt-1">{SEED_PRODUCTS.length}</p>
          <Link href="/admin/products" className="text-xs text-primary hover:underline mt-2 inline-block">
            Manage →
          </Link>
        </div>
        <div className="rounded-xl border bg-card p-6">
          <p className="text-sm text-muted-foreground">Demo Orders</p>
          <p className="text-3xl font-bold mt-1">0</p>
          <Link href="/admin/orders" className="text-xs text-primary hover:underline mt-2 inline-block">
            View →
          </Link>
        </div>
        <div className="rounded-xl border bg-card p-6">
          <p className="text-sm text-muted-foreground">Categories</p>
          <p className="text-3xl font-bold mt-1">5</p>
        </div>
      </div>
    </div>
  );
}
