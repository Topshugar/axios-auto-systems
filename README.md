# Axios Auto Systems

Axios Auto Systems is a trusted car marketplace where only fully verified cars can be listed.

Axios = Worthy of Trust.

## How It Works

- Sellers list cars with proof. Verification is automatic. 100/100 = LIVE. Below 100 = auto-reject.
- Buyers browse only verified cars.
- At checkout, the buyer chooses a payment method and a verified Partner to hold the money.
- Money is held in USD by the Partner. It is only released to the seller after the buyer confirms delivery.

## Roles

- **Owner / Admin:** Owns the platform. Views Partners, Sellers, Buyers, Cars, Payments, and Audit Logs. Magic Link login only.
- **Seller:** Lists cars with proof.
- **Buyer:** Pays and confirms delivery.
- **Partner:** Verified gateway owner who holds buyer money safely.

## Partnership Program

Partners submit company, director, gateway, and bank information through the Become A Partner form.

Gateway information submitted by Partners is stored in the database and is viewable only by Admin. Admin adds gateway keys to Vercel Environment Variables as Secrets.

No secret keys are stored in the codebase or in GitHub.

## Tech Stack

- Frontend: Next.js
- Backend: Node.js on Vercel Serverless Functions
- Database: PostgreSQL (Neon / Supabase)
- File Storage: Cloudinary / AWS S3
- Hosting: Vercel
- Email: Nodemailer

## Environment Variables

See `.env.example` for required variables. Real keys must only be set in Vercel Dashboard, never in GitHub.

## Verification

- Government ID
- VIN (17 characters, decoded via NHTSA / CarAPI)
- OCR for Title / Registration / Inspection
- EXIF + Reverse Image Check for photos
- Bank Name = ID Name

All verification results are saved in the Audit Log.

## License

Private. All rights reserved.