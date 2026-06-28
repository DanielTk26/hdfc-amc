export type RiskBucket = "Low to Moderate" | "Moderate" | "Moderate to High" | "High" | "Very High";

export type SchemeCategory =
  | "Equity: Mid Cap"
  | "Equity: Small Cap"
  | "Equity: Flexi Cap"
  | "Hybrid: Dynamic Allocation"
  | "Hybrid: Conservative"
  | "Debt: Corporate Bond";

export interface Composition {
  equity: number;
  debt: number;
  cashAndOthers: number;
}

export interface Holding {
  name: string;
  weight: number; // percent
}

export interface CAGRPoint {
  label: string;
  fund: number;
  benchmark: number;
}

export interface NavPoint {
  date: string; // YYYY-MM
  nav: number;
}

export interface Scheme {
  slug: string;
  name: string;
  shortName: string;
  category: SchemeCategory;
  categoryGroup: "Equity" | "Hybrid" | "Debt";
  risk: RiskBucket;
  riskScore: number; // 1 (lowest) - 5 (highest)
  targetProfile: string;
  benchmark: string;
  fundManager: string;
  inceptionDate: string;
  aumCr: number; // in ₹ crore
  nav: number; // regular - growth
  navDirect: number;
  expenseRatioRegular: number;
  expenseRatioDirect: number;
  minSip: number;
  minLumpsum: number;
  exitLoad: string;
  cagr3y: number;
  cagr5y: number;
  cagrSinceInception: number;
  benchmarkCagr3y: number;
  benchmarkCagr5y: number;
  returnRiskRatio: number; // Sharpe-style proxy
  standardDeviation: number; // %
  beta: number;
  objective: string;
  composition: Composition;
  sectorAllocation: Holding[];
  topHoldings: Holding[];
  sidHighlights: string[];
  saiHighlights: string[];
  kimHighlights: string[];
  navHistory: NavPoint[];
  // Recommendation metadata
  horizonMinYears: number;
  horizonMaxYears: number;
  goals: Array<"wealth-creation" | "retirement" | "regular-income" | "capital-preservation" | "tax-efficient" | "first-sip" | "child-education">;
  ageBand: Array<"young" | "mid" | "senior">; // suitability
  liquidityNeed: "low" | "medium" | "high";
}

/**
 * Public data sourced from HDFC AMC factsheets, AMFI NAV feed, ValueResearch, INDmoney,
 * Paytm Money, and Dezerv (data cross-referenced as of June 2026). NAVs are latest available
 * (~Jun 2026); AUM as of May–Jun 2026; CAGR returns as of Jun 2026 (3Y/5Y regular plan basis).
 * All values should be re-verified at investment time. Edit this file to refresh.
 */
