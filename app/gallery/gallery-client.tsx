"use client";

import { ExpandableGallery, GalleryImage } from "@/components/gallery-animation";
import { motion } from "framer-motion";

/* ── Image categories ── */

const resortImages: GalleryImage[] = [
  { src: "/images/chamen/resort-entrance-walkway.jpg", title: "Resort Entrance Walkway" },
  { src: "/images/chamen/resort-full-view-day.jpg", title: "Resort Full View" },
  { src: "/images/chamen/courtyard-stairway.jpg", title: "Courtyard Stairway" },
  { src: "/images/chamen/pool-main-facade-day.jpg", title: "Main Facade" },
];

const poolImages: GalleryImage[] = [
  { src: "/images/chamen/pool-evening-lights.jpg", title: "Pool Evening Lights" },
  { src: "/images/chamen/pool-night-view.jpg", title: "Night View" },
  { src: "/images/chamen/pool-floating-tray.jpg", title: "Floating Tray Experience" },
  { src: "/images/chamen/pool-upper-deck.jpg", title: "Upper Deck" },
  { src: "/images/chamen/pool-party-crowd.jpg", title: "Pool Party" },
  { src: "/images/chamen/pool-party-night.jpg", title: "Party Night" },
];

const eventImages: GalleryImage[] = [
  { src: "/images/chamen/event-birthday-party.jpg", title: "Birthday Setup" },
  { src: "/images/chamen/event-catering-setup.jpg", title: "Catering Setup" },
  { src: "/images/chamen/event-preview-night.jpg", title: "Preview Night" },
  { src: "/images/chamen/event-reception-hall.jpg", title: "Reception Hall" },
];

const roomImages: GalleryImage[] = [
  { src: "/images/chamen/room-double-queen.jpg", title: "Double Queen Room" },
  { src: "/images/chamen/room-suite-lounge.jpg", title: "Suite Lounge" },
  { src: "/images/chamen/room-barkada-bunks-01.jpg", title: "Barkada Bunks" },
  { src: "/images/chamen/room-garden-wing.jpg", title: "Garden Wing" },
];

const categories = [
  {
    label: "Grounds & Architecture",
    description: "A first look at the grounds, walkways, and architecture that welcome every guest.",
    images: resortImages,
    height: "h-72 md:h-[480px]",
  },
  {
    label: "The Pool",
    description: "Day swims, night dips, and everything in between.",
    images: poolImages,
    height: "h-72 md:h-[440px]",
  },
  {
    label: "Events",
    description: "From intimate birthdays to grand receptions — every celebration finds its stage.",
    images: eventImages,
    height: "h-72 md:h-[440px]",
  },
  {
    label: "Accommodation",
    description: "Comfortable, well-appointed rooms designed for rest.",
    images: roomImages,
    height: "h-72 md:h-[440px]",
  },
];

/* ── Animation variants ── */

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: "easeOut" as const },
  }),
};

export default function GalleryClient() {
  return (
    <main className="bg-background text-on-surface transition-colors duration-500">
      {/* ── Cinematic Page Header ── */}
      <header className="relative h-[50vh] md:h-[60vh] flex items-end overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/chamen/courtyard-stairway.jpg')" }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-linear-to-b from-black/20 via-black/30 to-black/70" />

        <div className="relative z-10 px-8 md:px-16 pb-12 md:pb-16 max-w-[1400px] mx-auto w-full">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-[10px] tracking-[0.4em] uppercase text-white/60 font-semibold mb-4"
            style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
          >
            Visual Archive
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tighter text-white max-w-4xl leading-[0.95]"
            style={{
              fontFamily: "var(--font-manrope, 'Manrope'), sans-serif",
              textShadow: '0 4px 30px rgba(0,0,0,0.4)',
            }}
          >
            The Resort.
            <br />
            In Frames.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-5 text-base md:text-lg text-white/70 max-w-2xl"
            style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
          >
            Explore the spaces, moments, and textures that define Chamen Resort.
            Hover to reveal, click to enlarge.
          </motion.p>
        </div>
      </header>

      {/* ── Gallery Categories ── */}
      <div className="space-y-20 md:space-y-28 pt-20 md:pt-28 pb-24">
        {categories.map((cat, i) => (
          <motion.section
            key={cat.label}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeUp}
            className="max-w-[1400px] mx-auto"
          >
            {/* Section header */}
            <div className="px-8 md:px-16 mb-6">
              <p
                className="text-xs tracking-[0.3em] uppercase text-primary font-bold mb-2"
                style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
              >
                0{i + 1}
              </p>
              <h2
                className="text-3xl md:text-5xl font-extrabold tracking-tighter text-on-surface leading-[0.95]"
                style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
              >
                {cat.label}
              </h2>
              <p
                className="mt-2 text-sm md:text-base text-on-surface-variant max-w-xl"
                style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
              >
                {cat.description}
              </p>
            </div>

            {/* Animated gallery strip */}
            <div className="px-4 md:px-16">
              <ExpandableGallery
                images={cat.images}
                height={cat.height}
                className="w-full"
              />
            </div>
          </motion.section>
        ))}
      </div>
    </main>
  );
}
