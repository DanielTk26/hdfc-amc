import { Link } from "@tanstack/react-router";
import type { Scheme } from "@/data/schemes";
import { ArrowUpRight } from "lucide-react";

const riskTone = (r: Scheme["risk"]) => {
  switch (r) {
    case "Very High":
      return "bg-danger/15 text-danger";
    case "Moderate to High":
      return "bg-warning/15 text-warning";
    case "Low to Moderate":
    case "Moderate":
      return "bg-success/15 text-success";
    default:
      return "bg-surface text-ink-soft";
  }
};

export function SchemeCard({ scheme, rank, score }: { scheme: Scheme; rank?: number; score?: number }) {
  return (
    <Link
      to="/schemes/$slug"
      params={{ slug: scheme.slug }}
      className="group relative flex flex-col gap-5 overflow-hidden rounded-2xl border border-hairline bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-transparent hover:shadow-pop"
    >
      {rank !== undefined && (
        <div className="absolute right-5 top-5 flex items-center gap-1.5">
          <span className="text-[11px] font-medium text-ink-mute">Match</span>
          <span className="font-display text-base font-semibold text-blue">#{rank}</span>
          {score !== undefined && (
            <span className="rounded-full bg-blue-soft px-2 py-0.5 text-[10px] font-medium text-blue">
              {Math.round(score)}
            </span>
          )}
        </div>
      )}

      <div className="flex flex-col gap-1.5 pr-16">
        <span className="text-[11px] font-medium uppercase tracking-wider text-ink-mute">{scheme.category}</span>
        <h3 className="font-display text-[22px] font-semibold leading-tight tracking-tight text-ink">{scheme.shortName}</h3>
        <p className="line-clamp-2 text-[13px] leading-relaxed text-ink-soft">{scheme.objective}</p>
      </div>

      <div className="grid grid-cols-3 gap-4 border-t border-hairline pt-4">
        <Stat label="NAV" value={`₹${scheme.nav.toFixed(2)}`} />
        <Stat label="3Y CAGR" value={`${scheme.cagr3y.toFixed(1)}%`} accent />
        <Stat label="AUM" value={`₹${(scheme.aumCr / 1000).toFixed(1)}K Cr`} />
      </div>

      <div className="flex items-center justify-between">
        <span className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${riskTone(scheme.risk)}`}>
          {scheme.risk}
        </span>
        <span className="flex items-center gap-1 text-[12px] font-medium text-ink-mute transition-colors group-hover:text-blue">
          Details <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex flex-col">
      <span className="text-[10px] font-medium uppercase tracking-wider text-ink-mute">{label}</span>
      <span className={`mt-1 font-display text-[17px] font-semibold tracking-tight ${accent ? "text-blue" : "text-ink"}`}>
        {value}
      </span>
    </div>
  );
}