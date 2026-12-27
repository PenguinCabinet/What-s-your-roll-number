const collator = new Intl.Collator('ja');

export function parseWeights(csv) {
  const rows = csv.trim().split(/\r?\n/).map((line) => {
    const [, reading, weight] = line.split(',');
    const ratio = Number(weight);
    if (!reading || !Number.isFinite(ratio) || ratio <= 0) {
      throw new Error(`Invalid name data: ${line}`);
    }
    return { reading, weight: ratio };
  });
  const total = rows.reduce((sum, row) => sum + row.weight, 0);
  return rows.map(({ reading, weight }) => ({ reading, weight: weight / total }));
}

export function calculateRanks(last, first, size, lastNames, firstNames) {
  if (!Number.isInteger(size) || size < 1 || size > 1000) {
    throw new RangeError('クラス人数は1〜1000人の整数で入力してください。');
  }
  const earlierFirst = firstNames.reduce((sum, { reading, weight }) =>
    collator.compare(reading, first) < 0 ? sum + weight : sum, 0);
  const earlier = lastNames.reduce((sum, { reading, weight }) => {
    const order = collator.compare(reading, last);
    if (order < 0) return sum + weight;
    if (order === 0) return sum + weight * earlierFirst;
    return sum;
  }, 0);
  const probability = Math.max(0, Math.min(earlier, 1));

  // Rank minus one counts how many of the other students sort before the user.
  // Expand outwards from the binomial mode to avoid underflow at the endpoints.
  const trials = size - 1;
  const mode = Math.min(trials, Math.floor(size * probability));
  const masses = Array(size).fill(0);
  masses[mode] = 1;
  if (probability > 0 && probability < 1) {
    for (let k = mode; k > 0; k--) {
      masses[k - 1] = masses[k] * (k / (trials - k + 1)) * ((1 - probability) / probability);
    }
    for (let k = mode; k < trials; k++) {
      masses[k + 1] = masses[k] * ((trials - k) / (k + 1)) * (probability / (1 - probability));
    }
  }
  const total = masses.reduce((sum, mass) => sum + mass, 0);
  let cumulative = 0;
  return masses.map((mass, index) => {
    cumulative += mass;
    return { rank: index + 1, mass: mass / total, cumulative: cumulative / total };
  });
}
