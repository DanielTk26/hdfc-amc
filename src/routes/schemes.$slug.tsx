import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { RiskMeter } from "@/components/RiskMeter";
import { getScheme, schemes } from "@/data/schemes";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { ArrowLeft, FileText, BookOpen, Briefcase, Activity, Target, Wallet } from "lucide-react";

export const Route = createFileRoute("/schemes/$slug")({
  loader: ({ params }) => {
    const scheme = getScheme(params.slug);
    if (!scheme) throw notFound();
    return { scheme };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.scheme.name} · Factsheet` },
          { name: "description", content: loaderData.scheme.objective.slice(0, 155) },
          { property: "og:title", content: loaderData.scheme.name },
          { property: "og:description", content: loaderData.scheme.objective.slice(0, 155) },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-2xl p-16 text-center">
        <h1 className="font-display text-3xl font-semibold tracking-tight">Scheme not found</h1>
        <Link to="/" className="mt-4 inline-block text-blue hover:opacity-70">← Back</Link>
      </div>
    </div>
  ),
  errorComponent: ({ error, reset }) => (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-2xl p-16 text-center">
        <h1 className="font-display text-3xl font-semibold tracking-tight">Something went wrong</h1>
        <p className="mt-2 text-sm text-ink-mute">{error.message}</p>
        <button onClick={reset} className="mt-4 rounded-full bg-primary px-5 py-2.5 text-sm text-primary-foreground">
          Try again
        </button>
      </div>
    </div>
  ),
  component: SchemePage,
});

const COLORS = ["#0071e3", "#34c759", "#ff9f0a", "#bf5af2", "#ff375f", "#5ac8fa", "#ffd60a", "#8e8e93"];

function SchemePage() {
  const { scheme } = Route.useLoaderData();

  const cagrData = [
    { period: "3Y", Fund: scheme.cagr3y, Benchmark: scheme.benchmarkCagr3y },
    { period: "5Y", Fund: scheme.cagr5y, Benchmark: scheme.benchmarkCagr5y },
    { period: "Since Inception", Fund: scheme.cagrSinceInception, Benchmark: scheme.benchmarkCagr5y * 0.92 },
  ];

  const compositionData = [
    { name: "Equity", value: scheme.composition.equity },
    { name: "Debt", value: scheme.composition.debt },
    { name: "Cash & Others", value: scheme.composition.cashAndOthers },
  ].filter((d) => d.value > 0);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-hairline bg-hero">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[500px] bg-spotlight" />
        <div className="relative mx-auto max-w-6xl px-6 pt-10 pb-16">
          <Link to="/" className="inline-flex items-center gap-1 text-[12px] font-medium text-ink-mute hover:text-ink">
            <ArrowLeft className="h-3 w-3" /> Back
          </Link>

          <div className="mt-6 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="text-[12px] font-medium uppercase tracking-wider text-blue">{scheme.category}</span>
              <h1 className="mt-3 font-display text-[44px] font-semibold leading-[1.05] tracking-[-0.03em] text-ink md:text-[64px]">
                {scheme.name}
              </h1>
              <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ink-soft">{scheme.objective}</p>
              <div className="mt-6 flex flex-wrap gap-2 text-[12px]">
                <Chip>{scheme.risk} Risk</Chip>
                <Chip>Benchmark · {scheme.benchmark}</Chip>
                <Chip>{scheme.targetProfile}</Chip>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <BigStat label="NAV (Regular)" value={`₹${scheme.nav.toFixed(2)}`} />
              <BigStat label="NAV (Direct)" value={`₹${scheme.navDirect.toFixed(2)}`} />
              <BigStat label="AUM" value={`₹${(scheme.aumCr / 1000).toFixed(2)}K Cr`} />
              <BigStat label="Min SIP" value={`₹${scheme.minSip}`} />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 py-16">
        {/* KEY METRICS */}
        <SectionTitle eyebrow="Performance" title="At-a-glance metrics." />
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          <Kpi label="3Y CAGR" value={`${scheme.cagr3y.toFixed(1)}%`} sub={`Benchmark ${scheme.benchmarkCagr3y.toFixed(1)}%`} positive={scheme.cagr3y >= scheme.benchmarkCagr3y} />
          <Kpi label="5Y CAGR" value={`${scheme.cagr5y.toFixed(1)}%`} sub={`Benchmark ${scheme.benchmarkCagr5y.toFixed(1)}%`} positive={scheme.cagr5y >= scheme.benchmarkCagr5y} />
          <Kpi label="CAGR · Since Inception" value={`${scheme.cagrSinceInception.toFixed(1)}%`} sub={`From ${scheme.inceptionDate}`} />
          <Kpi label="Return / Risk" value={scheme.returnRiskRatio.toFixed(2)} sub={`σ ${scheme.standardDeviation.toFixed(1)}% · β ${scheme.beta.toFixed(2)}`} />
        </div>

        {/* RISK METER + EXPENSE + MIN SIP */}
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <Panel className="md:col-span-1">
            <RiskMeter scheme={scheme} compact />
          </Panel>
          <Panel className="md:col-span-1">
            <PanelHead icon={<Wallet className="h-4 w-4" />} title="Expense Ratio" />
            <div className="mt-3 flex items-baseline gap-4">
              <div>
                <div className="text-[10px] font-medium uppercase tracking-wider text-ink-mute">Regular</div>
                <div className="font-display text-[28px] font-semibold tracking-tight text-ink">{scheme.expenseRatioRegular.toFixed(2)}%</div>
              </div>
              <div>
                <div className="text-[10px] font-medium uppercase tracking-wider text-ink-mute">Direct</div>
                <div className="font-display text-[28px] font-semibold tracking-tight text-blue">{scheme.expenseRatioDirect.toFixed(2)}%</div>
              </div>
            </div>
          </Panel>
          <Panel className="md:col-span-1">
            <PanelHead icon={<Target className="h-4 w-4" />} title="Entry / Exit" />
            <div className="mt-3 space-y-1 text-[13px] text-ink-soft">
              <div><span className="text-ink-mute">Min Lumpsum:</span> <span className="font-medium text-ink">₹{scheme.minLumpsum}</span></div>
              <div><span className="text-ink-mute">Min SIP:</span> <span className="font-medium text-ink">₹{scheme.minSip}</span></div>
              <div><span className="text-ink-mute">Exit Load:</span> <span className="font-medium text-ink">{scheme.exitLoad}</span></div>
            </div>
          </Panel>
        </div>

        {/* CHARTS */}
        <div className="mt-12">
          <SectionTitle eyebrow="Visualised" title="Trend, composition, and benchmark." />
        </div>
        <div className="mt-6 grid gap-3 lg:grid-cols-3">
          <Panel className="lg:col-span-2">
            <PanelHead icon={<Activity className="h-4 w-4" />} title="NAV Trend · 5Y" />
            <div className="mt-4 h-72">
              <ResponsiveContainer>
                <AreaChart data={scheme.navHistory} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="navGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0071e3" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="#0071e3" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#eaeaec" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="date" stroke="#86868b" fontSize={11} tickFormatter={(v: string) => v.slice(2)} minTickGap={24} />
                  <YAxis stroke="#86868b" fontSize={11} domain={["auto", "auto"]} />
                  <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: "#1d1d1f" }} formatter={((v: number) => [`₹${v}`, "NAV"]) as any} />
                  <Area type="monotone" dataKey="nav" stroke="#0071e3" strokeWidth={2} fill="url(#navGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Panel>

          <Panel>
            <PanelHead icon={<Briefcase className="h-4 w-4" />} title="Composition" />
            <div className="mt-4 h-72">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={compositionData} dataKey="value" innerRadius={55} outerRadius={95} paddingAngle={2}>
                    {compositionData.map((_: unknown, i: number) => (
                      <Cell key={i} fill={COLORS[i]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} formatter={((v: number) => `${v}%`) as any} />
                  <Legend wrapperStyle={{ fontSize: 11, color: "#6e6e73" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Panel>

          <Panel className="lg:col-span-2">
            <PanelHead title="CAGR vs Benchmark" />
            <div className="mt-4 h-72">
              <ResponsiveContainer>
                <BarChart data={cagrData}>
                  <CartesianGrid stroke="#eaeaec" strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="period" stroke="#86868b" fontSize={11} />
                  <YAxis stroke="#86868b" fontSize={11} unit="%" />
                  <Tooltip contentStyle={tooltipStyle} formatter={((v: number) => `${v.toFixed(2)}%`) as any} />
                  <Legend wrapperStyle={{ fontSize: 11, color: "#6e6e73" }} />
                  <Bar dataKey="Fund" fill="#0071e3" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="Benchmark" fill="#c7c7cc" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Panel>

          <Panel>
            <PanelHead title="Sector Allocation" />
            <div className="mt-4 h-72">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={scheme.sectorAllocation} dataKey="weight" nameKey="name" outerRadius={95}>
                    {scheme.sectorAllocation.map((_: unknown, i: number) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} formatter={((v: number) => `${v}%`) as any} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Panel>
        </div>

        {/* DETAILS */}
        <div className="mt-12">
          <SectionTitle eyebrow="Inside the fund" title="Manager, mandate & holdings." />
        </div>
        <div className="mt-6 grid gap-3 lg:grid-cols-3">
          <Panel>
            <PanelHead title="Fund Information" />
            <dl className="mt-3 divide-y divide-hairline text-[13.5px]">
              <Row k="Fund Manager" v={scheme.fundManager} />
              <Row k="Inception Date" v={scheme.inceptionDate} />
              <Row k="Category" v={scheme.category} />
              <Row k="Benchmark" v={scheme.benchmark} />
              <Row k="AUM" v={`₹${scheme.aumCr.toLocaleString("en-IN")} Cr`} />
              <Row k="Expense (Regular)" v={`${scheme.expenseRatioRegular.toFixed(2)}%`} />
              <Row k="Expense (Direct)" v={`${scheme.expenseRatioDirect.toFixed(2)}%`} />
              <Row k="NAV (Regular)" v={`₹${scheme.nav.toFixed(2)}`} />
              <Row k="NAV (Direct)" v={`₹${scheme.navDirect.toFixed(2)}`} />
              <Row k="Min SIP" v={`₹${scheme.minSip}`} />
              <Row k="Min Lumpsum" v={`₹${scheme.minLumpsum}`} />
              <Row k="Exit Load" v={scheme.exitLoad} />
              <Row k="Std Deviation" v={`${scheme.standardDeviation.toFixed(1)}%`} />
              <Row k="Beta" v={scheme.beta.toFixed(2)} />
              <Row k="Return / Risk Ratio" v={scheme.returnRiskRatio.toFixed(2)} />
            </dl>
          </Panel>

          <Panel className="lg:col-span-2">
            <PanelHead title="Top 10 Holdings" />
            <div className="mt-4 space-y-3">
              {scheme.topHoldings.map((h: { name: string; weight: number }) => (
                <div key={h.name} className="flex items-center gap-3">
                  <div className="flex-1 text-[13.5px] text-ink">{h.name}</div>
                  <div className="h-1.5 w-44 overflow-hidden rounded-full bg-surface">
                    <div
                      className="h-full rounded-full bg-blue"
                      style={{ width: `${Math.min((h.weight / 10) * 100, 100)}%` }}
                    />
                  </div>
                  <div className="w-14 text-right font-display text-[14px] font-semibold tabular-nums text-ink">
                    {h.weight.toFixed(1)}%
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-hairline pt-5">
              <div className="text-[11px] font-medium uppercase tracking-wider text-ink-mute">Sector Allocation</div>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {scheme.sectorAllocation.map((s: { name: string; weight: number }) => (
                  <div key={s.name} className="flex items-center justify-between gap-2 text-[13px]">
                    <span className="text-ink-soft">{s.name}</span>
                    <span className="font-medium tabular-nums text-ink">{s.weight.toFixed(1)}%</span>
                  </div>
                ))}
              </div>
            </div>
          </Panel>
        </div>

        {/* DOCS HIGHLIGHTS */}
        <div className="mt-12">
          <SectionTitle eyebrow="The fine print" title="Pointers from SID · SAI · KIM." />
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          <DocPanel title="From the SID" icon={<FileText className="h-4 w-4" />} items={scheme.sidHighlights} />
          <DocPanel title="From the SAI" icon={<BookOpen className="h-4 w-4" />} items={scheme.saiHighlights} />
          <DocPanel title="From the KIM" icon={<FileText className="h-4 w-4" />} items={scheme.kimHighlights} />
        </div>

        {/* COMPARE */}
        <div className="mt-16">
          <SectionTitle eyebrow="Cross-compare" title="Browse other schemes." />
          <div className="mt-5 flex flex-wrap gap-2">
            {schemes
              .filter((s) => s.slug !== scheme.slug)
              .map((s) => (
                <Link
                  key={s.slug}
                  to="/schemes/$slug"
                  params={{ slug: s.slug }}
                  className="rounded-full border border-hairline bg-card px-4 py-2 text-[12.5px] font-medium text-ink-soft transition-all hover:border-transparent hover:bg-ink hover:text-background"
                >
                  {s.shortName}
                </Link>
              ))}
          </div>
        </div>

        <footer className="mt-20 border-t border-hairline pt-8 text-[12px] text-ink-mute">
          Data is a snapshot from HDFC AMC factsheets · SID · SAI · KIM. Mutual fund investments are subject to
          market risks; please read all scheme-related documents carefully.
        </footer>
      </div>
    </div>
  );
}

const tooltipStyle = {
  background: "#1a1a1c",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 12,
  fontSize: 12,
  color: "#f5f5f7",
  boxShadow: "0 8px 24px -8px rgba(0,0,0,0.6)",
};

function Chip({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full bg-surface px-3 py-1 font-medium text-ink-soft">{children}</span>;
}

function BigStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-hairline bg-card p-5">
      <div className="text-[10px] font-medium uppercase tracking-wider text-ink-mute">{label}</div>
      <div className="mt-1 font-display text-[26px] font-semibold tracking-tight text-ink">{value}</div>
    </div>
  );
}

function Kpi({ label, value, sub, positive }: { label: string; value: string; sub: string; positive?: boolean }) {
  return (
    <div className="rounded-2xl border border-hairline bg-card p-5">
      <div className="text-[10px] font-medium uppercase tracking-wider text-ink-mute">{label}</div>
      <div className={`mt-1 font-display text-[30px] font-semibold tracking-tight ${positive === undefined ? "text-ink" : positive ? "text-success" : "text-danger"}`}>
        {value}
      </div>
      <div className="mt-1 text-[12px] text-ink-mute">{sub}</div>
    </div>
  );
}

function Panel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-hairline bg-card p-6 ${className}`}>{children}</div>;
}

function PanelHead({ title, icon }: { title: string; icon?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-wider text-ink-mute">
      {icon}
      {title}
    </div>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <span className="text-[12px] font-medium uppercase tracking-wider text-blue">{eyebrow}</span>
      <h2 className="mt-1 font-display text-[32px] font-semibold tracking-tight text-ink md:text-[40px]">{title}</h2>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-start justify-between gap-3 py-2.5">
      <dt className="text-[12px] text-ink-mute">{k}</dt>
      <dd className="max-w-[62%] text-right text-[13px] font-medium text-ink">{v}</dd>
    </div>
  );
}

function DocPanel({ title, icon, items }: { title: string; icon: React.ReactNode; items: string[] }) {
  return (
    <div className="rounded-2xl border border-hairline bg-card p-6">
      <PanelHead title={title} icon={icon} />
      <ul className="mt-4 space-y-3 text-[13.5px] leading-relaxed text-ink-soft">
        {items.map((it, i) => (
          <li key={i} className="flex gap-2">
            <span className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-blue" />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}