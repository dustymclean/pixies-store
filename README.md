# Pixies Store Starter

GitHub-ready Next.js storefront with:

- product grid and cart
- Stripe Checkout for real payment processing
- Discord webhook order notifications after successful payment
- simple local product catalog you can edit in code

## Stack

- Next.js App Router
- TypeScript
- Stripe Checkout
- Discord webhook

## 1) Install

```bash
npm install
```

## 2) Add environment variables

Copy `.env.example` to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

Required variables:

- `NEXT_PUBLIC_SITE_URL`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `DISCORD_WEBHOOK_URL`

## 3) Run locally

```bash
npm run dev
```

## 4) Start Stripe webhook forwarding locally

Install the Stripe CLI, then run:

```bash
stripe listen --forward-to localhost:3000/api/stripe-webhook
```

The CLI prints a webhook signing secret. Put that value into `STRIPE_WEBHOOK_SECRET`.

## 5) Test checkout

- open `http://localhost:3000`
- add products to cart
- click checkout
- finish payment with a Stripe test card
- after successful payment, Stripe sends `checkout.session.completed`
- your server receives the webhook and posts the order into Discord

## Where to edit products

Edit `lib/products.ts`.

Each product uses price values in cents.

## Recommended production deploy

- Vercel for the app
- Stripe for payments
- Discord webhook for order intake

## Files you will care about most

- `app/page.tsx` — storefront page
- `components/Storefront.tsx` — cart UI and checkout button
- `app/api/checkout/route.ts` — creates Stripe Checkout sessions
- `app/api/stripe-webhook/route.ts` — verifies Stripe webhook and posts order to Discord
- `lib/products.ts` — catalog data
- `lib/discord.ts` — Discord embed payload

## Notes

- This starter uses Stripe-hosted checkout instead of collecting raw card data yourself.
- Orders are sent to Discord only after the Stripe webhook confirms payment.
- You should keep all secrets on the server and never expose them in client-side code.