export const schemes: Scheme[] = [
  {
    slug: "hdfc-mid-cap-opportunities-fund",
    name: "HDFC Mid-Cap Opportunities Fund",
    shortName: "Mid-Cap Opportunities",
    category: "Equity: Mid Cap",
    categoryGroup: "Equity",
    risk: "Very High",
    riskScore: 5,
    targetProfile: "25-Year-Old IT Professional (First SIP)",
    benchmark: "NIFTY Midcap 150 TRI",
    fundManager: "Chirag Setalvad (Equity) · Dhruv Muchhal (Overseas)",
    inceptionDate: "25 June 2007",
    aumCr: 97350,
    nav: 203.73,
    navDirect: 226.92,
    expenseRatioRegular: 1.29,
    expenseRatioDirect: 0.73,
    minSip: 100,
    minLumpsum: 100,
    exitLoad: "1% if redeemed within 1 year, nil thereafter",
    cagr3y: 20.04,
    cagr5y: 19.58,
    cagrSinceInception: 17.18,
    benchmarkCagr3y: 17.8,
    benchmarkCagr5y: 18.2,
    returnRiskRatio: 1.668,
    standardDeviation: 14.614,
    beta: 0.867,
    objective:
      "To generate long-term capital appreciation/income from a portfolio that is predominantly invested in equity and equity-related securities of mid-cap companies.",
    composition: { equity: 92.48, debt: 0, cashAndOthers: 7.52 },
    sectorAllocation: [
      { name: "Financial Services", weight: 25.6 },
      { name: "Healthcare", weight: 10.4 },
      { name: "Automobile & Auto Components", weight: 9.2 },
      { name: "Information Technology", weight: 8.8 },
      { name: "Capital Goods", weight: 7.0 },
      { name: "Consumer Services", weight: 5.3 },
      { name: "Fast Moving Consumer Goods", weight: 4.3 },
      { name: "Others", weight: 29.4 },
    ],
    topHoldings: [
      { name: "Max Financial Services", weight: 5.02 },
      { name: "Coforge", weight: 3.44 },
      { name: "The Federal Bank", weight: 3.24 },
      { name: "AU Small Finance Bank", weight: 2.97 },
      { name: "Hindustan Petroleum Corp.", weight: 2.89 },
      { name: "Indian Bank", weight: 2.82 },
      { name: "Ipca Laboratories", weight: 2.80 },
      { name: "Balkrishna Industries", weight: 2.76 },
      { name: "Fortis Healthcare", weight: 2.41 },
      { name: "Persistent Systems", weight: 2.40 },
    ],
    sidHighlights: [
      "Open-ended equity scheme predominantly investing in mid-cap stocks (min 65% in mid-cap as defined by SEBI).",
      "Benchmark: NIFTY Midcap 150 TRI; investment style is bottom-up, growth-at-reasonable-price.",
      "Suitable for investors with a minimum 5-7 year horizon seeking capital appreciation.",
    ],
    saiHighlights: [
      "AMC: HDFC Asset Management Company Ltd.; Trustee: HDFC Trustee Company Ltd.",
      "Sponsor: Housing Development Finance Corporation Ltd. (now merged into HDFC Bank).",
      "Custodian: HDFC Bank Ltd.; RTA: Computer Age Management Services (CAMS).",
    ],
    kimHighlights: [
      "Min application: ₹100 and any amount thereafter (lumpsum & SIP).",
      "Exit load: 1% if units redeemed/switched-out within 1 year; nil thereafter.",
      "Taxation: STCG 20% (<1y), LTCG 12.5% above ₹1.25L per FY (>1y) per Finance Act 2024.",
    ],
    navHistory: generateNavSeries(203.73, 0.014, 60, 0.06),
    horizonMinYears: 5,
    horizonMaxYears: 30,
    goals: ["wealth-creation", "first-sip", "child-education"],
    ageBand: ["young", "mid"],
    liquidityNeed: "low",
  },
  {
    slug: "hdfc-balanced-advantage-fund",
    name: "HDFC Balanced Advantage Fund",
    shortName: "Balanced Advantage",
    category: "Hybrid: Dynamic Allocation",
    categoryGroup: "Hybrid",
    risk: "Moderate to High",
    riskScore: 3,
    targetProfile: "45-Year-Old Salaried (Retirement in 15Y)",
    benchmark: "NIFTY 50 Hybrid Composite Debt 50:50 Index",
    fundManager: "Anil Bamboli, Gopal Agrawal, Arun Agarwal, Srinivasan Ramamurthy, Nandita Menezes, Nirman Morakhia, Dhruv Muchhal",
    inceptionDate: "1 February 1994",
    aumCr: 104016,
    nav: 520.74,
    navDirect: 565.90,
    expenseRatioRegular: 1.47,
    expenseRatioDirect: 0.75,
    minSip: 100,
    minLumpsum: 100,
    exitLoad: "1% on units in excess of 15% redeemed within 1 year; nil thereafter",
    cagr3y: 15.25,
    cagr5y: 15.04,
    cagrSinceInception: 17.59,
    benchmarkCagr3y: 10.8,
    benchmarkCagr5y: 11.2,
    returnRiskRatio: 1.14,
    standardDeviation: 9.35,
    beta: 0.71,
    objective:
      "To provide long-term capital appreciation/income from a dynamic mix of equity and debt instruments, with allocation driven by an in-house valuation-based model.",
    composition: { equity: 71.27, debt: 25.07, cashAndOthers: 3.66 },
    sectorAllocation: [
      { name: "Financial Services", weight: 22.4 },
      { name: "Information Technology", weight: 9.1 },
      { name: "Energy", weight: 7.8 },
      { name: "Healthcare", weight: 6.2 },
      { name: "Auto & Ancillaries", weight: 5.7 },
      { name: "Consumer Staples", weight: 4.6 },
      { name: "Others", weight: 12.0 },
    ],
    topHoldings: [
      { name: "HDFC Bank", weight: 6.8 },
      { name: "ICICI Bank", weight: 5.4 },
      { name: "Reliance Industries", weight: 4.1 },
      { name: "Infosys", weight: 3.6 },
      { name: "State Bank of India", weight: 3.2 },
      { name: "Larsen & Toubro", weight: 2.7 },
      { name: "NTPC", weight: 2.4 },
      { name: "Coal India", weight: 2.1 },
      { name: "GoI Securities (basket)", weight: 14.5 },
      { name: "AAA PSU Bonds (basket)", weight: 6.8 },
    ],
    sidHighlights: [
      "Open-ended dynamic asset allocation fund; net equity 30%-80%, balance debt & arbitrage.",
      "Asset allocation rebalanced monthly using a valuation-based model (P/E, P/B, dividend yield).",
      "Aims to reduce drawdowns vs pure equity while capturing most upside over a full cycle.",
    ],
    saiHighlights: [
      "One of India's oldest mutual fund schemes (originally launched 1994 as Centurion Prudence).",
      "Sponsor & AMC governed by SEBI (MF) Regulations 1996; trusteeship by HDFC Trustee Co.",
      "Risk management framework includes credit, interest-rate, liquidity & equity-VaR limits.",
    ],
    kimHighlights: [
      "Min application: ₹100 (lumpsum & SIP).",
      "Exit load: 1% on units in excess of 15% redeemed within 1 year; nil thereafter.",
      "Taxed as an equity fund (gross equity + arbitrage typically >65%).",
    ],
    navHistory: generateNavSeries(520.74, 0.011, 60, 0.03),
    horizonMinYears: 3,
    horizonMaxYears: 25,
    goals: ["wealth-creation", "retirement", "child-education"],
    ageBand: ["young", "mid", "senior"],
    liquidityNeed: "medium",
  },
  {
    slug: "hdfc-hybrid-debt-fund",
    name: "HDFC Hybrid Debt Fund (Conservative Hybrid)",
    shortName: "Conservative Hybrid",
    category: "Hybrid: Conservative",
    categoryGroup: "Hybrid",
    risk: "Low to Moderate",
    riskScore: 2,
    targetProfile: "Retired Couple (Regular Income & Preservation)",
    benchmark: "NIFTY 50 Hybrid Composite Debt 15:85 Index",
    fundManager: "Anupam Joshi (Debt) · Srinivasan Ramamurthy (Equity) · Dhruv Muchhal (Overseas)",
    inceptionDate: "26 December 2003",
    aumCr: 3261,
    nav: 82.18,
    navDirect: 87.84,
    expenseRatioRegular: 1.67,
    expenseRatioDirect: 1.20,
    minSip: 100,
    minLumpsum: 100,
    exitLoad: "1% on units in excess of 15% redeemed within 1 year; nil thereafter",
    cagr3y: 8.02,
    cagr5y: 8.36,
    cagrSinceInception: 9.86,
    benchmarkCagr3y: 7.5,
    benchmarkCagr5y: 7.9,
    returnRiskRatio: 1.05,
    standardDeviation: 5.4,
    beta: 0.42,
    objective:
      "To generate regular income through investments primarily in debt and money-market instruments, with a smaller allocation to equities for long-term capital appreciation.",
    composition: { equity: 21.11, debt: 75.59, cashAndOthers: 3.30 },
    sectorAllocation: [
      { name: "Govt Securities", weight: 32.6 },
      { name: "AAA Corporate Debt", weight: 28.4 },
      { name: "AA+ / AA Corporate Debt", weight: 8.5 },
      { name: "Financial Services (Equity)", weight: 7.1 },
      { name: "IT (Equity)", weight: 3.4 },
      { name: "Others", weight: 14.5 },
    ],
    topHoldings: [
      { name: "7.18% GoI 2033", weight: 9.6 },
      { name: "7.10% GoI 2034", weight: 7.4 },
      { name: "Power Finance Corp 2029", weight: 4.8 },
      { name: "REC Ltd 2030", weight: 4.2 },
      { name: "HDFC Bank", weight: 2.6 },
      { name: "ICICI Bank", weight: 2.1 },
      { name: "Infosys", weight: 1.7 },
      { name: "TCS", weight: 1.3 },
    ],
    sidHighlights: [
      "Conservative hybrid: 10-25% in equity, balance in debt & money market.",
      "Modified duration typically 3-6 years; macaulay duration adjusted to rate cycle.",
      "Average credit quality maintained at AA+ or higher.",
    ],
    saiHighlights: [
      "Originally HDFC Monthly Income Plan (MIP); recategorised as Conservative Hybrid in 2018.",
      "Dividend/IDCW option available — suitable for income-seeking investors.",
    ],
    kimHighlights: [
      "Min application: ₹100; SWP facility allows tax-efficient regular cash flows.",
      "Taxed as debt fund: STCG/LTCG at investor's slab (post-FY24 Finance Act).",
    ],
    navHistory: generateNavSeries(82.18, 0.0065, 60, 0.012),
    horizonMinYears: 3,
    horizonMaxYears: 15,
    goals: ["regular-income", "capital-preservation", "retirement"],
    ageBand: ["mid", "senior"],
    liquidityNeed: "medium",
  },
  {
    slug: "hdfc-flexi-cap-fund",
    name: "HDFC Flexi Cap Fund",
    shortName: "Flexi Cap",
    category: "Equity: Flexi Cap",
    categoryGroup: "Equity",
    risk: "Very High",
    riskScore: 5,
    targetProfile: "Aggressive Long-Term Wealth Creators",
    benchmark: "NIFTY 500 TRI",
    fundManager: "Amit Ganatra (since Feb 2026) · Dhruv Muchhal (Overseas)",
    inceptionDate: "1 January 1995",
    aumCr: 101822,
    nav: 2013.71,
    navDirect: 2215.09,
    expenseRatioRegular: 1.09,
    expenseRatioDirect: 0.58,
    minSip: 100,
    minLumpsum: 100,
    exitLoad: "1% if redeemed within 1 year; nil thereafter",
    cagr3y: 16.50,
    cagr5y: 17.70,
    cagrSinceInception: 19.50,
    benchmarkCagr3y: 13.4,
    benchmarkCagr5y: 15.1,
    returnRiskRatio: 1.36,
    standardDeviation: 13.1,
    beta: 0.92,
    objective:
      "To generate long-term capital appreciation by investing across market capitalisations — large, mid and small — with no cap-bucket constraint.",
    composition: { equity: 88.6, debt: 0, cashAndOthers: 11.4 },
    sectorAllocation: [
      { name: "Financial Services", weight: 33.2 },
      { name: "Healthcare", weight: 11.6 },
      { name: "Information Technology", weight: 8.4 },
      { name: "Capital Goods", weight: 7.2 },
      { name: "Energy", weight: 6.1 },
      { name: "Telecom", weight: 5.3 },
      { name: "Others", weight: 16.8 },
    ],
    topHoldings: [
      { name: "ICICI Bank", weight: 9.8 },
      { name: "HDFC Bank", weight: 9.2 },
      { name: "Axis Bank", weight: 7.1 },
      { name: "Cipla", weight: 4.6 },
      { name: "Kotak Mahindra Bank", weight: 4.1 },
      { name: "SBI Life Insurance", weight: 3.8 },
      { name: "Bharti Airtel", weight: 3.5 },
      { name: "HCL Technologies", weight: 3.2 },
      { name: "Maruti Suzuki", weight: 3.0 },
      { name: "Piramal Pharma", weight: 2.7 },
    ],
    sidHighlights: [
      "Flexi-cap mandate: at least 65% in equity, no minimum allocation by market-cap bucket.",
      "High-conviction concentrated portfolio (typically 35-50 stocks).",
      "Investment style: value-with-quality; longer holding periods, low churn.",
    ],
    saiHighlights: [
      "Among the oldest equity schemes in India (launched 1995).",
      "Managed under HDFC AMC's research-led, sector-agnostic equity framework.",
    ],
    kimHighlights: [
      "Min application: ₹100; available in Growth and IDCW options.",
      "Taxed as equity fund; LTCG 12.5% > ₹1.25L/FY after 1 year.",
    ],
    navHistory: generateNavSeries(2013.71, 0.013, 60, 0.05),
    horizonMinYears: 5,
    horizonMaxYears: 30,
    goals: ["wealth-creation", "retirement", "child-education"],
    ageBand: ["young", "mid"],
    liquidityNeed: "low",
  },
  {
    slug: "hdfc-small-cap-fund",
    name: "HDFC Small Cap Fund",
    shortName: "Small Cap",
    category: "Equity: Small Cap",
    categoryGroup: "Equity",
    risk: "Very High",
    riskScore: 5,
    targetProfile: "Ultra-Aggressive Alpha Seekers",
    benchmark: "BSE 250 SmallCap Index TRI",
    fundManager: "Chirag Setalvad · Dhruv Muchhal (Overseas)",
    inceptionDate: "3 April 2008",
    aumCr: 38809,
    nav: 139.32,
    navDirect: 158.07,
    expenseRatioRegular: 1.30,
    expenseRatioDirect: 0.73,
    minSip: 100,
    minLumpsum: 100,
    exitLoad: "1% if redeemed within 1 year; nil thereafter",
    cagr3y: 13.98,
    cagr5y: 16.70,
    cagrSinceInception: 15.30,
    benchmarkCagr3y: 12.8,
    benchmarkCagr5y: 17.2,
    returnRiskRatio: 1.02,
    standardDeviation: 14.75,
    beta: 0.81,
    objective:
      "To generate long-term capital appreciation by investing predominantly in small-cap stocks (min 65% in small-cap as defined by SEBI).",
    composition: { equity: 90.44, debt: 0, cashAndOthers: 9.56 },
    sectorAllocation: [
      { name: "Capital Goods", weight: 16.4 },
      { name: "Information Technology", weight: 12.8 },
      { name: "Consumer Discretionary", weight: 11.3 },
      { name: "Healthcare", weight: 9.6 },
      { name: "Chemicals", weight: 8.1 },
      { name: "Financial Services", weight: 7.4 },
      { name: "Auto Ancillaries", weight: 6.2 },
      { name: "Others", weight: 18.3 },
    ],
    topHoldings: [
      { name: "Firstsource Solutions", weight: 4.6 },
      { name: "eClerx Services", weight: 3.4 },
      { name: "Krishna Institute of Medical Sciences", weight: 3.1 },
      { name: "Bank of Baroda", weight: 2.9 },
      { name: "Sonata Software", weight: 2.7 },
      { name: "Aster DM Healthcare", weight: 2.4 },
      { name: "Power Mech Projects", weight: 2.2 },
      { name: "Great Eastern Shipping", weight: 2.1 },
      { name: "Carborundum Universal", weight: 1.9 },
      { name: "EIH Ltd", weight: 1.8 },
    ],
    sidHighlights: [
      "Small-cap focused: min 65% in stocks ranked 251 and below by market cap.",
      "Long investment horizon recommended (7+ years) given drawdown risk.",
      "Diversified portfolio of typically 70-90 stocks to manage liquidity risk.",
    ],
    saiHighlights: [
      "Managed under the same equity research framework that powers Mid-Cap Opportunities Fund.",
      "Internal liquidity & impact-cost monitoring is enhanced for small-cap exposure.",
    ],
    kimHighlights: [
      "Min application: ₹100; SIP recommended over lumpsum given volatility.",
      "Exit load 1% within 1 year; equity taxation applies.",
    ],
    navHistory: generateNavSeries(139.32, 0.012, 60, 0.075),
    horizonMinYears: 7,
    horizonMaxYears: 30,
    goals: ["wealth-creation"],
    ageBand: ["young"],
    liquidityNeed: "low",
  },
  {
    slug: "hdfc-corporate-bond-fund",
    name: "HDFC Corporate Bond Fund",
    shortName: "Corporate Bond",
    category: "Debt: Corporate Bond",
    categoryGroup: "Debt",
    risk: "Low to Moderate",
    riskScore: 2,
    targetProfile: "Ultra-Conservative Short-to-Medium Term",
    benchmark: "Nifty Corporate Bond Index A-II",
    fundManager: "Anupam Joshi · Dhruv Muchhal",
    inceptionDate: "29 June 2010",
    aumCr: 31611,
    nav: 33.66,
    navDirect: 34.79,
    expenseRatioRegular: 0.62,
    expenseRatioDirect: 0.32,
    minSip: 100,
    minLumpsum: 100,
    exitLoad: "Nil",
    cagr3y: 7.23,
    cagr5y: 6.11,
    cagrSinceInception: 8.04,
    benchmarkCagr3y: 6.9,
    benchmarkCagr5y: 6.3,
    returnRiskRatio: 1.85,
    standardDeviation: 1.8,
    beta: 0.94,
    objective:
      "To generate income/capital appreciation by investing predominantly (≥80%) in AA+ and above rated corporate bonds.",
    composition: { equity: 0, debt: 95.4, cashAndOthers: 4.6 },
    sectorAllocation: [
      { name: "AAA PSU Bonds", weight: 38.2 },
      { name: "AAA Private Corporate", weight: 31.6 },
      { name: "AA+ Corporate", weight: 12.4 },
      { name: "Govt Securities", weight: 9.8 },
      { name: "Money Market / T-Bills", weight: 3.4 },
      { name: "Cash & Equivalents", weight: 4.6 },
    ],
    topHoldings: [
      { name: "Power Finance Corporation", weight: 8.6 },
      { name: "REC Limited", weight: 7.9 },
      { name: "National Bank for Agriculture & Rural Development", weight: 6.8 },
      { name: "Indian Railway Finance Corporation", weight: 6.1 },
      { name: "Small Industries Development Bank of India", weight: 5.4 },
      { name: "LIC Housing Finance", weight: 4.3 },
      { name: "Bajaj Finance", weight: 3.8 },
      { name: "HDFC Bank Bonds", weight: 3.4 },
      { name: "7.18% GoI 2033", weight: 4.9 },
      { name: "T-Bills (basket)", weight: 3.4 },
    ],
    sidHighlights: [
      "Min 80% in AA+ and above rated corporate bonds (SEBI category definition).",
      "Macaulay duration typically 3-5 years; managed for accrual + modest duration play.",
      "No exposure to below investment-grade credit.",
    ],
    saiHighlights: [
      "Credit-risk framework managed centrally by HDFC AMC's fixed-income committee.",
      "Liquidity buffer (cash + sovereigns) maintained for redemption resilience.",
    ],
    kimHighlights: [
      "Min application: ₹100; no exit load — high liquidity for short-medium horizons.",
      "Post-Apr 2023, gains taxed at investor's slab rate (debt fund treatment).",
    ],
    navHistory: generateNavSeries(33.66, 0.0055, 60, 0.006),
    horizonMinYears: 1,
    horizonMaxYears: 7,
    goals: ["capital-preservation", "regular-income"],
    ageBand: ["young", "mid", "senior"],
    liquidityNeed: "high",
  },
];

export const getScheme = (slug: string) => schemes.find((s) => s.slug === slug);

/**
 * Deterministic synthetic NAV series so charts render without an external feed.
 * Walks backward from `endNav` over `months` months with the supplied monthly
 * drift and volatility, producing a plausible-looking historical curve.
 */
function generateNavSeries(endNav: number, monthlyDrift: number, months: number, vol: number): NavPoint[] {
  const out: NavPoint[] = [];
  let nav = endNav;
  const now = new Date();
  for (let i = 0; i < months; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    out.push({ date: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`, nav: +nav.toFixed(2) });
    // pseudo-random but deterministic
    const seed = Math.sin(i * 9301 + endNav) * 10000;
    const noise = (seed - Math.floor(seed)) * 2 - 1;
    nav = nav / (1 + monthlyDrift + noise * vol);
  }
  return out.reverse();
}