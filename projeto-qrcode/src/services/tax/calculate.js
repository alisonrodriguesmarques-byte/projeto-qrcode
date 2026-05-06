export default function calculateTax(value, taxPercent) {
  if (typeof value !== "number" || typeof taxPercent !== "number") {
    throw new Error("Os valores precisam ser números");
  }

  const tax = (value * taxPercent) / 100;
  const total = value + tax;

  return {
    value,
    taxPercent,
    tax,
    total,
  };
}