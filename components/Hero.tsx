"use client";

import { MotionConfig, type Variants } from "framer-motion";
import AnimatedGroup from "@/components/AnimatedGroup";
import HeroSearch, { type SearchFilters } from "@/components/HeroSearch";
import { LogoIcon } from "@/components/Logo";

const reveal: { item: Variants } = {
  item: {
    hidden: { opacity: 0, filter: "blur(10px)", y: 12 },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: { type: "spring", bounce: 0.25, duration: 1.2 },
    },
  },
};

export default function Hero({
  filters,
  onChange,
  onSearch,
}: {
  filters: SearchFilters;
  onChange: (next: SearchFilters) => void;
  onSearch: () => void;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden bg-night text-white">
        {/* ornamen logo besar, hanya dekorasi */}
        <LogoIcon className="pointer-events-none absolute -right-16 top-6 hidden h-[26rem] w-[26rem] opacity-[0.07] lg:block" />

        <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-20">
          <AnimatedGroup variants={reveal}>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/90">
              <svg viewBox="0 0 20 20" className="h-4 w-4 text-bright" fill="currentColor" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M10 1.5 3 4.5v5c0 4.2 2.9 7.6 7 9 4.1-1.4 7-4.8 7-9v-5l-7-3Zm3.7 6.2a1 1 0 0 0-1.4-1.4L9 9.6 7.7 8.3a1 1 0 0 0-1.4 1.4l2 2a1 1 0 0 0 1.4 0l4-4Z"
                  clipRule="evenodd"
                />
              </svg>
              Semua travel berizin resmi Kemenag
            </p>
            <h1 className="max-w-3xl text-balance text-[2rem] font-extrabold leading-[1.15] tracking-tight sm:text-5xl">
              Cari travel umroh sesuai kota dan tanggal keberangkatan Anda.
            </h1>
            <p className="mt-5 max-w-2xl text-pretty text-base text-white/75 sm:text-lg">
              Bandingkan harga, jadwal, hotel, dan maskapai dari travel
              terverifikasi dalam satu tempat, lalu pilih yang paling cocok
              untuk Anda dan keluarga.
            </p>
          </AnimatedGroup>

          <AnimatedGroup
            variants={{
              container: {
                visible: { transition: { delayChildren: 0.4 } },
              },
              ...reveal,
            }}
          >
            <HeroSearch value={filters} onChange={onChange} onSubmit={onSearch} />
          </AnimatedGroup>
        </div>
      </section>
    </MotionConfig>
  );
}
