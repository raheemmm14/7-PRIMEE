import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default async function OrderSuccessPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;

  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center">
      <div className="text-5xl mb-6">🎉</div>
      <h1 className="text-2xl font-bold mb-2">Order Placed!</h1>
      <p className="text-muted-foreground mb-1">
        Thank you for shopping with us (prototype).
      </p>
      <p className="text-sm font-mono bg-muted rounded-md px-3 py-2 inline-block mt-4 mb-8">
        Order ID: {orderId}
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link href="/">
          <Button className="min-h-[44px] w-full sm:w-auto">Back to Home</Button>
        </Link>
        <Link href="/products">
          <Button variant="outline" className="min-h-[44px] w-full sm:w-auto">
            Continue Shopping
          </Button>
        </Link>
      </div>
    </div>
  );
}
