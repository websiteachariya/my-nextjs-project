import { NextResponse } from 'next/server';
import { db } from '../../../lib/db';

/**
 * POST /api/orders
 * Places an order, validates inputs, decreases stock levels, and saves details.
 */
export async function POST(request) {
  try {
    const payload = await request.json();
    const { formData, items, paymentMethod } = payload;

    // 1. Basic schema validation
    if (!formData || !items || !Array.isArray(items) || items.length === 0 || !paymentMethod) {
      return NextResponse.json({ error: 'Invalid order structure or missing cart items' }, { status: 400 });
    }

    const { fullName, email, phone, address, city, state, zip } = formData;
    if (!fullName || !email || !phone || !address || !city || !state || !zip) {
      return NextResponse.json({ error: 'All shipping information fields are required' }, { status: 400 });
    }

    // 2. Stock inventory check & compiling items list
    const validatedItems = [];
    let subTotal = 0;

    for (const item of items) {
      const dbProduct = db.products.find((p) => p.id === item.product.id);
      if (!dbProduct) {
        return NextResponse.json({ error: `Product ID ${item.product.id} does not exist` }, { status: 404 });
      }

      if (dbProduct.stock < item.quantity) {
        return NextResponse.json(
          { error: `Insufficient inventory for ${dbProduct.name}. Only ${dbProduct.stock} left in stock.` },
          { status: 400 }
        );
      }

      validatedItems.push({
        id: dbProduct.id,
        name: dbProduct.name,
        price: dbProduct.price,
        quantity: item.quantity,
        image: dbProduct.image
      });

      subTotal += dbProduct.price * item.quantity;
    }

    // 3. Decrement stock levels in simulated database
    for (const item of items) {
      const dbProduct = db.products.find((p) => p.id === item.product.id);
      dbProduct.stock -= item.quantity;
    }

    // 4. Compile checkout financial totals
    const tax = subTotal * 0.08;
    const shipping = subTotal >= 50 ? 0 : 5.99;
    const total = subTotal + tax + shipping;

    // 5. Generate mock order record
    const mockOrderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    const newOrder = {
      orderId: mockOrderId,
      customer: { fullName, email, phone, address, city, state, zip },
      items: validatedItems,
      paymentMethod,
      pricing: { subTotal, tax, shipping, total },
      createdAt: new Date().toISOString()
    };

    db.orders.push(newOrder);

    return NextResponse.json(newOrder, { status: 201 });
  } catch (error) {
    console.error('API Orders POST Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
