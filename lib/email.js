import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 465),
  secure: true,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
});

export async function sendEmail(to, subject, html) {
  await transporter.sendMail({
    from: `"Axios Auto Systems" <${process.env.SMTP_USER}>`,
    to,
    subject,
    html
  });
}

export const emails = {
  sellerRegistered: (name) =>
    `<h2>Welcome ${name}</h2>
     <p>Your seller account is created on Axios Auto Systems.</p>
     <p>Upload your ID + car documents for auto-verification. Price must be in USD.</p>`,

  carApproved: (title, price) =>
    `<h2>Car Approved ✅</h2>
     <p><b>${title}</b> scored 100% and is now LIVE.</p>
     <p>Price: <b>$${Number(price||0).toLocaleString()} USD</b></p>`,

  carRejected: (title, reasons) =>
    `<h2>Car Rejected ❌</h2>
     <p><b>${title}</b> failed auto-verification.</p>
     <p>Reasons: ${reasons.join(', ')}</p>
     <p>Fix and resubmit. No human can override this.</p>`,

  paymentHeld: (title, amount) =>
    `<h2>Payment Held 🔒</h2>
     <p><b>$${Number(amount).toLocaleString()} USD</b> for <b>${title}</b> is held by the gateway (USD).</p>
     <p>It will release only after you click "Car Received". No direct transfer to seller.</p>`,

  deliveryConfirmed: (title, amount) =>
    `<h2>Delivery Confirmed ✅</h2>
     <p>Money for <b>${title}</b> — <b>$${Number(amount||0).toLocaleString()} USD</b> — has been released to seller.</p>`
};