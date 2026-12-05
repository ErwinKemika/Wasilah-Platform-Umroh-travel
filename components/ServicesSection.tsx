import { waLink } from "@/lib/contact";

const services = [
  {
    title: "Setup & integrasi",
    desc: "Pemasangan tools, sambungan ke WhatsApp bisnis, dan pemindahan data awal sampai siap dipakai.",
    icon: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
  },
  {
    title: "Pembuatan konten",
    desc: "Foto, video pendek, dan materi promosi untuk paket atau produk Anda, siap diunggah.",
    icon: "M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Zm0 9 4.5-4.5a1.5 1.5 0 0 1 2 0L15 16m-1.5-1.5 1-1a1.5 1.5 0 0 1 2 0L20 17M15 9.5h.01",
  },
  {
    title: "Pelatihan tim",
    desc: "Sesi pelatihan supaya admin dan CS Anda lancar memakai tools sehari-hari.",
    icon: "M17 20v-1a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v1m18 0v-1a4 4 0 0 0-3-3.9M14 4.1a4 4 0 0 1 0 7.8M14 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  },
];

export default function ServicesSection() {
  return (
    <section id="layanan" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <p className="text-sm font-semibold text-primary">Layanan pendampingan</p>
      <h2 className="mt-2 max-w-2xl text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
        Tidak perlu jago teknologi. Kami dampingi sampai tools benar-benar terpakai.
      </h2>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {services.map((s) => (
          <div key={s.title} className="rounded-2xl border border-border bg-muted p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-card text-primary">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={s.icon} />
              </svg>
            </div>
            <h3 className="mt-4 font-bold text-foreground">{s.title}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{s.desc}</p>
          </div>
        ))}
      </div>

      <div
        id="mitra"
        className="mt-10 flex flex-col items-start gap-5 rounded-2xl bg-brand p-6 text-white sm:p-8 md:flex-row md:items-center md:justify-between"
      >
        <div>
          <h3 className="text-xl font-bold sm:text-2xl">
            Punya tools digital atau AI? Gabung jadi mitra developer.
          </h3>
          <p className="mt-1.5 text-sm text-white/80">
            Tawarkan produk Anda ke travel umroh dan pelaku usaha yang ada di Majma.
          </p>
        </div>
        <a
          href={waLink("Assalamualaikum, saya developer dan ingin mendaftar jadi mitra di Majma Tools.")}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-lg bg-white px-5 py-3 text-sm font-bold text-brand-deep transition hover:bg-white/90"
        >
          Daftar Jadi Mitra
        </a>
      </div>
    </section>
  );
}
