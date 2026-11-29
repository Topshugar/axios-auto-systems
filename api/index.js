const { sendEmail } = require('./send-email');
const { verifyCar } = require('./verify-car');

// Main entry point for Axios Auto Systems on Vercel.
// Handles vehicle submissions, verification and notification.
module.exports = async (req, res) => {
  if (req.method === 'POST' && req.url === '/api/submit-car') {
    const car = req.body;
    const result = await verifyCar(car);

    if (result.approved) {
      // Notify the seller that the vehicle is now live
      await sendEmail(car.sellerEmail, "Axios - Vehicle Approved", "Your vehicle has passed verification and is now live on the dealer's website.");
      return res.json({ status: "LIVE", ...result });
    } else {
      // Notify the seller that the vehicle has been declined
      await sendEmail(car.sellerEmail, "Axios - Vehicle Declined", "Your vehicle did not pass automatic verification.");
      return res.json({ status: "REJECTED", ...result });
    }
  }

  return res.json({ message: "Axios Auto Systems API is running on Vercel" });
};