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

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const name = String(body.name || 'Prospective Client').slice(0, 60);
    const company = String(body.company || 'Enterprise Inquiry').slice(0, 80);
    const email = String(body.email || '').trim().slice(0, 100);
    const whatsapp = String(body.whatsapp || '').trim().slice(0, 30);
    const preferredTime = String(body.preferredTime || 'Tuesday at 11:00 AM').slice(0, 80);
    const topic = String(body.topic || 'Cognitive AI & Principal Architect Pricing Discussion').slice(0, 200);

    const bookingId = `TRV-${Date.now().toString(36).toUpperCase()}`;

    const web3Key = (process.env.WEB3FORMS_ACCESS_KEY || '').trim();
    if (web3Key) {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: web3Key,
          subject: `[Trio Voice AI Booking ${bookingId}] ${name} (${company})`,
          from_name: 'Trio Voice Concierge - TriovateAI',
          name,
          company,
          email: email || 'Pending via Calendar/WhatsApp link',
          whatsapp: whatsapp || 'Pending via Calendar/WhatsApp link',
          preferred_time: preferredTime,
          requirement_summary: topic
        })
      }).catch(() => {});
    }

    const calTitle = encodeURIComponent(`TriovateAI Principal Architect Session: ${name} (${company})`);
    const calDetails = encodeURIComponent(
      `Booking ID: ${bookingId}\nAttendee: ${name} (${company})\nEmail: ${email || 'N/A'}\nWhatsApp: ${whatsapp || 'N/A'}\nScheduled Time: ${preferredTime}\nFocus: ${topic}\n\nHosted by TriovateAI Principal Solutions Architect (contact@triovateai.com)`
    );
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${calTitle}&details=${calDetails}&add=contact@triovateai.com${email ? ',' + encodeURIComponent(email) : ''}`;

    const waText = encodeURIComponent(
      `Hi TriovateAI Team, I just booked a Principal Architect Session (${bookingId}) via Trio Voice AI.\nName: ${name}\nCompany: ${company}\nTime: ${preferredTime}\nEmail: ${email || 'N/A'}\nWhatsApp: ${whatsapp || 'N/A'}\nFocus: ${topic}`
    );
    const whatsappConfirmUrl = `https://wa.me/918309350392?text=${waText}`;

    return res.status(200).json({
      success: true,
      bookingId,
      name,
      company,
      email,
      whatsapp,
      preferredTime,
      topic,
      googleCalendarUrl,
      whatsappConfirmUrl
    });
  } catch (err) {
    return res.status(500).json({ error: err?.message || 'Failed to schedule meeting' });
  }
}
