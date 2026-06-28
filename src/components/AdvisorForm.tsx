import { useState } from "react";
import type { ProfileInput, RiskTolerance, Goal, Liquidity } from "@/lib/recommend";

interface Props {
  onSubmit: (p: ProfileInput) => void;
}

export function AdvisorForm({ onSubmit }: Props) {
  const [age, setAge] = useState(30);
  const [horizon, setHorizon] = useState(10);
  const [risk, setRisk] = useState<RiskTolerance>("high");
  const [goal, setGoal] = useState<Goal>("wealth-creation");
  const [monthly, setMonthly] = useState(5000);
  const [liquidity, setLiquidity] = useState<Liquidity>("low");
  const [experience, setExperience] = useState<ProfileInput["experience"]>("first-time");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ age, horizonYears: horizon, risk, goal, monthlyInvestable: monthly, liquidity, experience });
      }}
      className="grid gap-7 rounded-3xl border border-hairline bg-card p-8 shadow-elegant"
    >
      <div className="flex flex-col gap-1">
        <span className="text-[11px] font-medium uppercase tracking-wider text-ink-mute">Your profile</span>
        <h2 className="font-display text-[22px] font-semibold tracking-tight text-ink">
          Tell us about you.
        </h2>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <Slider label="Your age" value={age} onChange={setAge} min={18} max={80} suffix="years" />
        <Slider label="Investment horizon" value={horizon} onChange={setHorizon} min={1} max={30} suffix="years" />
      </div>

      <Slider
        label="Monthly investable amount"
        value={monthly}
        onChange={setMonthly}
        min={500}
        max={100000}
        step={500}
        prefix="₹"
      />

      <Choices<RiskTolerance>
        label="Risk tolerance"
        value={risk}
        onChange={setRisk}
        options={[
          { v: "low", l: "Low" },
          { v: "moderate", l: "Moderate" },
          { v: "high", l: "High" },
          { v: "very-high", l: "Very High" },
        ]}
      />

      <Choices<Goal>
        label="Primary goal"
        value={goal}
        onChange={setGoal}
        options={[
          { v: "wealth-creation", l: "Wealth Creation" },
          { v: "retirement", l: "Retirement" },
          { v: "regular-income", l: "Regular Income" },
          { v: "capital-preservation", l: "Capital Preservation" },
          { v: "first-sip", l: "First SIP" },
          { v: "child-education", l: "Child Education" },
        ]}
      />

      <div className="grid gap-6 md:grid-cols-2">
        <Choices<Liquidity>
          label="Liquidity need"
          value={liquidity}
          onChange={setLiquidity}
          options={[
            { v: "low", l: "Low" },
            { v: "medium", l: "Medium" },
            { v: "high", l: "High" },
          ]}
        />
        <Choices<ProfileInput["experience"]>
          label="Experience"
          value={experience}
          onChange={setExperience}
          options={[
            { v: "first-time", l: "First-time" },
            { v: "some", l: "Some" },
            { v: "seasoned", l: "Seasoned" },
          ]}
        />
      </div>

      <button
        type="submit"
        className="mt-2 inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-[14px] font-medium text-primary-foreground shadow-blue transition-all hover:opacity-90 active:scale-[0.99]"
      >
        Find my best-fit scheme
      </button>
    </form>
  );
}

function Slider({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  suffix,
  prefix,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  min: number;
  max: number;
  step?: number;
  suffix?: string;
  prefix?: string;
}) {
  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex items-baseline justify-between">
        <label className="text-[12px] font-medium text-ink-soft">{label}</label>
        <span className="font-display text-[18px] font-semibold tracking-tight text-ink">
          {prefix}
          {value.toLocaleString("en-IN")} <span className="text-[12px] font-normal text-ink-mute">{suffix}</span>
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1 w-full cursor-pointer appearance-none rounded-full bg-surface accent-primary"
      />
    </div>
  );
}

function Choices<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: T;
  onChange: (v: T) => void;
  options: Array<{ v: T; l: string }>;
}) {
  return (
    <div className="flex flex-col gap-2.5">
      <span className="text-[12px] font-medium text-ink-soft">{label}</span>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => {
          const active = o.v === value;
          return (
            <button
              type="button"
              key={o.v}
              onClick={() => onChange(o.v)}
              className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-all ${
                active
                  ? "bg-ink text-background"
                  : "bg-surface text-ink-soft hover:bg-hairline"
              }`}
            >
              {o.l}
            </button>
          );
        })}
      </div>
    </div>
  );
}