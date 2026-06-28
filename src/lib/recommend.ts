import { schemes, type Scheme } from "@/data/schemes";

export type RiskTolerance = "low" | "moderate" | "high" | "very-high";
export type Goal =
  | "wealth-creation"
  | "retirement"
  | "regular-income"
  | "capital-preservation"
  | "first-sip"
  | "child-education";
export type Liquidity = "low" | "medium" | "high";

export interface ProfileInput {
  age: number;
  horizonYears: number;
  risk: RiskTolerance;
  goal: Goal;
  monthlyInvestable: number;
  liquidity: Liquidity;
  experience: "first-time" | "some" | "seasoned";
}

export interface ScoredScheme {
  scheme: Scheme;
  score: number;
  reasons: string[];
}

type SlugKey =
  | "hdfc-small-cap-fund"
  | "hdfc-mid-cap-opportunities-fund"
  | "hdfc-flexi-cap-fund"
  | "hdfc-balanced-advantage-fund"
  | "hdfc-hybrid-debt-fund"
  | "hdfc-corporate-bond-fund";

// --- Per-scheme scoring tables ---------------------------------------------
// Priority: Goal (40) > Risk (~30) > Horizon (15) > Age (10) > Liquidity (6) > Experience (4)

const GOAL_SCORE: Record<SlugKey, Record<Goal, number>> = {
  "hdfc-small-cap-fund": {
    "wealth-creation": 40,
    retirement: -100,
    "regular-income": -100,
    "capital-preservation": -100,
    "first-sip": -60,
    "child-education": -40,
  },
  "hdfc-mid-cap-opportunities-fund": {
    "wealth-creation": 40,
    "first-sip": 35,
    "child-education": 25,
    retirement: -50,
    "regular-income": -100,
    "capital-preservation": -100,
  },
  "hdfc-flexi-cap-fund": {
    "wealth-creation": 38,
    "first-sip": 40,
    "child-education": 40,
    retirement: 10,
    "regular-income": -50,
    "capital-preservation": -40,
  },
  "hdfc-balanced-advantage-fund": {
    retirement: 40,
    "child-education": 35,
    "wealth-creation": 20,
    "first-sip": 15,
    "regular-income": 10,
    "capital-preservation": 10,
  },
  "hdfc-hybrid-debt-fund": {
    "regular-income": 38,
    "capital-preservation": 38,
    retirement: 35,
    "wealth-creation": -30,
    "first-sip": -20,
    "child-education": 5,
  },
  "hdfc-corporate-bond-fund": {
    "capital-preservation": 40,
    "regular-income": 40,
    retirement: 20,
    "wealth-creation": -100,
    "first-sip": -50,
    "child-education": -50,
  },
};

const RISK_SCORE: Record<SlugKey, Record<RiskTolerance, number>> = {
  "hdfc-small-cap-fund":              { low: -80, moderate: -40, high: -10, "very-high":  30 },
  "hdfc-mid-cap-opportunities-fund":  { low: -50, moderate: -25, high:  25, "very-high":  20 },
  "hdfc-flexi-cap-fund":              { low: -20, moderate:  10, high:  15, "very-high":   5 },
  "hdfc-balanced-advantage-fund":     { low: -10, moderate:  15, high:   5, "very-high": -15 },
  "hdfc-hybrid-debt-fund":            { low:  25, moderate:  15, high: -25, "very-high": -50 },
  "hdfc-corporate-bond-fund":         { low:  25, moderate: -10, high: -40, "very-high": -60 },
};

function horizonScore(slug: SlugKey, h: number): number {
  switch (slug) {
    case "hdfc-small-cap-fund":
      return h >= 15 ? 15 : h >= 10 ? -20 : -50;
    case "hdfc-mid-cap-opportunities-fund":
      return h >= 10 ? 15 : h >= 7 ? 5 : -20;
    case "hdfc-flexi-cap-fund":
      return h >= 7 ? 15 : h >= 5 ? 5 : -15;
    case "hdfc-balanced-advantage-fund":
      return h >= 8 && h <= 20 ? 15 : h >= 5 ? 8 : -10;
    case "hdfc-hybrid-debt-fund":
      return h >= 4 && h <= 12 ? 15 : h <= 15 ? 8 : 2;
    case "hdfc-corporate-bond-fund":
      return h <= 8 ? 15 : h <= 12 ? 8 : -10;
  }
}

