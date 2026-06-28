import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SchemeCard } from "@/components/SchemeCard";
import { schemes } from "@/data/schemes";

export const Route = createFileRoute("/schemes/")({
  head: () => ({
    meta: [
      { title: "All Schemes · HDFC Schemes Advisor" },
      { name: "description", content: "Browse all 6 shortlisted HDFC AMC schemes." },
      { property: "og:title", content: "All HDFC Shortlisted Schemes" },
      { property: "og:description", content: "Browse all 6 shortlisted HDFC AMC schemes side-by-side." },
    ],
  }),
  component: SchemesIndex,
});

function SchemesIndex() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-6 py-20">
        <span className="text-[12px] font-medium uppercase tracking-wider text-blue">Universe</span>
        <h1 className="mt-2 font-display text-[48px] font-semibold tracking-tight text-ink md:text-[64px]">
          All shortlisted schemes.
        </h1>
        <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-ink-soft">
          Six HDFC AMC schemes spanning the entire risk-return spectrum.
        </p>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {schemes.map((s) => (
            <SchemeCard key={s.slug} scheme={s} />
          ))}
        </div>
      </div>
    </div>
  );
}