export type FixedServicePrice = {
  key: string;
  label: string;
  priceKobo: number | null;
  priceLabel: string;
};

export const SERVICE_PRICES: FixedServicePrice[] = [
  {
    key: "initial_consultation",
    label: "Initial Consultation",
    priceKobo: 8000000,
    priceLabel: "₦80,000",
  },
  {
    key: "follow_up_consultation",
    label: "Follow Up Consultation",
    priceKobo: 4500000,
    priceLabel: "₦45,000",
  },
  {
    key: "home_sleep_study",
    label: "Home Sleep Study",
    priceKobo: 35000000,
    priceLabel: "₦350,000",
  },
  {
    key: "home_sleep_study_remote",
    label: "Home Sleep Study (Remote)",
    priceKobo: 42500000,
    priceLabel: "₦425,000",
  },
  {
    key: "in_lab_sleep_study",
    label: "In-Lab Sleep Study",
    priceKobo: 85000000,
    priceLabel: "₦850,000",
  },
  {
    key: "cpap",
    label: "CPAP",
    priceKobo: null,
    priceLabel: "Variable",
  },
];

export function findServicePrice(
  value?: string | null,
): FixedServicePrice | undefined {
  if (!value) return undefined;
  const legacyInitialConsultation =
    value.trim().toLowerCase() === "consultation";
  if (legacyInitialConsultation) {
    return SERVICE_PRICES[0];
  }
  const normalized = value.trim().toLowerCase().replace(/[_-]+/g, " ");
  return SERVICE_PRICES.find((service) => {
    const label = service.label.toLowerCase();
    const key = service.key.replace(/_/g, " ");
    return (
      normalized === label ||
      normalized === key ||
      normalized === service.key
    );
  });
}
