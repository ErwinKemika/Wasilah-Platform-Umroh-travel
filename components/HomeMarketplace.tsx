"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Hero from "@/components/Hero";
import PackageCard from "@/components/PackageCard";
import { emptyFilters, monthOptions, type SearchFilters } from "@/components/HeroSearch";
import { packages, embarkasiList } from "@/data/packages";
import { monthKey } from "@/lib/format";

// Hero + daftar paket berbagi state filter, jadi hasil langsung tersaring
// setiap kali form berubah.
export default function HomeMarketplace() {
  const [filters, setFilters] = useState<SearchFilters>(emptyFilters);

  const results = useMemo(
    () =>
      packages
        .filter(
          (p) =>
            (!filters.type || p.type === filters.type) &&
            (!filters.month || monthKey(p.departureDate) === filters.month) &&
            (!filters.city || p.embarkasi.startsWith(filters.city)),
        )
        .sort((a, b) => a.departureDate.localeCompare(b.departureDate)),
    [filters],
  );

  const active = Boolean(filters.type || filters.month || filters.city);
  const summary = [
    filters.type,
    monthOptions.find((m) => m.key === filters.month)?.label,
    filters.city && `dari ${filters.city}`,
  ].filter(Boolean);

  // Teruskan pilihan yang sama ke halaman /paket (filter lengkap)
  const fullListHref = useMemo(() => {
    const sp = new URLSearchParams();
    if (filters.type) sp.set("type", filters.type);
    if (filters.month) sp.set("month", filters.month);
    const emb = filters.city && embarkasiList.find((e) => e.startsWith(filters.city));
    if (emb) sp.set("embarkasi", emb);
    const qs = sp.toString();
    return `/paket${qs ? `?${qs}` : ""}`;
  }, [filters]);

  function scrollToResults() {
    document.getElementById("paket")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <Hero filters={filters} onChange={setFilters} onSearch={scrollToResults} />

      <section id="paket" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Paket umroh & haji
            </h2>
            <p className="mt-2 text-muted-foreground" aria-live="polite">
              <span className="font-semibold text-foreground">{results.length} paket ditemukan</span>
              {summary.length > 0 && <> · {summary.join(" · ")}</>}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {active && (
              <button
                type="button"
                onClick={() => setFilters(emptyFilters)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                Reset filter
              </button>
            )}
            <Link
              href={fullListHref}
              className="rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-primary transition hover:border-primary hover:bg-tint"
            >
              Filter lengkap →
            </Link>
          </div>
        </div>

        {results.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-border bg-muted px-6 py-14 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-card text-primary">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5M8.5 11h5" />
              </svg>
            </div>
            <h3 className="mt-4 text-lg font-bold text-foreground">
              Belum ada paket yang cocok
            </h3>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              Coba ganti bulan atau kota keberangkatan, atau lihat semua paket
              yang tersedia.
            </p>
            <button
              type="button"
              onClick={() => setFilters(emptyFilters)}
              className="btn-primary mt-5"
            >
              Tampilkan semua paket
            </button>
          </div>
        )}

        <p className="mt-6 text-xs text-subtle">
          Data paket, harga, dan travel di prototype ini masih contoh.
        </p>
      </section>
    </>
  );
}
