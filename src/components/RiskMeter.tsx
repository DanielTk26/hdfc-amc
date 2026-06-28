import type { Scheme } from "@/data/schemes";

const LABELS = ["Low", "Low-Mod", "Moderate", "Mod-High", "High", "Very High"];

export function RiskMeter({ scheme, compact = false }: { scheme: Scheme; compact?: boolean }) {
  const score = Math.max(1, Math.min(5, scheme.riskScore));
  const pct = (score / 5) * 100;
  return (
    <div className={`flex flex-col gap-2 ${compact ? "" : "p-1"}`}>
      <div className="flex items-baseline justify-between">
        <span className="text-[11px] font-medium uppercase tracking-wider text-ink-mute">Riskometer</span>
        <span className="font-display text-[15px] font-semibold tracking-tight text-ink">{scheme.risk}</span>
      </div>
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-surface">
        <div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            width: `${pct}%`,
            background:
              "linear-gradient(90deg, oklch(0.7 0.16 155), oklch(0.78 0.16 90), oklch(0.72 0.18 50), oklch(0.6 0.22 25))",
          }}
        />
      </div>
      <div className="flex justify-between text-[10px] font-medium text-ink-mute">
        {LABELS.slice(0, 6).map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>
    </div>
  );
}