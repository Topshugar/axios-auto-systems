const nodemailer = require('nodemailer');

// Sends an authorised email from Axios Auto Systems.
// All credentials are held securely in Vercel Environment Variables.
// No credentials are to be stored in the source code or on GitHub.
async function sendEmail(to, subject, text) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: 465,
    secure: true,
    auth: {
      user: process.env.SMTP_USER, // hello@axiosautosystems.com
      pass: process.env.SMTP_PASS
    }
  });

  await transporter.sendMail({
    from: '"Axios Auto Systems" <hello@axiosautosystems.com>',
    to,
    subject,
    text
  });

  return { success: true };
}

module.exports = { sendEmail };