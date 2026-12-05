import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { LogoIcon } from "@/components/Logo";

export const metadata = { title: "Masuk — Majma" };

export default function MasukPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center px-4 py-20 text-center sm:px-6">
        <LogoIcon className="h-14 w-14" />
        <h1 className="mt-5 text-2xl font-bold text-foreground">Masuk ke Majma</h1>
        <p className="mt-2 text-muted-foreground">
          Akun untuk jamaah dan dashboard untuk travel sedang kami siapkan.
          Sementara itu, Anda tetap bisa mencari dan mendaftar paket tanpa akun.
        </p>
        <div className="mt-7 flex w-full flex-col gap-2 sm:flex-row sm:justify-center">
          <Link href="/#paket" className="btn-primary px-5 py-3">
            Cari Paket
          </Link>
          <Link
            href="/#untuk-travel"
            className="rounded-lg border border-border px-5 py-3 text-sm font-semibold text-foreground transition hover:bg-muted"
          >
            Saya owner travel
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
