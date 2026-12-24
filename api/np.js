export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const body = {
    ...req.body,
    apiKey: process.env.NP_API_KEY
  };

  const response = await fetch("https://api.novaposhta.ua/v2.0/json/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });

  const data = await response.json();
  return res.status(200).json(data);
}