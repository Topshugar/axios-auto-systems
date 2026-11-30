import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 465),
  secure: true,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
});

export async function sendEmail(to, subject, html) {
  await transporter.sendMail({ from: `"Axios Auto Systems" <${process.env.SMTP_USER}>`, to, subject, html });
}

export const emails = {
  sellerRegistered: (name) => `<h2>Welcome ${name}</h2><p>Your seller account is created on Axios Auto Systems. Upload your ID + car documents for auto-verification.</p>`,
  carApproved: (title) => `<h2>Car Approved ✅</h2><p>${title} scored 100% and is now LIVE.</p>`,
  carRejected: (title, reasons) => `<h2>Car Rejected ❌</h2><p>${title} failed auto-verification.</p><p>Reasons: ${reasons.join(', ')}</p>`,
  paymentHeld: (title, amount) => `<h2>Payment Held 🔒</h2><p>₦${amount} for ${title} is held by the gateway. It will release only after you confirm delivery.</p>`,
  deliveryConfirmed: (title) => `<h2>Delivery Confirmed ✅</h2><p>Money for ${title} has been released to seller.</p>`
};