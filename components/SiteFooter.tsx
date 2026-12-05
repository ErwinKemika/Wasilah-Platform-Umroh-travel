import Link from "next/link";
import Logo from "@/components/Logo";

const columns: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Untuk jamaah",
    links: [
      { href: "/#paket", label: "Cari Paket" },
      { href: "/paket", label: "Semua Paket" },
      { href: "/#kalkulator", label: "Kalkulator Tabungan" },
      { href: "/#faq", label: "FAQ" },
    ],
  },
  {
    title: "Untuk bisnis",
    links: [
      { href: "/#tools", label: "Majma Tools" },
      { href: "/#untuk-travel", label: "Untuk Travel" },
      { href: "/#layanan", label: "Layanan Pendampingan" },
      { href: "/#mitra", label: "Jadi Mitra Developer" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">
            Majma · tempat bertemunya jamaah, travel, dan bisnis yang tumbuh
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title} className="text-sm">
            <p className="font-semibold text-foreground">{col.title}</p>
            <ul className="mt-3 space-y-2.5 text-muted-foreground">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="transition hover:text-primary">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-5 text-xs text-subtle sm:flex-row sm:justify-between sm:px-6">
          <p>© 2026 Majma · Prototipe, seluruh data masih contoh</p>
          <p>Foto: Wikimedia Commons</p>
        </div>
      </div>
    </footer>
  );
}
