import nodemailer from 'nodemailer';

export async function sendEmail(to, subject, html) {
  const t = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 465),
    secure: true,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
  });
  await t.sendMail({ from: `"Axios Auto Systems" <${process.env.SMTP_USER}>`, to, subject, html });
}