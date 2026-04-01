import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Promotions | Chamen Resort",
  description: "Explore seasonal packages, stay credits, and exclusive offers at Chamen Resort.",
};

const offers = [
  {
    title: "Island Escape Bundle",
    text: "2-night stay, breakfast for two, and shared island-day tour.",
    tag: "From ₱4,400",
    label: "01",
  },
  {
    title: "Wellness Weekend",
    text: "Suite upgrade, 60-minute spa ritual, and late check-out.",
    tag: "From ₱5,200",
    label: "02",
  },
  {
    title: "Celebrate Together",
    text: "Group booking perks for birthdays, reunions, and intimate events.",
    tag: "Save up to 15%",
    label: "03",
  },
];

export default function PromotionsPage() {
  return (
    <main className="bg-background text-on-surface pt-32 pb-20 transition-colors duration-500">
      <header className="px-8 md:px-16 mb-16 md:mb-24 max-w-[1400px] mx-auto">
        <p
          className="text-xs tracking-[0.3em] uppercase text-primary font-bold mb-4"
          style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
        >
          Limited Offers
        </p>
        <h1
          className="text-5xl md:text-7xl font-extrabold tracking-tighter text-on-surface max-w-4xl leading-[0.95]"
          style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
        >
          Promotions.
        </h1>
        <p
          className="mt-6 text-lg text-on-surface-variant max-w-2xl"
          style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
        >
          Crafted experiences for travelers who want more from every stay.
        </p>
      </header>

      <section className="px-8 md:px-16 max-w-[1400px] mx-auto">
        <div className="grid gap-6 md:grid-cols-3">
          {offers.map((offer) => (
            <article
              key={offer.title}
              className="bg-surface-container-lowest p-8 md:p-10 flex flex-col justify-between min-h-[360px] group hover:bg-surface-container-low transition-colors duration-500"
            >
              <div>
                <span
                  className="block text-[10px] tracking-widest uppercase text-primary font-bold mb-8"
                  style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
                >
                  {offer.label} / Special Offer
                </span>
                <h2
                  className="text-2xl md:text-3xl font-bold tracking-tighter text-on-surface mb-4"
                  style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
                >
                  {offer.title}
                </h2>
                <p
                  className="text-sm text-on-surface-variant leading-relaxed"
                  style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
                >
                  {offer.text}
                </p>
              </div>

              <div className="mt-8 flex items-end justify-between">
                <span
                  className="inline-block bg-secondary-container text-on-secondary-container px-4 py-2 text-xs font-bold tracking-widest uppercase transition-colors duration-500"
                  style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
                >
                  {offer.tag}
                </span>
                <Link
                  href="/contact"
                  className="text-xs font-bold tracking-widest uppercase border-b border-primary text-primary pb-1 hover:opacity-80 transition-all duration-300"
                  style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
                >
                  Reserve
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-24 md:mt-40 px-8 md:px-16 max-w-[1400px] mx-auto text-center">
        <div className="max-w-2xl mx-auto space-y-8">
          <div className="w-px h-20 bg-outline-variant mx-auto" />
          <p
            className="text-xl md:text-2xl tracking-tighter italic text-on-surface-variant"
            style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
          >
            Every stay should feel like a retreat.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-primary text-on-primary px-12 py-5 text-xs font-bold tracking-widest uppercase hover:bg-primary-dim transition-all duration-300"
            style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
          >
            Inquire About Offers
          </Link>
        </div>
      </section>
    </main>
  );
}
