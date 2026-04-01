import { Metadata } from "next";
import InquiryForm from "@/components/forms/inquiry-form";

export const metadata: Metadata = {
  title: "Contact | Chamen Resort",
  description: "Send your stay details to Chamen Resort and get a booking response.",
};

export default function ContactPage() {
  return (
    <main className="bg-background text-on-surface min-h-screen pt-32 pb-20 px-8 md:px-16 max-w-[1400px] mx-auto transition-colors duration-500">
      <div className="flex flex-col md:flex-row gap-12 md:gap-16">
        <div className="flex-1 space-y-12">
          <header>
            <div
              className="inline-block bg-secondary-container text-on-secondary-container px-4 py-1.5 text-[10px] tracking-[0.2em] font-bold uppercase mb-4 transition-colors duration-500"
              style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
            >
              Reservations Open
            </div>
            <h1
              className="text-5xl md:text-6xl font-extrabold tracking-tighter text-on-surface leading-[0.9]"
              style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
            >
              Contact &
              <br />
              Inquiry
            </h1>
            <p
              className="mt-6 text-sm text-on-surface-variant leading-relaxed max-w-md"
              style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
            >
              Share your preferred dates and guest details, and our reservations team
              will get in touch shortly.
            </p>
          </header>

          <InquiryForm />
        </div>

        <aside className="w-full md:w-[380px] shrink-0">
          <div className="sticky top-36 bg-surface-container-low p-8 md:p-10 space-y-10 transition-colors duration-500">
            <div>
              <h2
                className="font-bold text-lg text-on-surface mb-1"
                style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
              >
                Visit Us
              </h2>
              <p
                className="text-[10px] uppercase tracking-widest text-primary font-bold"
                style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
              >
                Chamen Resort
              </p>
            </div>

            <div className="space-y-6">
              <div className="space-y-3">
                <h4
                  className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold"
                  style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
                >
                  Location
                </h4>
                <p
                  className="text-sm leading-relaxed text-on-surface-variant"
                  style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
                >
                  Zone 6, Purok 1, Bulao, Iponan
                  <br />
                  Cagayan de Oro City, Misamis Oriental 9000
                </p>
              </div>

              <div className="space-y-3">
                <h4
                  className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold"
                  style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
                >
                  Reservations
                </h4>
                <p
                  className="text-sm text-on-surface-variant"
                  style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
                >
                  0917 139 6027
                </p>
              </div>

              <div className="space-y-3">
                <h4
                  className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold"
                  style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
                >
                  Social
                </h4>
                <p
                  className="text-sm text-on-surface-variant"
                  style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
                >
                  facebook.com/ChamenResort
                </p>
              </div>

              <div className="space-y-3">
                <h4
                  className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold"
                  style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
                >
                  Check-in / Check-out
                </h4>
                <p
                  className="text-sm text-on-surface-variant"
                  style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
                >
                  3:00 PM — 11:00 AM
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-outline-variant/20">
              <p
                className="text-[10px] tracking-widest uppercase text-on-surface-variant"
                style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}
              >
                Landmark: Beside Tobil Gas Station
              </p>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
