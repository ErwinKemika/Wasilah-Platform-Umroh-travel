"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import ThemeToggle from "@/components/ThemeToggle";

const links = [
  { href: "/#paket", label: "Cari Paket" },
  { href: "/#tools", label: "Tools Bisnis" },
  { href: "/#untuk-travel", label: "Untuk Travel" },
  { href: "/#layanan", label: "Layanan" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
        <Link href="/" onClick={close} aria-label="Majma, ke beranda">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="transition hover:text-foreground">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <Link
            href="/masuk"
            className="rounded-lg px-4 py-2.5 text-sm font-semibold text-foreground transition hover:bg-muted"
          >
            Masuk
          </Link>
          <Link href="/#untuk-travel" className="btn-primary">
            Daftarkan Travel
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            aria-controls="menu-hp"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="menu-hp"
          className="border-t border-border bg-card px-4 pb-4 pt-2 lg:hidden"
        >
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={close}
                  className="block rounded-lg px-2 py-3 text-[15px] font-medium text-foreground hover:bg-muted"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <Link
              href="/masuk"
              onClick={close}
              className="rounded-lg border border-border px-4 py-3 text-center text-sm font-semibold text-foreground"
            >
              Masuk
            </Link>
            <Link
              href="/#untuk-travel"
              onClick={close}
              className="btn-primary py-3"
            >
              Daftarkan Travel
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
