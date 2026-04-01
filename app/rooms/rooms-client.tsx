"use client";

import Image from "next/image";
import Link from "next/link";
import { ExperiencesCarousel, Experience } from "@/components/experiences-carousel";

const rooms = [
  {
    name: "Suite Room",
    details: "Good for 2 guests with complimentary breakfast and pool access.",
    price: "PHP 7,800",
    image: "/images/chamen/room-suite-lounge.jpg",
    tags: ["Complimentary Breakfast", "Pool Access"],
  },
  {
    name: "Deluxe Room",
    details: "Comfortable room setup for couples or short relaxing stays.",
    price: "PHP 4,800",
    image: "/images/chamen/room-double-queen.jpg",
    tags: ["Couples", "City View"],
  },
  {
    name: "Barkadahan Room",
    details: "Group-friendly accommodation for up to 6 guests.",
    price: "PHP 6,000",
    image: "/images/chamen/room-barkada-bunks-01.jpg",
    tags: ["Group Friendly", "Up to 6 Guests"],
  },
];

const experiences: Experience[] = [
  {
    id: "pool-day",
    title: "Pool Day Swim",
    description:
      "Full-day pool access with lounge areas, perfect for families and groups seeking to cool off.",
    imageSrc: "/images/chamen/pool-main-facade-day.jpg",
    icon: "pool",
    highlight: true,
  },
  {
    id: "floating-tray",
    title: "Floating Tray Experience",
    description:
      "Enjoy a curated breakfast or snack tray floating on the pool — a photogenic resort signature.",
    imageSrc: "/images/chamen/pool-floating-tray.jpg",
    icon: "brunch_dining",
  },
  {
    id: "pool-party",
    title: "Pool Parties",
    description:
      "Night pool parties with music, lights, and a vibrant crowd. Perfect for celebrations.",
    imageSrc: "/images/chamen/pool-party-night.jpg",
    icon: "nightlife",
    highlight: true,
  },
  {
    id: "events-venue",
    title: "Event Hosting",
    description:
      "Indoor and outdoor venues for weddings, birthdays, corporate events, and receptions.",
    imageSrc: "/images/chamen/event-reception-hall.jpg",
    icon: "celebration",
  },
  {
    id: "upper-deck",
    title: "Upper Deck Lounge",
    description:
      "An elevated pool-side deck with panoramic views — ideal for sunset drinks and relaxation.",
    imageSrc: "/images/chamen/pool-upper-deck.jpg",
    icon: "deck",
  },
  {
    id: "evening-ambiance",
    title: "Evening Lights",
    description:
      "Watch the resort transform at dusk as warm lighting creates a magical poolside ambiance.",
    imageSrc: "/images/chamen/pool-evening-lights.jpg",
    icon: "wb_twilight",
  },
  {
    id: "courtyard",
    title: "Garden Courtyard",
    description:
      "Wander through lush greenery and discover quiet corners throughout the resort grounds.",
    imageSrc: "/images/chamen/courtyard-stairway.jpg",
    icon: "yard",
  },
];

