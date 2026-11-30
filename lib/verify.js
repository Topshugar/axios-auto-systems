// 100/100 = LIVE, below = REJECT. No human override.
export function verifySeller({ govId, selfie, bankName, idName }) {
  let score = 0;
  if (govId) score += 30;
  if (selfie) score += 20;
  if (bankName && idName && bankName.toLowerCase().trim() === idName.toLowerCase().trim()) score += 50;
  return { score, passed: score === 100 };
}
export function verifyCar({ vin, titleDoc, photos }) {
  let score = 0;
  if (vin && vin.length === 17) score += 40;
  if (titleDoc) score += 30;
  if (photos && photos.length >= 8) score += 30;
  return { score, passed: score === 100 };
}
export function verifyPartner({ company, gateway, bank, pci }) {
  let score = 0;
  if (company) score += 30;
  if (gateway) score += 30;
  if (bank) score += 20;
  if (pci) score += 20;
  return { score, passed: score === 100 };
}