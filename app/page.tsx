import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppButton from "@/components/WhatsAppButton";
import HomeMarketplace from "@/components/HomeMarketplace";
import ToolsCatalog from "@/components/ToolsCatalog";
import ForTravelSection from "@/components/ForTravelSection";
import SavingsCalculator from "@/components/SavingsCalculator";
import Faq from "@/components/Faq";
import ServicesSection from "@/components/ServicesSection";

const trustPoints = [
  {
    title: "Travel terverifikasi",
    desc: "Setiap travel dicek izin PPIU/PIHK-nya dari Kemenag sebelum paketnya boleh tayang.",
    icon: "M12 3 5 6v5c0 4.4 3 8.3 7 9.5 4-1.2 7-5.1 7-9.5V6l-7-3Zm-3 9 2 2 4-4",
  },
  {
    title: "Harga apa adanya",
    desc: "Rincian biaya terbuka sejak awal. Tidak ada biaya tersembunyi menjelang berangkat.",
    icon: "M4 4h7l9 9-7 7-9-9V4Zm4.5 4.5h.01",
  },
  {
    title: "Dana aman (rekening bersama)",
    desc: "Pembayaran ditahan di rekening bersama dan diteruskan bertahap sesuai progres layanan.",
    icon: "M6 10V8a6 6 0 1 1 12 0v2M5 10h14v10H5V10Zm7 4v2",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main>
        {/* 1–3. Hero + pencarian + daftar paket */}
        <HomeMarketplace />

        {/* 4. Poin kepercayaan */}
        <section aria-label="Kenapa Majma" className="border-y border-border bg-muted">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:px-6 sm:py-12 md:grid-cols-3 md:gap-8">
            {trustPoints.map((t) => (
              <div key={t.title} className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-card text-primary">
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
                    <path d={t.icon} />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-foreground">{t.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Majma Tools */}
        <section id="tools" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <p className="text-sm font-semibold text-primary">Majma Tools</p>
          <h2 className="mt-2 max-w-2xl text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Punya usaha? Majma juga menyediakan tools & jasa digital.
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Tools siap pakai dari mitra developer terkurasi, untuk travel umroh
            maupun bisnis umum. Mulai dari yang paling Anda butuhkan.
          </p>
          <div className="mt-8">
            <ToolsCatalog />
          </div>
          <p className="mt-6 text-xs text-subtle">
            Daftar tools, mitra, dan harga di prototype ini masih contoh.
          </p>
        </section>

        {/* 6. Untuk owner travel */}
        <ForTravelSection />

        {/* 7. Kalkulator & FAQ */}
        <section id="kalkulator" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <SavingsCalculator />
        </section>

        <section id="faq" className="border-y border-border bg-muted">
          <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
            <Faq />
          </div>
        </section>

        {/* 8. Layanan pendampingan + mitra developer */}
        <ServicesSection />
      </main>

      <SiteFooter />
      <WhatsAppButton />
    </div>
  );
}
