import { NextResponse } from 'next/server';
import { db } from '../../../../lib/db';

/**
 * GET /api/products/[id]
 * Retrieves a single product by its ID.
 */
export async function GET(request, { params }) {
  try {
    const resolvedParams = await params;
    const productId = parseInt(resolvedParams.id, 10);
    
    const product = db.products.find((p) => p.id === productId);

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json(product);
  } catch (error) {
    console.error(`API Product Detail [id=${params?.id}] GET Error:`, error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
