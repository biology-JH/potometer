export type PlantType = "mesophyte" | "xerophyte";

export interface Conditions {
  temperature: number;
  light: number;
  wind: number;
  humidity: number;
}

export interface ModelResult {
  rate: number;
  temperatureFactor: number;
  lightFactor: number;
  windFactor: number;
  humidityFactor: number;
  plantFactor: number;
  stressThreshold: number;
  heatStress: number;
}

export const DEFAULT_CONDITIONS: Conditions = {
  temperature: 24,
  light: 72,
  wind: 1.2,
  humidity: 45,
};

export const DEFAULT_RADIUS_MM = 0.5;
export const MODEL_BASE_RATE = 2.2;
export const MAX_DISTANCE_MM = 40;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/**
 * An illustrative conductance model, not a fitted or species-specific equation.
 * Temperature uses a Q10≈2 rise below a stress threshold and an exponential
 * decline above it. Other factors are multiplicative response modifiers.
 */
export function calculateUptakeRate(
  conditions: Conditions,
  plant: PlantType,
): ModelResult {
  const isXerophyte = plant === "xerophyte";
  const stressThreshold = isXerophyte ? 38 : 34;
  const temperature = clamp(conditions.temperature, 10, 40);
  const light = clamp(conditions.light, 0, 100);
  const wind = clamp(conditions.wind, 0, 10);
  const humidity = clamp(conditions.humidity, 10, 90);

  const heatStress =
    temperature <= stressThreshold
      ? 1
      : Math.exp(-(temperature - stressThreshold) * (isXerophyte ? 0.22 : 0.3));
  const temperatureFactor = Math.pow(2, (temperature - 20) / 10) * heatStress;
  const saturatedLight =
    (1 - Math.exp(-light / 30)) / (1 - Math.exp(-100 / 30));
  const lightFactor = 0.18 + 0.82 * saturatedLight;
  const windFactor = 1 + 0.065 * wind;
  // Approximate leaf intercellular air as near-saturated; VPD is proportional
  // to (100 − air RH), normalized to 50% RH. This retains the requested inverse
  // humidity response while avoiding a zero-rate endpoint in the slider range.
  const humidityFactor = (100 - humidity) / 50;
  const plantFactor = isXerophyte ? 0.23 : 1;

  const rate =
    MODEL_BASE_RATE *
    temperatureFactor *
    lightFactor *
    windFactor *
    humidityFactor *
    plantFactor;

  return {
    rate,
    temperatureFactor,
    lightFactor,
    windFactor,
    humidityFactor,
    plantFactor,
    stressThreshold,
    heatStress,
  };
}

export function formatRate(value: number, digits = 2): string {
  return Number.isFinite(value) ? value.toFixed(digits) : "0.00";
}

export function formatDistance(value: number, digits = 1): string {
  return Number.isFinite(value) ? value.toFixed(digits) : "0.0";
}
