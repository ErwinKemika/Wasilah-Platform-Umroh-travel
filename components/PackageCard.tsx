import Link from "next/link";
import type { UmrohPackage } from "@/data/packages";
import { formatIDR, formatDate, compactIDR } from "@/lib/format";
import { packageImage } from "@/lib/images";

export function VerifiedBadge({ label = "Terverifikasi" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-tint px-2 py-0.5 text-[11px] font-semibold text-accent-foreground">
      <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
        <path
          fillRule="evenodd"
          d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.7-9.3a1 1 0 0 0-1.4-1.4L9 10.6 7.7 9.3a1 1 0 0 0-1.4 1.4l2 2a1 1 0 0 0 1.4 0l4-4Z"
          clipRule="evenodd"
        />
      </svg>
      {label}
    </span>
  );
}

export default function PackageCard({ pkg }: { pkg: UmrohPackage }) {
  const almostFull = pkg.seatsLeft <= 8;
  const city = pkg.embarkasi.replace(/\s*\(.*\)$/, "");

  return (
    <Link
      href={`/paket/${pkg.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-ink/5"
    >
      <div className="relative h-40 overflow-hidden bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={packageImage(pkg.id)}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-ink shadow-sm">
          {pkg.category} · {pkg.durationDays} hari
        </span>
        {pkg.featured && (
          <span className="absolute right-3 top-3 rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
            Terpopuler
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <p className="text-sm font-medium text-muted-foreground">{pkg.travelName}</p>
          {pkg.verified && <VerifiedBadge />}
        </div>

        <h3 className="mt-1.5 text-lg font-bold leading-snug text-foreground">{pkg.title}</h3>

        <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
          <span className="text-amber-500" aria-hidden="true">
            ★
          </span>
          <span className="font-semibold text-foreground">{pkg.rating.toFixed(1)}</span>
          <span>({pkg.reviewCount} ulasan)</span>
        </p>

        <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 rounded-xl bg-muted p-3 text-sm">
          <div>
            <dt className="text-xs text-subtle">Berangkat</dt>
            <dd className="font-semibold text-foreground">{formatDate(pkg.departureDate)}</dd>
          </div>
          <div>
            <dt className="text-xs text-subtle">Dari kota</dt>
            <dd className="font-semibold text-foreground">{city}</dd>
          </div>
          <div>
            <dt className="text-xs text-subtle">Maskapai</dt>
            <dd className="font-semibold text-foreground">{pkg.airline}</dd>
          </div>
          <div>
            <dt className="text-xs text-subtle">Hotel</dt>
            <dd className="font-semibold text-foreground">
              ★{pkg.hotelMakkahStars} Makkah · ★{pkg.hotelMadinahStars} Madinah
            </dd>
          </div>
        </dl>

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div className="min-w-0">
            <p className="text-xs text-subtle">Mulai dari</p>
            <p className="text-xl font-bold text-primary">{formatIDR(pkg.priceIDR)}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              DP {compactIDR(pkg.dpIDR)}
              <span className="mx-1.5 text-border">|</span>
              <span className={almostFull ? "font-semibold text-rose-600 dark:text-rose-400" : ""}>
                Sisa {pkg.seatsLeft} kursi
              </span>
            </p>
          </div>
          <span className="shrink-0 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition group-hover:bg-primary-dark">
            Lihat Detail
          </span>
        </div>
      </div>
    </Link>
  );
}
