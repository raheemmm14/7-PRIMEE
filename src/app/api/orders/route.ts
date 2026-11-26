import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();

  // Simulate order creation with a generated ID
  const orderId = `ORD-${Date.now().toString(36).toUpperCase()}`;

  // Placeholder: in Step 4 this will insert into Supabase
  return NextResponse.json(
    {
      orderId,
      message: 'Order placed (simulated)',
      data: body,
    },
    { status: 201 }
  );
}
