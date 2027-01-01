export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const origin = req.headers?.origin || '';
  const allowedOrigins = [
    'https://triovateai.com',
    'https://www.triovateai.com',
    'http://localhost:4200',
    'http://localhost:3000'
  ];

  if (origin && !allowedOrigins.includes(origin)) {
    return res.status(403).json({ error: 'Unauthorized origin' });
  }

  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) {
    return res.status(500).json({
      error: 'GEMINI_API_KEY is missing in Vercel Environment Variables.'
    });
  }

  try {
    const expireTime = new Date(Date.now() + 10 * 60 * 1000).toISOString();
    const googleRes = await fetch(
      `https://generativelanguage.googleapis.com/v1alpha/auth_tokens?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          uses: 1,
          expireTime
        })
      }
    );

    const data = await googleRes.json();
    if (!googleRes.ok || !data?.name) {
      return res.status(googleRes.status || 500).json({
        error: data?.error?.message || 'Google Gemini failed to issue an ephemeral token.'
      });
    }

    return res.status(200).json({ token: String(data.name).trim() });
  } catch (err) {
    return res.status(500).json({
      error: err?.message || 'Internal token server error'
    });
  }
}
