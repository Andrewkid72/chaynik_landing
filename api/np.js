export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, error: "Method not allowed" });
  }

  const apiKey = process.env.NP_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ success: false, error: "Missing NP_API_KEY" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }

  const { modelName, calledMethod, methodProperties } = body || {};
  if (!modelName || !calledMethod) {
    return res.status(400).json({ success: false, error: "Invalid NP payload" });
  }

  try {
    const npRes = await fetch("https://api.novaposhta.ua/v2.0/json/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        apiKey: String(apiKey).trim(),
        modelName,
        calledMethod,
        methodProperties: methodProperties || {}
      })
    });

    const data = await npRes.json().catch(() => ({}));
    return res.status(npRes.status).json(data);
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err?.message || "Nova Poshta proxy error"
    });
  }
}