export interface Metric {
  value: string;
  label: string;
}

/** Figures as supplied by Joseph. Scale figures and improvements keep their own labels. */
export const aboutMetrics: { project: string; items: Metric[] }[] = [
  { project: "Yelen", items: [{ value: "9,000+", label: "registered sellers" }, { value: "2,800+", label: "active sellers (a sale in the last 30 days)" }, { value: "38%", label: "increase in engagement" }] },
  { project: "Vibed EU", items: [{ value: "347+", label: "new users within four months" }, { value: "62%", label: "increase in referrals" }] },
  { project: "YouWantBeef", items: [{ value: "2,000+", label: "active users" }, { value: "59%", label: "engagement" }] },
  { project: "Emozioni in Movimento", items: [{ value: "1,600+", label: "users in Italy" }] },
  { project: "SUJIMOTO", items: [{ value: "32%", label: "annual revenue increase, landing-page optimisation" }] },
];

export const workMetrics: Record<string, Metric[]> = {
  "yelen-live": [
    { value: "9,000+", label: "registered sellers" },
    { value: "2,800+", label: "active sellers (a sale in the last 30 days)" },
    { value: "752", label: "new sellers within 30 days" },
    { value: "170", label: "new sellers within 7 days" },
    { value: "70%", label: "of registered sellers completed KYC" },
    { value: "38%", label: "increase in engagement" },
    { value: "500+", label: "users across Francophone countries" },
  ],
  motobills: [
    { value: "1,900+", label: "registered users in Nigeria" },
    { value: "1,792", label: "active users in the last 6 months" },
  ],
  "closer-fitness": [
    { value: "604+", label: "sign-ups in the last 4 months" },
    { value: "56%", label: "increase in user engagement, from a 30% initial result after launch" },
  ],
  "ywb-halal": [
    { value: "2,000+", label: "active users" },
    { value: "59%", label: "engagement" },
  ],
};
