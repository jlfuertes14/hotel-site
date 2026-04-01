"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

type HeroGeometricProps = {
  badge: string;
  title1: string;
  title2: string;
};

export function HeroGeometric({ badge, title1, title2 }: HeroGeometricProps) {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Full-color hero image — no grayscale */}
      <Image
        src="/images/chamen/resort-full-view-day.jpg"
        alt="Chamen Resort architectural view"
        fill
        className="object-cover transition-transform duration-[2s] hover:scale-105"
        priority
      />
      {/* Warm gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/50" />

      {/* Animated content */}
      <div className="relative z-10 text-center max-w-5xl px-6">
        <motion.span
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="block text-[10px] tracking-[0.5em] uppercase text-white/80 mb-8"
          style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
        >
          {badge}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-white text-5xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter leading-[0.9] mb-12"
          style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
        >
          {title1}
          <br />
          {title2}
        </motion.h1>

        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
          className="flex justify-center origin-top"
        >
          <div className="h-20 w-px bg-white/50" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.6, ease: "easeOut" }}
          className="mt-10"
        >
          <Link
            href="/contact"
            className="inline-block bg-primary text-on-primary px-10 py-4 uppercase text-xs font-bold tracking-widest hover:bg-primary-dim transition-all duration-300 active:opacity-80"
            style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
          >
            Reserve Your Stay
          </Link>
        </motion.div>
      </div>

      {/* Location tag */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 0.6, x: 0 }}
        transition={{ duration: 0.8, delay: 2, ease: "easeOut" }}
        className="absolute bottom-16 left-8 md:left-16"
      >
        <p
          className="text-[10px] tracking-widest uppercase text-white"
          style={{ writingMode: "vertical-rl", fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
        >
          Iponan, Cagayan de Oro City
        </p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 border border-white/40 flex items-start justify-center pt-1.5"
        >
          <div className="w-0.5 h-2 bg-white/60 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
