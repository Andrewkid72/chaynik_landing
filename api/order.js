export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const token = process.env.BOT_TOKEN;
  const chatId = process.env.CHAT_ID;

  if (!token || !chatId) {
    return res.status(500).json({ ok: false, error: "Missing BOT_TOKEN or CHAT_ID" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }

  const { product, name, phone, delivery, address } = body || {};

  const text = [
    "🛒 <b>Нове замовлення · Baza Domu</b>",
    "━━━━━━━━━━━━━━━━━━━━",
    `☕ <b>Товар:</b> ${escapeHtml(product || "-")}`,
    `👤 <b>Ім'я:</b> ${escapeHtml(name || "-")}`,
    `📞 <b>Телефон:</b> ${escapeHtml(phone || "-")}`,
    `🚚 <b>Доставка:</b> ${escapeHtml(delivery || "-")}`,
    `📍 <b>Адреса:</b> ${escapeHtml(address || "-")}`
  ].join("\n");

  try {
    const tgRes = await fetch(`https://api.telegram.org/bot${String(token).trim()}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: String(chatId).trim(),
        text,
        parse_mode: "HTML"
      })
    });

    const tgData = await tgRes.json().catch(() => ({}));
    if (!tgRes.ok || !tgData.ok) {
      return res.status(500).json({
        ok: false,
        error: tgData.description || `Telegram HTTP ${tgRes.status}`
      });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: err?.message || "Server error"
    });
  }
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}