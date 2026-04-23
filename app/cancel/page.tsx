import Link from 'next/link';

export default function CancelPage() {
  return (
    <main className="page-shell">
      <section className="card status-card">
        <span className="eyebrow">Checkout canceled</span>
        <h1>No payment was completed.</h1>
        <p>You can head back to the storefront and try again whenever you're ready.</p>
        <Link href="/" className="btn btn-secondary" style={{ display: 'inline-block', marginTop: 12 }}>
          Return to store
        </Link>
      </section>
    </main>
  );
}
