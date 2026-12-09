export function formatNairaInput(value: string) {
  const sanitized = value.replace(/[^\d.]/g, "");
  if (!sanitized) return "";

  const [wholePart, ...fractionParts] = sanitized.split(".");
  const whole = wholePart.replace(/^0+(?=\d)/, "");
  const formattedWhole = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  if (fractionParts.length === 0) return formattedWhole;

  return `${formattedWhole}.${fractionParts.join("").slice(0, 2)}`;
}

export function parseNairaInput(value: string) {
  const normalized = value.replace(/,/g, "");
  if (!normalized || normalized === ".") return 0;

  const amount = Number(normalized);
  return Number.isFinite(amount) ? amount : 0;
}
