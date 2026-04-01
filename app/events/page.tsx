import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Events | Chamen Resort",
  description: "Plan weddings, social occasions, and private celebrations at Chamen Resort.",
};

const eventSpaces = [
  {
    name: "Coastline Pavilion",
    capacity: "Up to 80 guests",
    details: "Ideal for wedding ceremonies, receptions, and sunset gatherings.",
    image: "/images/chamen/event-reception-hall.jpg",
  },
  {
    name: "Harbor Room",
    capacity: "Up to 40 guests",
    details: "Best for workshops, executive off-sites, and private dinners.",
    image: "/images/chamen/event-catering-setup.jpg",
  },
  {
    name: "Sky Deck",
    capacity: "Up to 30 guests",
    details: "Perfect for cocktail socials, pre-wedding dinners, and launches.",
    image: "/images/chamen/event-birthday-party.jpg",
  },
];

export default function EventsPage() {
  return (
    <main className="bg-background text-on-surface transition-colors duration-500">
      <header className="relative h-[40vh] md:h-[50vh] flex items-end overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/chamen/event-preview-night.jpg')" }}
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/20 via-black/30 to-black/70" />

        <div className="relative z-10 px-8 md:px-16 pb-10 md:pb-14 max-w-[1400px] mx-auto w-full">
          <p
            className="text-[10px] tracking-[0.4em] uppercase text-white/60 font-semibold mb-4"
            style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
          >
            Celebrations
          </p>
          <h1
            className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white max-w-4xl leading-[0.95]"
            style={{
              fontFamily: "var(--font-manrope, 'Manrope'), sans-serif",
              textShadow: '0 4px 30px rgba(0,0,0,0.4)',
            }}
          >
            Weddings &
            <br />
            Events.
          </h1>
          <p
            className="mt-4 text-base text-white/65 max-w-2xl"
            style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
          >
            From destination weddings to intimate gatherings, our team helps you
            design a seamless and memorable event.
          </p>
        </div>
      </header>

      <section className="px-8 md:px-16 max-w-[1400px] mx-auto space-y-6 pt-16 md:pt-24 pb-20">
        {eventSpaces.map((space, index) => (
          <div
            key={space.name}
            className={`grid grid-cols-1 md:grid-cols-12 gap-0 group ${
              index % 2 === 1 ? "md:direction-rtl" : ""
            }`}
          >
            <div
              className={`${
                index % 2 === 0 ? "md:col-span-7" : "md:col-span-7 md:col-start-6"
              } relative overflow-hidden`}
            >
              <div className="relative w-full h-[300px] md:h-[450px]">
                <Image
                  src={space.image}
                  alt={space.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute bottom-0 left-0 bg-surface-container-lowest p-5 md:p-8 transition-colors duration-500">
                <h2
                  className="text-xl md:text-2xl font-bold tracking-tighter text-on-surface"
                  style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
                >
                  {space.name}
                </h2>
              </div>
            </div>
            <div
              className={`${
                index % 2 === 0 ? "md:col-span-5" : "md:col-span-5 md:col-start-1 md:row-start-1"
              } bg-surface-container-low p-8 md:p-14 flex flex-col justify-end transition-colors duration-500`}
            >
              <span
                className="inline-block bg-secondary-container text-on-secondary-container px-4 py-1.5 text-[10px] tracking-[0.2em] font-bold uppercase mb-6 w-fit transition-colors duration-500"
                style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
              >
                {space.capacity}
              </span>
              <p
                className="text-sm text-on-surface-variant leading-relaxed mb-8"
                style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
              >
                {space.details}
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 text-xs font-bold tracking-widest uppercase text-primary group-hover:gap-5 transition-all duration-300"
                style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
              >
                Inquire →
              </Link>
            </div>
          </div>
        ))}
      </section>

      <section className="mt-20 md:mt-32 mx-8 md:mx-16 max-w-[1400px] lg:mx-auto">
        <div className="bg-primary text-on-primary p-10 md:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 transition-colors duration-500">
          <div>
            <p
              className="text-[10px] tracking-[0.3em] uppercase opacity-70 mb-3"
              style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
            >
              Event Planning Desk
            </p>
            <h3
              className="text-2xl md:text-3xl font-bold tracking-tighter"
              style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
            >
              Tell us your date, guest count,
              <br className="hidden md:block" />
              and event style.
            </h3>
          </div>
          <Link
            href="/contact"
            className="bg-inverse-surface text-surface px-10 py-5 text-xs font-bold tracking-widest uppercase hover:opacity-90 transition-all shrink-0"
            style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
          >
            Request Proposal
          </Link>
        </div>
      </section>
    </main>
  );
}
