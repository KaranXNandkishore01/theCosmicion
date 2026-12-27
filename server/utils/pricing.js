const STYLE_BASE = {
  'Realistic Graphite': 9500,
  'Expressive Charcoal': 11500,
  'Fine Line Ink': 8800,
};

const SIZE_MULTIPLIER = {
  A4: 1.0,
  A3: 1.45,
  A2: 2.0,
  Custom: 2.35,
};

const FRAMING_PRICE = {
  'Unframed rolled': 0,
  'Classic black frame': 3200,
  'Gallery oak frame': 4800,
};

const SIZE_TURNAROUND = {
  A4: 7,
  A3: 10,
  A2: 14,
  Custom: 18,
};

/**
 * Compute authoritative commission estimate (INR) and turnaround days.
 */
function calculateCommissionEstimate({ style, size, subjectCount = 1, framingOption = 'Unframed rolled' }) {
  const base = STYLE_BASE[style] ?? 9500;
  const mult = SIZE_MULTIPLIER[size] ?? 1.0;
  const subjects = Math.max(1, Math.min(10, Number(subjectCount) || 1));
  const extraSubjectFee = (subjects - 1) * 3000;
  const framingFee = FRAMING_PRICE[framingOption] ?? 0;

  const estimatedPrice = Math.round(base * mult + extraSubjectFee + framingFee);
  const turnaroundDays = (SIZE_TURNAROUND[size] ?? 10) + (subjects - 1) * 2 + (framingFee > 0 ? 3 : 0);

  return { estimatedPrice, turnaroundDays };
}

module.exports = { calculateCommissionEstimate };
