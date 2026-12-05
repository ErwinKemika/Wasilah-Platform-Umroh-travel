"use client";

import { useState } from "react";
import { tools, toolCategories, type ToolCategory } from "@/data/tools";

const categoryIcon: Record<ToolCategory, string> = {
  // chat bubble
  "Layanan Pelanggan":
    "M7 8h10M7 12h6m-9 8 2.6-2.6A2 2 0 0 1 8 17h11a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v13.6a.4.4 0 0 0 .7.3Z",
  // megaphone
  "Marketing & Konten":
    "M4 10v4a1 1 0 0 0 1 1h2l5 4V5L7 9H5a1 1 0 0 0-1 1Zm12-1.5a4 4 0 0 1 0 7M18.5 6a7.5 7.5 0 0 1 0 12",
  // clipboard list
  Operasional:
    "M9 5h6M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2m0 0h1a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h1m0 7h6m-6 4h4",
  // wallet / chart
  Keuangan: "M4 19h16M7 15v-3m5 3V8m5 7v-5",
};

export default function ToolsCatalog() {
  const [category, setCategory] = useState<"Semua" | ToolCategory>("Semua");
  const shown = category === "Semua" ? tools : tools.filter((t) => t.category === category);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Kategori tools"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {(["Semua", ...toolCategories] as const).map((c) => {
          const selected = c === category;
          return (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setCategory(c)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                selected
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((t) => (
          <article
            key={t.id}
            className="flex flex-col rounded-2xl border border-border bg-card p-5 transition hover:border-primary/40"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-tint text-primary">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={categoryIcon[t.category]} />
                </svg>
              </div>
              {t.forTravel && (
                <span className="rounded-full bg-tint px-2.5 py-1 text-[11px] font-semibold text-accent-foreground">
                  Cocok untuk travel umroh
                </span>
              )}
            </div>

            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-primary">
              {t.category}
            </p>
            <h3 className="mt-1 text-base font-bold text-foreground">{t.name}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{t.description}</p>

            <div className="mt-auto pt-5">
              <div className="flex items-end justify-between gap-3 border-t border-border pt-4">
                <p className="text-xs text-subtle">oleh {t.partner}</p>
                <p className="text-sm font-bold text-foreground">
                  Rp {t.price}
                  <span className="font-medium text-subtle">/bln</span>
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
