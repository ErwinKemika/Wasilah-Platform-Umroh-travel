# Majma

Tempat bertemunya jamaah, travel, dan bisnis yang tumbuh.

- **Inti (B2C):** marketplace umroh & haji. Calon jamaah mencari travel sesuai kota dan tanggal keberangkatan, dari travel berizin resmi Kemenag.
- **Majma Tools:** katalog tools & jasa digital dari mitra developer untuk owner travel dan bisnis umum, plus layanan pendampingan.

Stack: Next.js 14 (App Router) · TypeScript · Tailwind CSS · Plus Jakarta Sans (teks) + Inter 800 (wordmark).
Token warna ada di `tailwind.config.ts` (`primary`, `primary-dark`, `bright`, `ink`, `muted`, `tint`, `border`, `subtle`). Logo: `components/Logo.tsx`, favicon: `app/icon.svg`.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start   # mode produksi
```

## Alur yang sudah jalan (prototipe)

| Halaman | Isi |
|---|---|
| `/` | Hero + pencarian (jenis, bulan, kota) yang langsung menyaring daftar paket, poin kepercayaan, **Majma Tools** (filter kategori), section untuk owner travel + mockup dashboard, **Kalkulator Tabungan Umroh**, FAQ, layanan pendampingan + ajakan jadi mitra developer |
| `/paket` | Daftar paket + filter (jenis, bulan, kota embarkasi, budget, bintang hotel) + sort — data via API |
| `/paket/[slug]` | Detail: itinerary per hari, hotel + jarak ke masjid, fasilitas, termasuk/tidak termasuk, syarat dokumen, kebijakan pembayaran, kotak booking (pilih kamar + jumlah jamaah) |
| `/paket/[slug]/daftar` | Form pendaftaran 3 langkah: kontak → data jamaah → ringkasan & metode pembayaran (DP / lunas) |
| `/konfirmasi?code=` | Halaman sukses + kode pendaftaran + langkah selanjutnya |
| `/masuk` | Placeholder: akun jamaah & dashboard travel segera hadir |

## API (dummy, in-memory)

- `GET /api/packages` — list + filter (`type`, `month`, `embarkasi`, `maxPrice`, `stars`, `q`, `sort`)
- `GET /api/packages/[id]` — detail satu paket (id atau slug)
- `POST /api/pendaftaran` — buat pendaftaran, balik `code`
- `GET /api/pendaftaran/[code]` — ambil pendaftaran

> Data pendaftaran disimpan di memori server (`globalThis`) — hilang saat server restart. Untuk produksi, ganti dengan database.

## Struktur

- `data/` — `packages.ts` (10 paket), `tools.ts` (katalog Majma Tools; nama mitra & harga masih placeholder), `faq.ts`
- `components/` — `SiteHeader/Footer`, `PackageCard`, `PackageBrowser` (filter), `BookingBox`, `RegistrationForm`, `SavingsCalculator`, `Hero` + `HeroSearch` + `HomeMarketplace` (filter langsung), `ToolsCatalog`, `ForTravelSection`, `ServicesSection`, `Faq`, `Logo`, `WhatsAppButton`, `ConfirmationView`
- `lib/` — `format.ts` (Rupiah, tanggal), `bookings.ts` (store in-memory), `contact.ts` (link WhatsApp)

## Belum dikerjakan (untuk iterasi berikutnya)

Login & "Pesanan Saya", upload dokumen jamaah, compare paket, halaman panduan/artikel, database + pembayaran nyata, dashboard travel, halaman detail & aktivasi Majma Tools, alur pendaftaran mitra developer.