export default function RoomsClient() {
  return (
    <main className="bg-background text-on-surface transition-colors duration-500">
      <header className="relative h-[40vh] md:h-[50vh] flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/chamen/room-garden-wing.jpg')" }}
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/20 via-black/30 to-black/70" />

        <div className="relative z-10 px-8 md:px-16 pb-10 md:pb-14 max-w-[1400px] mx-auto w-full">
          <p
            className="text-[10px] tracking-[0.4em] uppercase text-white/60 font-semibold mb-4"
            style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
          >
            The Collection
          </p>
          <h1
            className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white max-w-4xl leading-[0.95]"
            style={{
              fontFamily: "var(--font-manrope, 'Manrope'), sans-serif",
              textShadow: '0 4px 30px rgba(0,0,0,0.4)',
            }}
          >
            Comfortable Stays.
            <br />
            Living Spaces.
          </h1>
        </div>
      </header>

      <section className="px-8 md:px-16 space-y-24 md:space-y-32 max-w-[1400px] mx-auto pt-16 md:pt-24 pb-20">
        {/* Featured Room */}
        <div className="grid grid-cols-12 gap-0 group">
          <div className="col-span-12 md:col-span-8 overflow-hidden monolith-image-hover relative">
            <div className="relative w-full h-[400px] md:h-[600px]">
              <Image
                src={rooms[0].image}
                alt={rooms[0].name}
                fill
                className="object-cover transition-all duration-700 ease-in-out"
              />
            </div>
            <div className="absolute bottom-0 left-0 bg-surface-container-lowest p-6 md:p-10 pr-12 md:pr-16 transition-colors duration-500">
              <h2
                className="text-2xl md:text-3xl font-bold tracking-tighter text-on-surface mb-3"
                style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
              >
                {rooms[0].name}
              </h2>
              <div className="flex items-center gap-6">
                {rooms[0].tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] tracking-widest uppercase text-primary font-bold"
                    style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="col-span-12 md:col-span-4 bg-surface-container-low p-10 md:p-16 flex flex-col justify-end transition-colors duration-500">
            <p
              className="text-on-surface-variant text-sm leading-relaxed mb-8"
              style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
            >
              {rooms[0].details}
            </p>
            <p
              className="text-2xl font-bold tracking-tighter text-on-surface mb-8"
              style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
            >
              {rooms[0].price}
              <span className="text-xs text-on-surface-variant ml-2 font-normal tracking-widest uppercase">
                / night
              </span>
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-4 text-xs font-bold tracking-widest uppercase text-primary group-hover:gap-6 transition-all duration-300"
              style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
            >
              Book Now →
            </Link>
          </div>
        </div>

        {/* Other Rooms */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {rooms.slice(1).map((room, i) => (
            <div
              key={room.name}
              className={`flex flex-col space-y-6 ${i === 1 ? "md:pt-20" : ""}`}
            >
              <div className="overflow-hidden monolith-image-hover aspect-4/5 relative">
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  className="object-cover transition-all duration-700 ease-in-out"
                />
                <div className="absolute bottom-0 left-0 bg-surface-container-lowest p-5 transition-colors duration-500">
                  <h3
                    className="text-xl font-bold tracking-tighter text-on-surface"
                    style={{
                      fontFamily: "var(--font-manrope, 'Manrope'), sans-serif",
                    }}
                  >
                    {room.name}
                  </h3>
                </div>
              </div>
              <div className="flex justify-between items-start pt-2">
                <p
                  className="text-xs text-on-surface-variant max-w-[280px] leading-loose"
                  style={{
                    fontFamily: "var(--font-inter, 'Inter'), sans-serif",
                  }}
                >
                  {room.details}
                </p>
                <div className="text-right">
                  <p
                    className="text-lg font-bold tracking-tighter text-on-surface"
                    style={{
                      fontFamily: "var(--font-manrope, 'Manrope'), sans-serif",
                    }}
                  >
                    {room.price}
                  </p>
                  <Link
                    href="/contact"
                    className="text-[10px] tracking-[0.2em] uppercase font-bold border-b border-primary text-primary pb-1 mt-2 inline-block"
                    style={{
                      fontFamily: "var(--font-inter, 'Inter'), sans-serif",
                    }}
                  >
                    Book
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Full-width Banner */}
        <div
          className="relative w-full h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden -mx-8 md:-mx-16"
          style={{ width: "calc(100% + 4rem)" }}
        >
          <Image
            src="/images/chamen/pool-main-facade-day.jpg"
            alt="Chamen Resort pool facade"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 text-center space-y-5">
            <span
              className="text-[10px] tracking-[0.5em] uppercase text-white/80"
              style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
            >
              The Resort Experience
            </span>
            <h2
              className="text-4xl md:text-5xl font-bold tracking-tighter text-white"
              style={{
                fontFamily: "var(--font-manrope, 'Manrope'), sans-serif",
              }}
            >
              Your Home Away From Home
            </h2>
            <Link
              href="/contact"
              className="inline-block bg-primary text-on-primary px-8 md:px-10 py-4 text-xs font-bold tracking-widest uppercase hover:bg-primary-dim transition-all"
              style={{
                fontFamily: "var(--font-manrope, 'Manrope'), sans-serif",
              }}
            >
              Reserve Now
            </Link>
          </div>
        </div>
      </section>

      {/* ── Activities & Experiences Carousel ── */}
      <section className="mt-24 md:mt-32 px-8 md:px-16 max-w-[1400px] mx-auto">
        <ExperiencesCarousel
          experiences={experiences}
          title="Activities & Experiences"
          subtitle="Curated moments that define your stay at Chamen Resort"
        />
      </section>

      {/* Closing quote */}
      <section className="py-24 md:py-32 flex flex-col items-center max-w-[1400px] mx-auto">
        <div className="w-px h-24 md:h-32 bg-outline-variant mb-10" />
        <p
          className="text-xl md:text-2xl tracking-tighter italic text-on-surface-variant mb-8 text-center"
          style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
        >
          The space is the experience.
        </p>
        <Link
          href="/contact"
          className="text-xs tracking-[0.3em] uppercase border border-primary text-primary px-10 py-5 hover:bg-primary hover:text-on-primary transition-all duration-300"
          style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
        >
          Request Booking
        </Link>
      </section>
    </main>
  );
}
