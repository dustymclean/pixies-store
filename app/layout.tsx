import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pixies Store Starter',
  description: 'GitHub-ready storefront with Stripe Checkout and Discord order notifications.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
