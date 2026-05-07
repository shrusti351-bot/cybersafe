const nodemailer = require('nodemailer');

function canSendEmail() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

function createTransport() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
}

async function sendReportConfirmation(toEmail, reportId) {
  if (!toEmail) return { sent: false };
  if (!canSendEmail()) return { sent: false };

  const transporter = createTransport();
  const from = process.env.SMTP_FROM || 'CyberSafe Hub <no-reply@cybersafe.local>';

  await transporter.sendMail({
    from,
    to: toEmail,
    subject: `CyberSafe Hub Report Received (${reportId})`,
    text: `Your report has been received.\n\nReport ID: ${reportId}\n\nYou can track it using the Report ID on the website.\n`,
  });

  return { sent: true };
}

module.exports = { sendReportConfirmation };

