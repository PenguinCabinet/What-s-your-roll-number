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

export function calculateRanks(fullName, size, lastNames, firstNames) {
  if (!Number.isInteger(size) || size < 1 || size > 1000) {
    throw new RangeError('クラス人数は1〜1000人の整数で入力してください。');
  }
  let earlier = 0;
  let other = 0;
  for (const last of lastNames) {
    for (const first of firstNames) {
      const weight = last.weight * first.weight;
      if (collator.compare(last.reading + first.reading, fullName) < 0) {
        earlier += weight;
      } else {
        other += weight;
      }
    }
  }
  const probability = earlier / (earlier + other);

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
