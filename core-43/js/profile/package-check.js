// Package price checks (pure, unit-tested): ranges must make sense before prices reach a proposal.
export function packageWarnings(k) {
  const w = [];
  const chk = (lo, def, hi, label) => {
    if (lo != null && hi != null && lo > hi) w.push(`${label}: the low price is above the high price.`);
    if (def != null && lo != null && def < lo) w.push(`${label}: the default is below the range.`);
    if (def != null && hi != null && def > hi) w.push(`${label}: the default is above the range.`);
  };
  chk(k.setupMinCents, k.setupDefaultCents, k.setupMaxCents, 'Setup');
  chk(k.monthlyMinCents, k.monthlyDefaultCents, k.monthlyMaxCents, 'Monthly');
  if (!k.name?.trim()) w.push('The package needs a name.');
  return w;
}
