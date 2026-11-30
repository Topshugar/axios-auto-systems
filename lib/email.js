import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: Number(process.env.SMTP_PORT || 587),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

function moneyUSD(n){
  return "$" + Number(n).toLocaleString() + " USD";
}

export async function sendEmail(to, subject, html){
  if(!to) return;
  try{
    await transporter.sendMail({
      from: process.env.FROM_EMAIL || '"AXIOS AUTO SYSTEMS" <noreply@axiosautosystems.com>',
      to,
      subject,
      html,
    });
  }catch(e){
    console.error('Email failed:', e.message);
  }
}

export const emails = {
  sellerRegistered: (name) => `
    <div style="font-family:Arial;padding:20px">
      <h2>Welcome to AXIOS AUTO SYSTEMS, ${name}</h2>
      <p>Your seller account is ready.</p>
      <p>You can now list cars. Every car goes through <b>100% automatic verification</b>:</p>
      <ul>
        <li>Government ID check</li>
        <li>VIN decode (17 chars)</li>
        <li>Title + Registration + Inspection - OCR</li>
        <li>8 Photos + 30s Video - EXIF check</li>
        <li>Bank Name must match ID Name</li>
      </ul>
      <p>Only 100/100 goes live. Prices in USD.</p>
    </div>
  `,
  carApproved: (title, price) => `
    <div style="font-family:Arial;padding:20px">
      <h2>✅ Your Car is LIVE!</h2>
      <p><b>${title}</b> scored <b>100/100</b> and is now live.</p>
      <p>Price: <b>${moneyUSD(price)}</b></p>
      <p>Buyers can now see it and pay via gateway. Money will be HELD until buyer confirms delivery.</p>
    </div>
  `,
  carRejected: (title, failed) => `
    <div style="font-family:Arial;padding:20px">
      <h2>❌ Your Car was Rejected</h2>
      <p><b>${title}</b> did not score 100/100.</p>
      <p>Failed checks: <b>${(failed||[]).join(', ')}</b></p>
      <p>Please fix and resubmit. Admin cannot override this - it is automatic for safety.</p>
    </div>
  `,
  paymentHeld: (title, amount) => `
    <div style="font-family:Arial;padding:20px">
      <h2>💳 Payment HELD - ${moneyUSD(amount)}</h2>
      <p>Your payment for <b>${title}</b> is HELD by the gateway in USD.</p>
      <p>Seller does NOT get the money yet.</p>
      <p><b>After you receive the car</b>, go to the car page and click <b>"Car Received — Release Money to Seller"</b>.</p>
      <p>Never pay seller directly. Only pay via Axios gateway.</p>
    </div>
  `,
  deliveryConfirmed: (title, amount) => `
    <div style="font-family:Arial;padding:20px">
      <h2>✅ Delivery Confirmed - Money Released</h2>
      <p>You confirmed delivery for <b>${title}</b>.</p>
      <p><b>${moneyUSD(amount)}</b> has been released to the seller.</p>
      <p>Thank you for using AXIOS AUTO SYSTEMS.</p>
    </div>
  `,
};