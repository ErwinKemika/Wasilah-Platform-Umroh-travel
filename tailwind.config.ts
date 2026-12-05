import type { Config } from "tailwindcss";

// Token warna Majma. Nama semantik lama (foreground, card, accent, dst.)
// dipertahankan sebagai alias supaya halaman lain tetap konsisten.
const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palet utama
        primary: {
          DEFAULT: "#0B7A4B", // tombol, link, harga
          dark: "#075C38", // hover
          foreground: "#FFFFFF",
        },
        bright: "#00C26F", // aksen di latar gelap saja
        ink: "#050D1A", // teks utama & section gelap
        background: "#FFFFFF",
        muted: { DEFAULT: "#F3F7F5", foreground: "#475569" },
        tint: "#E8F7EF",
        border: "#E2E8F0",
        subtle: "#64748B", // teks sekunder lebih lembut

        // Alias semantik
        foreground: "#050D1A",
        card: { DEFAULT: "#FFFFFF", foreground: "#050D1A" },
        popover: { DEFAULT: "#FFFFFF", foreground: "#050D1A" },
        secondary: { DEFAULT: "#F3F7F5", foreground: "#050D1A" },
        accent: { DEFAULT: "#E8F7EF", foreground: "#075C38" },
        input: "#E2E8F0",
        ring: "#0B7A4B",
        destructive: "#DC2626",
      },
      borderRadius: {
        lg: "8px",
        xl: "12px",
        "2xl": "16px",
        "3xl": "16px",
      },
      fontFamily: {
        sans: [
          "var(--font-jakarta)",
          "Plus Jakarta Sans",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
        wordmark: ["var(--font-inter)", "Inter", "ui-sans-serif", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
