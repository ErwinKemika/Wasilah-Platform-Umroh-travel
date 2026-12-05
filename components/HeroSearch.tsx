"use client";

import { packages, departureCities } from "@/data/packages";
import { monthKey, monthLabel } from "@/lib/format";

export type SearchFilters = {
  type: "" | "Umroh" | "Haji";
  month: string; // "2027-01"
  city: string; // "Jakarta"
};

export const emptyFilters: SearchFilters = { type: "", month: "", city: "" };

export const monthOptions = Array.from(
  new Set(packages.map((p) => monthKey(p.departureDate))),
)
  .sort()
  .map((key) => ({ key, label: monthLabel(`${key}-01`) }));

export default function HeroSearch({
  value,
  onChange,
  onSubmit,
}: {
  value: SearchFilters;
  onChange: (next: SearchFilters) => void;
  onSubmit: () => void;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="mt-10 grid gap-3 rounded-2xl bg-card p-4 text-foreground shadow-xl shadow-black/20 dark:ring-1 dark:ring-white/10 sm:grid-cols-2 sm:p-5 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end"
    >
      <Select
        label="Jenis"
        value={value.type}
        onChange={(v) => onChange({ ...value, type: v as SearchFilters["type"] })}
        options={[
          { value: "", label: "Umroh & Haji" },
          { value: "Umroh", label: "Umroh" },
          { value: "Haji", label: "Haji" },
        ]}
      />
      <Select
        label="Bulan berangkat"
        value={value.month}
        onChange={(v) => onChange({ ...value, month: v })}
        options={[
          { value: "", label: "Semua bulan" },
          ...monthOptions.map((m) => ({ value: m.key, label: m.label })),
        ]}
      />
      <Select
        label="Kota keberangkatan"
        value={value.city}
        onChange={(v) => onChange({ ...value, city: v })}
        options={[
          { value: "", label: "Semua kota" },
          ...departureCities.map((c) => ({ value: c, label: c })),
        ]}
      />
      <button type="submit" className="btn-primary h-12 px-6 text-[15px] sm:col-span-2 lg:col-span-1">
        <svg viewBox="0 0 24 24" className="mr-2 h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        Cari Paket
      </button>
    </form>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className="block text-left">
      <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 w-full rounded-lg border border-border bg-background px-3 text-base font-medium text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15 sm:text-sm"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
