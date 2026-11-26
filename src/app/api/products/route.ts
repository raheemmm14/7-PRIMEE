import { NextResponse } from 'next/server';
import { SEED_PRODUCTS } from '@/lib/seed-data';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const model = searchParams.get('model');

  let products = SEED_PRODUCTS;
  if (category) {
    products = products.filter((p) => p.category === category);
  }
  if (model) {
    products = products.filter((p) =>
      p.compatible_models.some((m) => m.toLowerCase() === model.toLowerCase())
    );
  }

  return NextResponse.json({ products, total: products.length });
}

export async function POST(request: Request) {
  const body = await request.json();
  // Placeholder: in Step 4 this will insert into Supabase
  return NextResponse.json(
    { message: 'Product creation requires Supabase (Step 4)', data: body },
    { status: 201 }
  );
}
