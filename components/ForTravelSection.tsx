import { waLink } from "@/lib/contact";

const steps = [
  {
    title: "Pajang paket",
    desc: "Paket Anda tampil di depan calon jamaah yang sedang mencari sesuai kota dan tanggal keberangkatan.",
  },
  {
    title: "Terima jamaah",
    desc: "Pertanyaan dan pendaftaran masuk ke dashboard. DP jamaah aman di rekening bersama.",
  },
  {
    title: "Naik kelas dengan tools & jasa",
    desc: "Aktifkan tools dan pendampingan digital saat bisnis Anda siap tumbuh.",
  },
];

const stats = ["Paket aktif", "Pertanyaan baru", "Booking"];

export default function ForTravelSection() {
  return (
    <section id="untuk-travel" className="bg-night text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold text-bright">Untuk owner travel</p>
          <h2 className="mt-3 text-balance text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            Bukan sekadar memajang paket. Bisnis Anda ikut tumbuh.
          </h2>

          <ol className="mt-8 space-y-5">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-bright/40 text-sm font-bold text-bright">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-bold">{s.title}</h3>
                  <p className="mt-1 text-sm text-white/65">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={waLink(
                "Assalamualaikum, saya owner travel umroh dan ingin mengajukan undangan bergabung di Majma.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-bright px-5 py-3 text-sm font-bold text-ink transition hover:bg-white"
            >
              Ajukan Undangan Bergabung
            </a>
            <p className="text-xs text-white/55 sm:max-w-[15rem]">
              Travel masuk lewat kurasi. Izin PPIU/PIHK dicek sebelum paket tayang.
            </p>
          </div>
        </div>

        {/* Mockup dashboard travel (ilustrasi) */}
        <div
          aria-label="Contoh tampilan dashboard travel"
          role="img"
          className="rounded-2xl bg-card p-4 text-foreground shadow-2xl shadow-black/40 dark:ring-1 dark:ring-white/10 sm:p-6"
        >
          <div className="flex items-center justify-between border-b border-border pb-4">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <p className="ml-2 text-sm font-bold">Dashboard Travel</p>
            </div>
            <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-subtle">
              Contoh tampilan
            </span>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
            {stats.map((label) => (
              <div key={label} className="rounded-xl bg-muted p-3 sm:p-4">
                <p className="text-[11px] font-medium leading-tight text-subtle sm:text-xs">{label}</p>
                <p className="mt-1.5 text-xl font-extrabold text-foreground sm:text-2xl">[X]</p>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-primary/20 bg-tint p-4 sm:p-5">
            <p className="text-xs font-semibold text-accent-foreground">Rekomendasi untuk Anda</p>
            <p className="mt-1 text-base font-bold text-foreground">Asisten WhatsApp 24 Jam</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Balas pertanyaan calon jamaah otomatis, termasuk di luar jam kerja.
            </p>
            <span className="mt-4 inline-flex rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground">
              Aktifkan dengan pendampingan
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
