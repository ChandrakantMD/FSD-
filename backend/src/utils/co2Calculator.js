// Simple CO2 savings calculator utility
export const calculateCO2Savings = (distanceKm = 0, passengers = 1) => {
  const avgCarEmissionPerKm = 0.192; // kg CO2 per km for single rider
  const sharedEmission = avgCarEmissionPerKm / Math.max(passengers, 1);
  const savings = (avgCarEmissionPerKm - sharedEmission) * distanceKm;
  return Math.max(savings, 0);
};
