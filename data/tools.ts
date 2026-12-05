// Katalog Majma Tools (contoh). Nama mitra & harga sengaja masih placeholder
// sampai ada mitra developer dan harga yang nyata. Ganti di sini saja.
export const toolCategories = [
  "Layanan Pelanggan",
  "Marketing & Konten",
  "Operasional",
  "Keuangan",
] as const;

export type ToolCategory = (typeof toolCategories)[number];

export type Tool = {
  id: string;
  name: string;
  category: ToolCategory;
  description: string;
  forTravel: boolean; // tampilkan badge "Cocok untuk travel umroh"
  partner: string;
  price: string; // per bulan
};

const PARTNER = "[Mitra Developer]";
const PRICE = "[HARGA]";

export const tools: Tool[] = [
  {
    id: "asisten-whatsapp",
    name: "Asisten WhatsApp 24 Jam",
    category: "Layanan Pelanggan",
    description:
      "Menjawab pertanyaan calon pelanggan secara otomatis kapan pun, lalu meneruskan yang serius ke tim Anda.",
    forTravel: true,
    partner: PARTNER,
    price: PRICE,
  },
  {
    id: "pengingat-pelunasan",
    name: "Pengingat Pelunasan Otomatis",
    category: "Keuangan",
    description:
      "Kirim pengingat cicilan dan pelunasan lewat WhatsApp sesuai jadwal, tanpa menagih satu per satu.",
    forTravel: true,
    partner: PARTNER,
    price: PRICE,
  },
  {
    id: "data-jamaah",
    name: "Manajemen Data Jamaah",
    category: "Operasional",
    description:
      "Satu tempat untuk data jamaah, status paspor & visa, dan pembagian kamar.",
    forTravel: true,
    partner: PARTNER,
    price: PRICE,
  },
  {
    id: "konten-promosi",
    name: "Generator Konten Promosi",
    category: "Marketing & Konten",
    description:
      "Buat caption, poster, dan jadwal posting promo produk atau paket dalam hitungan menit.",
    forTravel: true,
    partner: PARTNER,
    price: PRICE,
  },
  {
    id: "laporan-penjualan",
    name: "Laporan Penjualan Otomatis",
    category: "Keuangan",
    description:
      "Rekap penjualan harian dan bulanan dikirim otomatis ke email atau WhatsApp Anda.",
    forTravel: false,
    partner: PARTNER,
    price: PRICE,
  },
  {
    id: "notulen-rapat",
    name: "Notulen Rapat Otomatis",
    category: "Operasional",
    description:
      "Rekam rapat, lalu dapatkan ringkasan dan daftar tugas tanpa mencatat manual.",
    forTravel: false,
    partner: PARTNER,
    price: PRICE,
  },
];
