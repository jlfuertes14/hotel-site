import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Manrope, Inter } from "next/font/google";
import { Footer } from "@/components/footer";
import ThemeToggle from "@/components/ui/theme-toggle";
import MobileMenu from "@/components/ui/mobile-menu";
import { NavLink } from "@/components/ui/nav-link";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["200", "400", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chamenresort.com"),
  title: {
    default: "Chamen Resort | Find Serenity in Iponan, Cagayan de Oro",
    template: "%s | Chamen Resort",
  },
  description:
    "Chamen Resort is a city-accessible getaway in Iponan, Cagayan de Oro. Enjoy poolside stays, event-ready venues, comfortable rooms, and family-friendly leisure — just 15–20 minutes from the city proper.",
  keywords: [
    "Chamen Resort",
    "Cagayan de Oro resort",
    "Iponan resort",
    "CDO resort",
    "pool resort CDO",
    "wedding venue Cagayan de Oro",
    "resort near CDO",
    "affordable resort Philippines",
    "family resort Misamis Oriental",
    "events venue CDO",
  ],
  authors: [{ name: "Chamen Resort" }],
  creator: "Chamen Resort",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: "https://chamenresort.com",
    siteName: "Chamen Resort",
    title: "Chamen Resort | Find Serenity in Iponan, Cagayan de Oro",
    description:
      "A city-accessible getaway with poolside stays, event-ready venues, and family-friendly leisure in Iponan, Cagayan de Oro.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Chamen Resort — Find Serenity in Iponan, Cagayan de Oro",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chamen Resort | Find Serenity in Iponan",
    description:
      "Poolside stays, event venues, and family-friendly leisure — just 15–20 minutes from CDO city proper.",
    images: ["/og-image.png"],
  },
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Gallery" },
  { href: "/rooms", label: "Residences" },
  { href: "/amenities", label: "Amenities" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="day" suppressHydrationWarning className={cn("font-sans", inter.variable)}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${manrope.variable} ${inter.variable} antialiased`}>
        {/* Glassmorphic NavBar — adapts to day/night */}
        <nav className="fixed top-0 w-full z-50 bg-surface/70 backdrop-blur-md flex justify-between items-center px-8 md:px-16 py-5 max-w-full transition-colors duration-500 border-b border-outline-variant/10">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/chamen-logo.svg"
              alt="Chamen Resort logo"
              width={36}
              height={36}
              className="h-9 w-9"
              priority
            />
            <span
              className="text-xl font-bold tracking-tighter text-on-surface"
              style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
            >
              CHAMEN RESORT
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                label={link.label}
              />
            ))}
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/contact"
              className="hidden md:inline-block bg-primary text-on-primary px-7 py-3 uppercase text-xs font-bold tracking-widest hover:bg-primary-dim transition-all duration-300 active:opacity-80"
              style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
            >
              Book Now
            </Link>
            <MobileMenu />
          </div>
        </nav>

        <div className="pt-0">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
