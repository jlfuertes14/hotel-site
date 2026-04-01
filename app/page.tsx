"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import ScrollExpandMedia from "@/components/blocks/scroll-expansion-hero";
import { ExperiencesCarousel, Experience } from "@/components/experiences-carousel";

const features = [
  {
    label: "01 / Poolside",
    text: "An inviting pool setting perfect for leisurely dips and evening gatherings under warm lights.",
  },
  {
    label: "02 / Space",
    text: "Event-ready venues and open-air areas designed for celebrations of every kind.",
  },
];

const activities: Experience[] = [
  {
    id: "fish-pond",
    title: "Fish Pond",
    description: "Feed colorful koi and enjoy a calm corner of the resort grounds.",
    imageSrc: "/images/chamen/resort-entrance-walkway.jpg",
    icon: "water",
  },
  {
    id: "wellness",
    title: "Wellness & Gym Center",
    description: "Stay active while on vacation in a clean, easy-access fitness area.",
    imageSrc: "/images/chamen/pool-upper-deck.jpg",
    icon: "fitness_center",
  },
  {
    id: "bonfire",
    title: "Weekend Bonfire",
    description: "Gather with family and friends for evening lights and warm moments.",
    imageSrc: "/images/chamen/pool-party-night.jpg",
    icon: "local_fire_department",
    highlight: true,
  },
  {
    id: "seafood",
    title: "Seafood Platter",
    description: "Taste house specialties and local flavors served fresh at the resort.",
    imageSrc: "/images/chamen/event-catering-setup.jpg",
    icon: "restaurant",
  },
  {
    id: "pool-day",
    title: "Pool Day Swim",
    description: "Full-day pool access with lounge areas, perfect for families and groups.",
    imageSrc: "/images/chamen/pool-main-facade-day.jpg",
    icon: "pool",
    highlight: true,
  },
  {
    id: "floating-tray",
    title: "Floating Tray Experience",
    description: "A curated breakfast or snack tray floating on the pool — a resort signature.",
    imageSrc: "/images/chamen/pool-floating-tray.jpg",
    icon: "brunch_dining",
  },
  {
    id: "events",
    title: "Event Hosting",
    description: "Venues for weddings, birthdays, corporate events, and receptions.",
    imageSrc: "/images/chamen/event-reception-hall.jpg",
    icon: "celebration",
  },
];

