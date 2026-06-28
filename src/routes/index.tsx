import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { AdvisorForm } from "@/components/AdvisorForm";
import { SchemeCard } from "@/components/SchemeCard";
import { schemes } from "@/data/schemes";
import { recommend, type ProfileInput, type ScoredScheme } from "@/lib/recommend";
import { Sparkles, ShieldCheck, LineChart, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HDFC Schemes Advisor — Find your best-fit fund" },
      { name: "description", content: "Profile-driven recommendations across 6 shortlisted HDFC mutual fund schemes." },
      { property: "og:title", content: "HDFC Schemes Advisor" },
      { property: "og:description", content: "Find the HDFC scheme best suited to your profile and goals." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [results, setResults] = useState<ScoredScheme[] | null>(null);

  const handleSubmit = (p: ProfileInput) => {
    const r = recommend(p);
    setResults(r);
    setTimeout(() => {
      document.getElementById("results")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* HERO */}
      <section className="relative overflow-hidden bg-hero">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[600px] bg-spotlight" />
        <div className="relative mx-auto max-w-6xl px-6 pt-24 pb-12 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-soft px-3 py-1 text-[12px] font-medium text-blue">
            <Sparkles className="h-3 w-3" /> HDFC Mela · Class Project
          </span>
          <h1 className="mx-auto mt-6 max-w-4xl font-display text-[56px] font-semibold leading-[1.05] tracking-[-0.03em] text-ink md:text-[80px]">
            HDFC AMC<br />
            <span className="text-gradient-blue">Find the one Curated to you.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-ink-soft md:text-[19px]">
            Six shortlisted HDFC AMC schemes — each engineered for a different investor archetype. Share a few
            details and we'll rank all six by fit, with factsheet-grade detail on every fund.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-[12px] text-ink-mute">
            <Pill icon={<LineChart className="h-3.5 w-3.5" />}>NAV & CAGR charts</Pill>
            <Pill icon={<ShieldCheck className="h-3.5 w-3.5" />}>From SID · SAI · KIM</Pill>
            <Pill icon={<Sparkles className="h-3.5 w-3.5" />}>Profile-fit scoring</Pill>
          </div>
        </div>

        {/* FORM */}
        <div className="relative mx-auto max-w-3xl px-6 pb-24">
          <AdvisorForm onSubmit={handleSubmit} />
        </div>
      </section>

      {/* RESULTS */}
      {results && (
        <section id="results" className="border-t border-hairline bg-surface/60">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="mb-10 text-center">
              <span className="text-[12px] font-medium uppercase tracking-wider text-blue">Recommended for you</span>
              <h2 className="mt-2 font-display text-[40px] font-semibold tracking-tight text-ink md:text-[52px]">
                Your best-fit scheme.
              </h2>
            </div>
            <TopRecommendation top={results[0]} />
            <h3 className="mt-16 mb-5 font-display text-[22px] font-semibold tracking-tight text-ink">
              Full ranking across all six
            </h3>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {results.map((r, i) => (
                <SchemeCard key={r.scheme.slug} scheme={r.scheme} rank={i + 1} score={r.score} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ALL SCHEMES */}
      <section className="border-t border-hairline">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="mb-12 flex items-end justify-between gap-4">
            <div>
              <span className="text-[12px] font-medium uppercase tracking-wider text-blue">The Universe</span>
              <h2 className="mt-2 font-display text-[40px] font-semibold tracking-tight text-ink md:text-[52px]">
                Six schemes. Every archetype.
              </h2>
              <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-ink-soft">
                From ultra-conservative debt to ultra-aggressive small-cap — together, they cover virtually
                every investor walking into the mela.
              </p>
            </div>
            <Link to="/schemes" className="hidden text-[13px] font-medium text-blue hover:opacity-70 md:inline">
              List view →
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {schemes.map((s) => (
              <SchemeCard key={s.slug} scheme={s} />
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-hairline py-10 text-center text-[12px] text-ink-mute">
        Data sourced from HDFC AMC factsheets, SID, SAI &amp; KIM (most recent public snapshot). 
      </footer>
    </div>
  );
}

function Pill({ children, icon }: { children: React.ReactNode; icon: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-card px-3 py-1.5">
      {icon}
      {children}
    </span>
  );
}

function TopRecommendation({ top }: { top: ScoredScheme }) {
  return (
    <div className="grid gap-8 rounded-3xl border border-hairline bg-card p-10 shadow-pop md:grid-cols-[1.4fr_1fr]">
      <div className="flex flex-col gap-5">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-blue-soft px-3 py-1 text-[11px] font-medium text-blue">
          Top match · {Math.round(top.score)} pts
        </span>
        <h3 className="font-display text-[36px] font-semibold leading-[1.05] tracking-tight text-ink md:text-[44px]">
          {top.scheme.name}
        </h3>
        <p className="text-[16px] leading-relaxed text-ink-soft">{top.scheme.objective}</p>
        <ul className="grid gap-2 pt-2 text-[14px] text-ink-soft">
          {top.reasons.slice(0, 4).map((r, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1.5 inline-block h-1.5 w-1.5 rounded-full bg-blue" />
              <span>{r}</span>
            </li>
          ))}
        </ul>
        <Link
          to="/schemes/$slug"
          params={{ slug: top.scheme.slug }}
          className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-primary px-5 py-3 text-[13px] font-medium text-primary-foreground shadow-blue transition-opacity hover:opacity-90"
        >
          Explore full factsheet <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Metric k="3Y CAGR" v={`${top.scheme.cagr3y.toFixed(1)}%`} />
        <Metric k="5Y CAGR" v={`${top.scheme.cagr5y.toFixed(1)}%`} />
        <Metric k="Expense" v={`${top.scheme.expenseRatioRegular.toFixed(2)}%`} />
        <Metric k="Return/Risk" v={top.scheme.returnRiskRatio.toFixed(2)} />
        <Metric k="NAV" v={`₹${top.scheme.nav.toFixed(2)}`} />
        <Metric k="Min SIP" v={`₹${top.scheme.minSip}`} />
      </div>
    </div>
  );
}

function Metric({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-2xl bg-surface p-4">
      <div className="text-[10px] font-medium uppercase tracking-wider text-ink-mute">{k}</div>
      <div className="mt-1 font-display text-[22px] font-semibold tracking-tight text-ink">{v}</div>
    </div>
  );
}
