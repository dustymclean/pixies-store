export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="page-shell">
      <section className="card status-card">
        <span className="eyebrow">Payment complete</span>
        <h1>Thanks. Your order went through.</h1>
        <p>
          Stripe has confirmed the payment. Your Discord order notification is triggered by the secure server-side webhook after Stripe sends the completed checkout event.
        </p>
        {params.session_id ? (
          <>
            <p className="small">Checkout session reference:</p>
            <code className="code">{params.session_id}</code>
          </>
        ) : null}
      </section>
    </main>
  );
}
