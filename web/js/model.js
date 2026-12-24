export function peakBac(drinks, weightKg = 70, r = 0.68, gramsPerDrink = 14) {
  const alcoholG = Math.max(0, drinks) * gramsPerDrink;
  return (alcoholG / (Math.max(0.4, r) * Math.max(35, weightKg) * 1000)) * 100;
}
export function bacAtHour(drinks, hours, weightKg = 70, r = 0.68, beta = 0.015) {
  return Math.max(0, peakBac(drinks, weightKg, r) - Math.max(0.005, beta) * Math.max(0, hours));
}
export function hoursToZero(drinks, weightKg = 70, r = 0.68, beta = 0.015) {
  return peakBac(drinks, weightKg, r) / Math.max(0.005, beta);
}
