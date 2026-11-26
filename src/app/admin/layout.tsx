import Link from 'next/link';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-muted/30">
      <header className="border-b bg-background">
        <div className="mx-auto max-w-7xl flex items-center gap-6 px-4 h-14 sm:px-6">
          <Link href="/admin" className="font-bold text-lg">
            Admin
          </Link>
          <nav className="flex gap-4 text-sm text-muted-foreground">
            <Link href="/admin/products" className="hover:text-foreground">
              Products
            </Link>
            <Link href="/admin/orders" className="hover:text-foreground">
              Orders
            </Link>
          </nav>
          <div className="flex-1" />
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
            ← Storefront
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}
