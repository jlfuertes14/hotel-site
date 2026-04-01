import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Amenities | Chamen Resort",
  description: "Explore dining, wellness, and leisure amenities at Chamen Resort.",
};

const amenities = [
  {
    title: "Swimming Pool",
    description: "Multiple pool areas for families and groups, open from morning to evening.",
    icon: "pool",
    span: "md:col-span-2 md:row-span-1",
    bg: "bg-surface-container-lowest",
    textColor: "text-on-surface",
  },
  {
    title: "Event Venues",
    description: "Indoor and outdoor spaces for weddings, birthdays, and corporate gatherings.",
    icon: "celebration",
    span: "md:col-span-1 md:row-span-1",
    bg: "bg-primary",
    textColor: "text-on-primary",
  },
  {
    title: "Fresh Dining",
    description: "Local flavors and house specialties served fresh on-site.",
    icon: "restaurant",
    span: "md:col-span-1 md:row-span-1",
    bg: "bg-surface-container-highest",
    textColor: "text-on-surface",
  },
  {
    title: "Fitness Area",
    description: "A clean, easy-access fitness space to stay active during your stay.",
    icon: "fitness_center",
    span: "md:col-span-1 md:row-span-1",
    bg: "bg-secondary-container",
    textColor: "text-on-secondary-container",
  },
  {
    title: "Fish Pond",
    description: "A calm corner to feed colorful koi fish and unwind.",
    icon: "water",
    span: "md:col-span-1 md:row-span-1",
    bg: "bg-tertiary-container",
    textColor: "text-on-tertiary-container",
  },
  {
    title: "Weekend Bonfire",
    description: "Gather around evening fires with family and friends.",
    icon: "local_fire_department",
    span: "md:col-span-2 md:row-span-1",
    bg: "bg-surface-container",
    textColor: "text-on-surface",
  },
];

export default function AmenitiesPage() {
  return (
    <main className="bg-background text-on-surface transition-colors duration-500">
      <header className="relative h-[40vh] md:h-[50vh] flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/chamen/pool-evening-lights.jpg')" }}
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/20 via-black/30 to-black/70" />

        <div className="relative z-10 px-8 md:px-16 pb-10 md:pb-14 max-w-[1400px] mx-auto w-full">
          <p
            className="text-[10px] tracking-[0.4em] uppercase text-white/60 font-semibold mb-4"
            style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
          >
            Facilities
          </p>
          <h1
            className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white max-w-4xl leading-[0.95]"
            style={{
              fontFamily: "var(--font-manrope, 'Manrope'), sans-serif",
              textShadow: '0 4px 30px rgba(0,0,0,0.4)',
            }}
          >
            Amenities &
            <br />
            Experiences.
          </h1>
          <p
            className="mt-4 text-base text-white/65 max-w-2xl"
            style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
          >
            Curated facilities designed for both relaxation and celebration.
          </p>
        </div>
      </header>

      <section className="px-8 md:px-16 max-w-[1400px] mx-auto pt-16 md:pt-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {amenities.map((amenity) => (
            <article
              key={amenity.title}
              className={`${amenity.span} ${amenity.bg} ${amenity.textColor} p-8 md:p-12 flex flex-col justify-between min-h-[200px] md:min-h-[240px] transition-colors duration-500`}
            >
              <div className="space-y-4">
                <span className="material-symbols-outlined text-3xl md:text-4xl">
                  {amenity.icon}
                </span>
                <h2
                  className="text-xl md:text-2xl font-bold tracking-tighter uppercase"
                  style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
                >
                  {amenity.title}
                </h2>
              </div>
              <p
                className="text-sm max-w-xs mt-4 opacity-80"
                style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
              >
                {amenity.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-24 md:mt-32 px-8 md:px-16 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-8 relative overflow-hidden group">
            <div className="relative w-full h-[400px] md:h-[600px]">
              <Image
                src="/images/chamen/pool-upper-deck.jpg"
                alt="Pool upper deck"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="absolute bottom-0 left-0 bg-surface-container-lowest p-6 md:p-8 transition-colors duration-500">
              <h3
                className="text-xl font-bold tracking-tighter text-on-surface"
                style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
              >
                The Upper Deck
              </h3>
              <p
                className="text-[10px] tracking-widest uppercase text-primary font-bold mt-1"
                style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
              >
                Panoramic Pool View
              </p>
            </div>
          </div>
          <div className="md:col-span-4 bg-surface-container-low p-10 md:p-16 flex flex-col justify-end transition-colors duration-500">
            <p
              className="text-on-surface-variant text-sm leading-relaxed"
              style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
            >
              Every corner of Chamen Resort is designed to complement your experience — from the poolside deck to the event pavilion, each space invites you to unwind, celebrate, and create lasting memories.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
