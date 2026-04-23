type DiscordField = {
  name: string;
  value: string;
  inline?: boolean;
};

export async function sendOrderToDiscord({
  sessionId,
  customerEmail,
  customerName,
  amountTotal,
  items,
}: {
  sessionId: string;
  customerEmail?: string | null;
  customerName?: string | null;
  amountTotal?: number | null;
  items: { name: string; quantity: number; total: number }[];
}) {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) {
    console.warn('DISCORD_WEBHOOK_URL not set; skipping Discord notification.');
    return;
  }

  const fields: DiscordField[] = [
    {
      name: 'Session ID',
      value: sessionId,
    },
    {
      name: 'Customer',
      value: customerName || 'Unknown',
      inline: true,
    },
    {
      name: 'Email',
      value: customerEmail || 'Unknown',
      inline: true,
    },
    {
      name: 'Order Total',
      value: typeof amountTotal === 'number' ? `$${(amountTotal / 100).toFixed(2)}` : 'Unknown',
      inline: true,
    },
    {
      name: 'Items',
      value: items.length
        ? items.map((item) => `• ${item.name} x${item.quantity} — $${(item.total / 100).toFixed(2)}`).join('\n')
        : 'No line items found',
    },
  ];

  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      username: 'Pixies Store Orders',
      embeds: [
        {
          title: 'New Paid Order',
          color: 0x6ea8fe,
          fields,
          timestamp: new Date().toISOString(),
        },
      ],
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Discord webhook failed: ${response.status} ${text}`);
  }
}
