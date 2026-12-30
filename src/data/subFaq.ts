import type { SubCalculatorConfig } from './subCalculators';

export interface SubFaqItem {
  q: string;
  a: string;
  plain: string;
}

export function buildSubFaqs(c: SubCalculatorConfig): SubFaqItem[] {
  const cur = c.currency || '$';
  const rate = c.defaults.fvfRatePct.toFixed(2);
  const decimals = cur === '₹' || cur === '₱' ? 0 : 2;
  const fmt = (v: number) =>
    `${cur}${v.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })}`;
  const fixed = fmt(c.defaults.fixedFee);
  const sample = c.defaults.soldPrice;
  const sampleFee =
    c.slug === 'reserve-fee'
      ? Math.min(250, Math.max(5, sample * 0.075))
      : sample * (c.defaults.fvfRatePct / 100) + c.defaults.fixedFee;
  const samplePayout = Math.max(0, sample - sampleFee);

  return [
    {
      q: `How does ${c.title} calculate fees in 2027?`,
      a: `${c.title} calculates 2027 fees using a <strong>${rate}% percentage rate plus a ${fixed} fixed fee</strong> inside the browser. For a ${fmt(sample)} amount, estimated base fees equal ${fmt(sampleFee)} and the remaining payout equals ${fmt(samplePayout)}.`,
      plain: `${c.title} calculates 2027 fees using a ${rate}% percentage rate plus a ${fixed} fixed fee inside the browser. For a ${fmt(sample)} amount, estimated base fees equal ${fmt(sampleFee)} and the remaining payout equals ${fmt(samplePayout)}.`,
    },
    {
      q: `What currency does ${c.title} use?`,
      a: `${c.title} uses <strong>${cur}</strong> as the default currency for inputs, charts, and payout breakdowns. Enter values matching your marketplace billing statement, if your listing uses a different currency.`,
      plain: `${c.title} uses ${cur} as the default currency for inputs, charts, and payout breakdowns. Enter values matching your marketplace billing statement, if your listing uses a different currency.`,
    },
    {
      q: `Does ${c.title} include sales tax and shipping in the fee calculation?`,
      a: `<strong>Yes, ${c.title} includes buyer-paid shipping and sales tax</strong> in the fee calculation base because eBay charges Final Value Fees (FVF) on the total transaction amount. Set sales tax to 0%, if your order is tax-exempt.`,
      plain: `Yes, ${c.title} includes buyer-paid shipping and sales tax in the fee calculation base because eBay charges Final Value Fees (FVF) on the total transaction amount. Set sales tax to 0%, if your order is tax-exempt.`,
    },
    {
      q: `Does ${c.title} save my numbers in the URL?`,
      a: `<strong>No, ${c.title} keeps clean URLs with zero query parameters</strong> and processes every calculation locally in your browser. Only your light or dark theme preference persists across visits.`,
      plain: `No, ${c.title} keeps clean URLs with zero query parameters and processes every calculation locally in your browser. Only your light or dark theme preference persists across visits.`,
    },
    {
      q: `How can sellers reduce total fees shown in ${c.title}?`,
      a: `Sellers can reduce total fees using <strong>4 practical actions</strong>: apply store subscription rate tiers, maintain Top Rated Plus status (-10% FVF), lower promoted listing ad rates, and check break-even prices before accepting buyer offers.`,
      plain: `Sellers can reduce total fees using 4 practical actions: apply store subscription rate tiers, maintain Top Rated Plus status (-10% FVF), lower promoted listing ad rates, and check break-even prices before accepting buyer offers.`,
    },
  ];
}