function ageScore(slug: SlugKey, age: number): number {
  switch (slug) {
    case "hdfc-small-cap-fund":
      return age < 40 ? 10 : age <= 50 ? 2 : -10;
    case "hdfc-mid-cap-opportunities-fund":
      return age < 40 ? 10 : age <= 50 ? 3 : -8;
    case "hdfc-flexi-cap-fund":
      return age < 45 ? 10 : age <= 55 ? 6 : 2;
    case "hdfc-balanced-advantage-fund":
      return age >= 40 ? 10 : age >= 35 ? 7 : 3;
    case "hdfc-hybrid-debt-fund":
      return age >= 45 ? 10 : age >= 35 ? 5 : 2;
    case "hdfc-corporate-bond-fund":
      return age >= 55 ? 10 : age >= 40 ? 5 : -5;
  }
}

function liquidityScore(slug: SlugKey, liq: Liquidity): number {
  const equityLike = liq === "low" ? 6 : liq === "medium" ? 3 : -5;
  const hybridLike = liq === "high" ? 5 : liq === "medium" ? 5 : 4;
  const debtLike   = liq === "high" ? 6 : liq === "medium" ? 5 : 4;
  switch (slug) {
    case "hdfc-small-cap-fund":
    case "hdfc-mid-cap-opportunities-fund":
    case "hdfc-flexi-cap-fund":
      return equityLike;
    case "hdfc-balanced-advantage-fund":
    case "hdfc-hybrid-debt-fund":
      return hybridLike;
    case "hdfc-corporate-bond-fund":
      return debtLike;
  }
}

function experienceScore(slug: SlugKey, exp: ProfileInput["experience"]): number {
  switch (slug) {
    case "hdfc-small-cap-fund":
      return exp === "seasoned" ? 4 : exp === "some" ? -5 : -25;
    case "hdfc-mid-cap-opportunities-fund":
      return exp === "seasoned" ? 4 : exp === "some" ? 3 : 2;
    case "hdfc-flexi-cap-fund":
      return exp === "seasoned" ? 3 : 4;
    default:
      return 3;
  }
}

function reasonFor(slug: SlugKey, p: ProfileInput): string {
  const goal = labelGoal(p.goal);
  switch (slug) {
    case "hdfc-small-cap-fund":
      return `Long horizon (${p.horizonYears}y), very-high risk appetite and a ${p.experience} investor — ideal for aggressive ${goal}.`;
    case "hdfc-mid-cap-opportunities-fund":
      return `Strong long-term growth with a better risk balance than small-cap — suits high-risk ${goal} over ${p.horizonYears}y.`;
    case "hdfc-flexi-cap-fund":
      return `Single diversified equity fund across market caps — fits ${goal} at ${p.risk} risk and ${p.horizonYears}y horizon.`;
    case "hdfc-balanced-advantage-fund":
      return `Dynamic equity-debt mix offers growth with downside protection — apt for ${goal} at age ${p.age}, ${p.horizonYears}y.`;
    case "hdfc-hybrid-debt-fund":
      return `Capital protection with limited equity for slightly better returns — fits ${goal} at ${p.risk} risk.`;
    case "hdfc-corporate-bond-fund":
      return `High-grade corporate debt prioritising stability and predictable income — fits ${goal} for a low-risk investor.`;
  }
}

export function recommend(profile: ProfileInput): ScoredScheme[] {
  const scored = schemes.map((scheme) => {
    const slug = scheme.slug as SlugKey;
    const g = GOAL_SCORE[slug][profile.goal];
    const r = RISK_SCORE[slug][profile.risk];
    const h = horizonScore(slug, profile.horizonYears);
    const a = ageScore(slug, profile.age);
    const l = liquidityScore(slug, profile.liquidity);
    const e = experienceScore(slug, profile.experience);

    let score = g + r + h + a + l + e;
    if (profile.monthlyInvestable < scheme.minSip) score -= 30;

    return { scheme, score, reasons: [reasonFor(slug, profile)] };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored;
}

function labelGoal(g: Goal): string {
  const m: Record<Goal, string> = {
    "wealth-creation": "long-term wealth creation",
    retirement: "retirement",
    "regular-income": "regular income",
    "capital-preservation": "capital preservation",
    "first-sip": "first SIP",
    "child-education": "child education",
  };
  return m[g];
}
