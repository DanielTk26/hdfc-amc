import { Link } from "@tanstack/react-router";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-hairline/80 bg-background/70 backdrop-blur-2xl">
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-between px-6 text-[13px]">
        <Link to="/" className="flex items-center gap-2 font-display font-semibold tracking-tight">
          <span className="text-ink">HDFC</span>
          <span className="text-ink-mute">AMC - 6 Schemes</span>
        </Link>
        <nav className="flex items-center gap-7 text-ink-soft">
          <Link to="/" className="transition-colors hover:text-ink" activeProps={{ className: "text-ink" }}>
            Advisor
          </Link>
          <Link to="/schemes" className="transition-colors hover:text-ink" activeProps={{ className: "text-ink" }}>
            Schemes
          </Link>
          <a
            href="https://www.hdfcfund.com"
            target="_blank"
            rel="noreferrer"
            className="hidden text-blue transition-opacity hover:opacity-70 sm:inline"
          >
            HDFC AMC ↗
          </a>
        </nav>
      </div>
    </header>
  );
}