'use client';

import { useMemo, useState } from 'react';
import type { Product } from '@/lib/products';

type CartState = Record<string, number>;

export default function Storefront({ products }: { products: Product[] }) {
  const [cart, setCart] = useState<CartState>({});
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const items = useMemo(() => {
    return products
      .filter((product) => (cart[product.id] || 0) > 0)
      .map((product) => ({
        ...product,
        quantity: cart[product.id],
      }));
  }, [cart, products]);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function updateQty(productId: string, nextQty: number) {
    setCart((current) => {
      const copy = { ...current };
      if (nextQty <= 0) {
        delete copy[productId];
      } else {
        copy[productId] = nextQty;
      }
      return copy;
    });
  }

  async function checkout() {
    if (!items.length) {
      setError('Add at least one item to continue.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          name,
          items: items.map((item) => ({ id: item.id, quantity: item.quantity })),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Unable to start checkout.');
      }

      window.location.href = data.url;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong.';
      setError(message);
      setLoading(false);
    }
  }

  return (
    <div className="page-shell">
      <section className="hero">
        <span className="eyebrow">Pixies Store Starter</span>
        <h1>Checkout-ready storefront with Discord order alerts.</h1>
        <p>
          This starter gives you a clean product grid, cart, Stripe-hosted checkout, and a webhook-based order post to your Discord after successful payment.
        </p>
      </section>

      <div className="layout">
        <section>
          <div className="grid">
            {products.map((product) => {
              const quantity = cart[product.id] || 0;
              return (
                <article className="card" key={product.id}>
                  <div className="card-image" aria-hidden="true">{product.imageEmoji}</div>
                  <div className="card-body">
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <div className="price-row">
                      <span className="price">${(product.price / 100).toFixed(2)}</span>
                      {quantity === 0 ? (
                        <button className="btn btn-primary" onClick={() => updateQty(product.id, 1)}>
                          Add to cart
                        </button>
                      ) : (
                        <div className="qty-controls">
                          <button className="qty-btn" onClick={() => updateQty(product.id, quantity - 1)}>
                            −
                          </button>
                          <span>{quantity}</span>
                          <button className="qty-btn" onClick={() => updateQty(product.id, quantity + 1)}>
                            +
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <aside className="card cart">
          <h2>Your cart</h2>
          <p className="muted small">Stripe collects the payment. Discord gets the paid order details through a secure server-side webhook flow.</p>

          <div className="form-row">
            <label className="label" htmlFor="name">Customer name</label>
            <input id="name" className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Dusty McLean" />
          </div>

          <div className="form-row">
            <label className="label" htmlFor="email">Customer email</label>
            <input id="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" type="email" />
          </div>

          <div className="cart-list">
            {items.length === 0 ? (
              <p className="muted">Your cart is empty.</p>
            ) : (
              items.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div>
                    <strong>{item.name}</strong>
                    <div className="muted small">Qty {item.quantity}</div>
                  </div>
                  <div>${((item.price * item.quantity) / 100).toFixed(2)}</div>
                </div>
              ))
            )}
          </div>

          <div className="total-row">
            <strong>Total</strong>
            <strong>${(total / 100).toFixed(2)}</strong>
          </div>

          <button className="btn btn-primary btn-full" disabled={loading || items.length === 0} onClick={checkout}>
            {loading ? 'Redirecting…' : 'Checkout'}
          </button>

          {error ? <div className="notice" style={{ marginTop: 14 }}>{error}</div> : null}
        </aside>
      </div>
    </div>
  );
}
