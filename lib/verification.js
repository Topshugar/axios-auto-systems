export function runAutoVerification({ seller, car, files }) {
  const failed = [];
  let score = 100;

  if (!seller?.full_name || !seller?.email) {
    failed.push('GOVERNMENT_ID');
    score -= 20;
  }

  const vin = (car?.vin || '').trim().toUpperCase();
  if (vin.length !== 17) {
    failed.push('VIN_DECODED');
    score -= 20;
  }
  if (/[IOQ]/.test(vin)) {
    if (!failed.includes('VIN_DECODED')) failed.push('VIN_DECODED');
  }

  const docs = files?.documents || [];
  if (!docs || docs.length < 3) {
    failed.push('DOCUMENTS_OCR');
    score -= 20;
  }

  const photos = files?.photos || [];
  const hasVideo = files?.video || files?.video_url;
  if (photos.length < 8 || !hasVideo) {
    failed.push('PHOTOS_VIDEO');
    score -= 20;
  }

  const bankName = (seller?.bank_account_name || '').toLowerCase().trim();
  const idName = (seller?.full_name || '').toLowerCase().trim();
  if (!bankName || !idName || bankName !== idName) {
    failed.push('BANK_NAME_MATCH');
    score -= 20;
  }

  if (score < 0) score = 0;
  const passed = score === 100 && failed.length === 0;

  return {
    score: passed ? 100 : score,
    passed,
    failed,
    audit: {
      time: new Date().toISOString(),
      score: passed ? 100 : score,
      failed,
      note: passed ? 'Auto-approved 100/100' : 'Auto-rejected - below 100',
    }
  };
}