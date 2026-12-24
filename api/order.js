export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const { name, phone, delivery, address, product } = req.body;

  const text =
    `🛒 Нове замовлення (Baza Domu)!\n` +
    `📦 Товар: ${product}\n` +
    `👤 Ім'я: ${name}\n` +
    `📞 Телефон: ${phone}\n` +
    `🚚 Доставка: ${delivery}\n` +
    `📍 Адреса: ${address}`;

  const tgRes = await fetch(
    `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: process.env.CHAT_ID,
        text
      })
    }
  );

  if (!tgRes.ok) return res.status(500).json({ ok: false });
  return res.status(200).json({ ok: true });
}