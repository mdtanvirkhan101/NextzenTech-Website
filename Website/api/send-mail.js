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
      .map(([k, v]) => {
        const label = k.replace(/_/g, ' ');
        return `<tr>
          <td style="padding:11px 14px;border-bottom:1px solid #e2e8f0;font-weight:700;color:#071A52;background:#F8FBFF;width:38%;">${label}</td>
          <td style="padding:11px 14px;border-bottom:1px solid #e2e8f0;color:#1e293b;">${String(v || '—')}</td>
        </tr>`;
      })
      .join('');

    const html = `
    <div style="background:#F0F7FF;padding:28px 16px;font-family:'Segoe UI',Arial,sans-serif;">
      <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #dbeafe;box-shadow:0 8px 24px rgba(7,26,82,0.08);">
        <div style="background-color:#071A52;background:linear-gradient(135deg,#071A52,#0284C7);padding:24px 28px;color:#ffffff !important;">
          <div style="font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#7dd3fc !important;">NextZen Tech • Cloud PBX &amp; IPTSP</div>
          <h1 style="margin:6px 0 0;font-size:20px;font-weight:800;color:#ffffff !important;">${subject || 'New Website Submission'}</h1>
        </div>
        <div style="padding:24px 28px;">
          <table style="width:100%;border-collapse:collapse;font-size:13px;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;">
            ${rows}
          </table>
          <div style="margin-top:20px;padding:12px 16px;background:#F0F7FF;border-radius:10px;font-size:12px;color:#475569;">
            Submitted via <strong>nextzen-tech.com</strong> • Hotline: <strong>09644217200</strong>
          </div>
        </div>
      </div>
    </div>`;

    await transporter.sendMail({
      from: `"${from_name || 'NextZen Tech Website'}" <${process.env.SMTP_USER}>`,
      to: to || process.env.SMTP_USER,
      subject: subject || 'New Website Submission - NextZen Tech',
      html,
    });

    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
