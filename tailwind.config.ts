import type { Config } from "tailwindcss";

// Warna tematik diambil dari CSS variable (lihat app/globals.css) supaya bisa
// berganti antara dark (default) dan light. Format "r g b" agar modifier
// opacity seperti bg-primary/20 tetap jalan.
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Tematik (berubah sesuai mode)
        background: v("background"),
        foreground: v("foreground"),
        card: { DEFAULT: v("card"), foreground: v("foreground") },
        popover: { DEFAULT: v("card"), foreground: v("foreground") },
        primary: {
          DEFAULT: v("primary"), // tombol, link, harga
          dark: v("primary-hover"), // hover tombol
          foreground: v("primary-foreground"),
        },
        muted: { DEFAULT: v("muted"), foreground: v("muted-foreground") },
        secondary: { DEFAULT: v("muted"), foreground: v("foreground") },
        tint: v("tint"),
        accent: { DEFAULT: v("tint"), foreground: v("accent-foreground") },
        subtle: v("subtle"),
        border: v("border"),
        input: v("border"),
        ring: v("primary"),
        night: v("night"), // section gelap (hero, untuk travel)

        // Tetap (warna brand dari logo)
        ink: "#050D1A",
        bright: "#00C26F",
        brand: { DEFAULT: "#0B7A4B", deep: "#06663F" },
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
