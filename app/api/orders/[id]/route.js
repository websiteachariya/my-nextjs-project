import { NextResponse } from 'next/server';
import { db } from '../../../../lib/db';

/**
 * GET /api/orders/[id]
 * Retrieves an order detail by its unique Order ID.
 */
export async function GET(request, { params }) {
  try {
    const resolvedParams = await params;
    const orderId = resolvedParams.id;

    const order = db.orders.find((o) => o.orderId === orderId);

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    return NextResponse.json(order);
  } catch (error) {
    console.error(`API Order Detail [id=${params?.id}] GET Error:`, error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
