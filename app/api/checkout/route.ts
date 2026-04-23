import { NextRequest, NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';
import { productMap } from '@/lib/products';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

    if (!siteUrl) {
      return NextResponse.json({ error: 'Missing NEXT_PUBLIC_SITE_URL' }, { status: 500 });
    }

    const email = typeof body.email === 'string' ? body.email : undefined;
    const name = typeof body.name === 'string' ? body.name : undefined;
    const requestedItems = Array.isArray(body.items) ? body.items : [];

    if (!requestedItems.length) {
      return NextResponse.json({ error: 'No items submitted.' }, { status: 400 });
    }

    const line_items = requestedItems.map((item: { id: string; quantity: number }) => {
      const product = productMap.get(item.id);
      if (!product) {
        throw new Error(`Invalid product: ${item.id}`);
      }

      const quantity = Number(item.quantity);
      if (!Number.isInteger(quantity) || quantity < 1) {
        throw new Error(`Invalid quantity for ${item.id}`);
      }

      return {
        quantity,
        price_data: {
          currency: 'usd',
          product_data: {
            name: product.name,
            description: product.description,
            metadata: {
              productId: product.id,
            },
          },
          unit_amount: product.price,
        },
      };
    });

    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/cancel`,
      billing_address_collection: 'auto',
      line_items,
      customer_email: email,
      metadata: {
        customerName: name || '',
      },
      custom_text: {
        submit: {
          message: name ? `Order for ${name}` : 'Thank you for your order.',
        },
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unable to create checkout session.' },
      { status: 500 }
    );
  }
}
