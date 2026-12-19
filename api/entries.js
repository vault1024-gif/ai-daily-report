export default async function handler(req, res) {
  const topic = (req.query.topic || 'ai').toString();
  const url = `https://afdfjzhfmilglmsxhckf.supabase.co/rest/v1/entries?topic=eq.${encodeURIComponent(topic)}&select=date,data&order=date.desc&limit=90`;
  const r = await fetch(url, { headers: { apikey: process.env.SUPABASE_SECRET_KEY } });
  if (!r.ok) return res.status(502).json({ error: 'supabase ' + r.status });
  const rows = await r.json();
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
  res.status(200).json(rows.map(x => x.data));
}
