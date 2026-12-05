const nodemailer = require('nodemailer');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  try {
    const { to, subject, from_name, ...fields } = req.body || {};
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtppro.zoho.com',
      port: Number(process.env.SMTP_PORT || 465),
      secure: Number(process.env.SMTP_PORT || 465) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const rows = Object.entries(fields)
      .map(([k, v]) => `<tr><td style="padding:8px 12px;border:1px solid #e2e8f0;font-weight:bold;background:#f8fafc;">${k}</td><td style="padding:8px 12px;border:1px solid #e2e8f0;">${String(v || '')}</td></tr>`)
      .join('');

    await transporter.sendMail({
      from: `"${from_name || 'NextZen Tech Website'}" <${process.env.SMTP_USER}>`,
      to: to || process.env.SMTP_USER,
      subject: subject || 'New Website Submission - NextZen Tech',
      html: `<div style="font-family:sans-serif;max-width:600px;"><h2 style="color:#071A52;">${subject || 'New Submission'}</h2><table style="width:100%;border-collapse:collapse;font-size:13px;">${rows}</table></div>`,
    });

    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
