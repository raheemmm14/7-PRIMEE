export default function AdminOrdersPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Orders</h1>
      <div className="rounded-xl border bg-card p-6">
        <p className="text-muted-foreground">
          No demo orders yet. Place an order from the storefront checkout to see it here
          (requires Supabase in Step 4).
        </p>
      </div>
    </div>
  );
}