/* Animation presets */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function Home() {
  return (
    <main>
      {/* HERO — Scroll-to-Expand Immersive Experience */}
      <ScrollExpandMedia
        mediaType="image"
        mediaSrc="/images/chamen/resort-full-view-day.jpg"
        bgImageSrc="/images/chamen/pool-night-view.jpg"
        title="Chamen Resort"
        date="Iponan, Cagayan de Oro"
        scrollToExpand="Scroll to Explore"
        textBlend={false}
      >
        {/* Content revealed after full expansion */}
        <div className="max-w-3xl mx-auto text-center space-y-8 py-10">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="block text-[10px] tracking-[0.5em] uppercase text-on-surface-variant"
            style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
          >
            Find Serenity
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-3xl md:text-5xl font-extrabold tracking-tighter text-on-surface"
            style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
          >
            A City-Accessible Getaway
            <br />
            Defined by <span className="text-primary">Calm.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="text-base md:text-lg text-on-surface-variant leading-relaxed"
            style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
          >
            Just 15–20 minutes from Cagayan de Oro city proper. Enjoy serene pool settings,
            comfortable stays, and event-ready spaces.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            <Link
              href="/contact"
              className="inline-block bg-primary text-on-primary px-12 md:px-16 py-5 md:py-6 tracking-[0.3em] uppercase text-sm font-bold hover:bg-primary-dim transition-all duration-500 transform hover:-translate-y-1"
              style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
            >
              Reserve Your Stay
            </Link>
          </motion.div>
        </div>
      </ScrollExpandMedia>

      {/* INTRODUCTION — Asymmetric grid with warm surface */}
      <motion.section
        className="py-32 md:py-52 px-6 md:px-16 bg-surface transition-colors duration-500"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={stagger}
      >
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 items-start">
          <motion.div className="md:col-span-5" variants={fadeUp} transition={{ duration: 0.8 }}>
            <h2
              className="text-4xl md:text-6xl font-extrabold tracking-tighter leading-none text-on-surface"
              style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
            >
              A City-Accessible
              <br />
              Getaway Defined
              <br />
              by <span className="text-primary">Calm.</span>
            </h2>
          </motion.div>
          <motion.div
            className="md:col-span-5 md:col-start-7 pt-4"
            variants={fadeUp}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p
              className="text-lg md:text-xl leading-relaxed text-on-surface-variant mb-12"
              style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
            >
              Chamen Resort is not just a destination. It is a pause from the
              everyday. Just 15–20 minutes from Cagayan de Oro city proper,
              enjoy serene pool settings, comfortable stays, and event-ready spaces.
            </p>
            <motion.div
              className="grid grid-cols-2 gap-8"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {features.map((feature) => (
                <motion.div
                  key={feature.label}
                  className="space-y-4"
                  variants={fadeUp}
                  transition={{ duration: 0.6 }}
                >
                  <span
                    className="block text-[10px] tracking-widest uppercase text-primary font-bold"
                    style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
                  >
                    {feature.label}
                  </span>
                  <p className="text-sm text-on-surface-variant" style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}>
                    {feature.text}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.section>


      {/* BENTO FEATURE GRID — Warmer palette */}
      <section className="py-24 md:py-32 px-6 md:px-16 bg-surface-container-low transition-colors duration-500">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 md:min-h-[800px]"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
          >
            {/* Feature Card 1 */}
            <motion.div
              className="md:col-span-2 md:row-span-1 bg-surface-container-lowest p-10 md:p-16 flex flex-col justify-between transition-colors duration-500"
              variants={fadeUp}
              transition={{ duration: 0.7 }}
            >
              <div className="space-y-4">
                <h4
                  className="text-2xl md:text-3xl font-bold tracking-tighter uppercase text-on-surface"
                  style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
                >
                  Comfortable
                  <br />
                  Accommodations
                </h4>
              </div>
              <p className="text-sm text-on-surface-variant max-w-xs mt-6" style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}>
                Choose from suites, deluxe rooms, and group-friendly barkada stays — all designed for rest and relaxation.
              </p>
            </motion.div>

            {/* Large Image Card */}
            <motion.div
              className="md:col-span-2 md:row-span-2 relative overflow-hidden group"
              variants={fadeIn}
              transition={{ duration: 1 }}
            >
              <Image
                src="/images/chamen/event-preview-night.jpg"
                alt="Resort event venue at night"
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/5 transition-colors duration-500" />
            </motion.div>

            {/* Feature Card 2 — Primary gold */}
            <motion.div
              className="md:col-span-1 md:row-span-1 bg-primary text-on-primary p-8 md:p-12 flex flex-col justify-between transition-colors duration-500"
              variants={fadeUp}
              transition={{ duration: 0.7, delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <h4
                className="text-xl font-bold tracking-tighter uppercase"
                style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
              >
                Pool &amp; Leisure
              </h4>
              <p className="text-xs opacity-90 mt-4" style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}>
                Multiple pool areas for families and groups.
              </p>
            </motion.div>

            {/* Feature Card 3 */}
            <motion.div
              className="md:col-span-1 md:row-span-1 bg-secondary-container p-8 md:p-12 flex flex-col justify-between transition-colors duration-500"
              variants={fadeUp}
              transition={{ duration: 0.7, delay: 0.3 }}
              whileHover={{ scale: 1.02 }}
            >
              <h4
                className="text-xl font-bold tracking-tighter uppercase text-on-secondary-container"
                style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
              >
                Events &amp; Dining
              </h4>
              <p className="text-xs text-on-secondary-container/80 mt-4" style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}>
                Venues for weddings, birthdays, and gathering occasions.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ACTIVITIES — Carousel */}
      <section className="py-24 md:py-32 px-6 md:px-16 bg-surface transition-colors duration-500">
        <div className="max-w-[1400px] mx-auto">
          <ExperiencesCarousel
            experiences={activities}
            title="Activities & Experiences"
            subtitle="Plan your stay with curated resort moments"
          />
        </div>
      </section>

      {/* PARALLAX IMAGE BREAK */}
      <section className="relative h-[500px] md:h-[600px] w-full overflow-hidden">
        <Image
          src="/images/chamen/pool-main-facade-day.jpg"
          alt="Chamen Resort pool facade"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="text-center space-y-5 px-6">
            <span
              className="text-[10px] tracking-[0.5em] uppercase text-white/80"
              style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
            >
              The Resort Experience
            </span>
            <h2
              className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white"
              style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
            >
              Unwind &amp; Enjoy
            </h2>
          </div>
        </motion.div>
      </section>

      {/* CTA — Dramatic whitespace */}
      <motion.section
        className="py-40 md:py-52 px-6 md:px-16 bg-surface text-center transition-colors duration-500"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={stagger}
      >
        <div className="max-w-3xl mx-auto space-y-12">
          <motion.h2
            variants={fadeUp}
            transition={{ duration: 0.9 }}
            className="text-4xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-none text-on-surface"
            style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
          >
            Return to
            <br />
            <span className="text-primary">Calm.</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg text-on-surface-variant"
            style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
          >
            A quick 15–20 minute drive from the city proper. Book your stay at Chamen Resort and unwind.
          </motion.p>
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="pt-8"
          >
            <Link
              href="/contact"
              className="inline-block bg-primary text-on-primary px-12 md:px-16 py-5 md:py-6 tracking-[0.3em] uppercase text-sm font-bold hover:bg-primary-dim transition-all duration-500 transform hover:-translate-y-1"
              style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
            >
              Reserve Your Stay
            </Link>
          </motion.div>
        </div>
      </motion.section>
    </main>
  );
}
