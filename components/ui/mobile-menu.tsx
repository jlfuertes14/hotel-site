"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Gallery" },
  { href: "/rooms", label: "Residences" },
  { href: "/amenities", label: "Amenities" },
  { href: "/events", label: "Events" },
  { href: "/promotions", label: "Promotions" },
  { href: "/contact", label: "Contact" },
];

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  /* Close menu on route change */
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  /* Prevent body scroll when menu is open */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Hamburger button */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-[5px] border-0 outline-none bg-transparent z-60"
        aria-label={open ? "Close menu" : "Open menu"}
      >
        <span
          className={`block w-5 h-[2px] bg-on-surface transition-all duration-300 origin-center ${
            open ? "rotate-45 translate-y-[7px]" : ""
          }`}
        />
        <span
          className={`block w-5 h-[2px] bg-on-surface transition-all duration-300 ${
            open ? "opacity-0 scale-x-0" : ""
          }`}
        />
        <span
          className={`block w-5 h-[2px] bg-on-surface transition-all duration-300 origin-center ${
            open ? "-rotate-45 -translate-y-[7px]" : ""
          }`}
        />
      </button>

      {/* Full-screen overlay */}
      <div
        className={`fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex flex-col items-center justify-center transition-all duration-500 md:hidden ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col items-center gap-8">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`text-2xl font-bold tracking-tighter uppercase transition-all duration-500 ${
                pathname === link.href
                  ? "text-primary"
                  : "text-on-surface hover:text-primary"
              }`}
              style={{
                fontFamily: "var(--font-manrope, 'Manrope'), sans-serif",
                transitionDelay: open ? `${i * 60}ms` : "0ms",
                transform: open ? "translateY(0)" : "translateY(20px)",
                opacity: open ? 1 : 0,
              }}
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-4 bg-primary text-on-primary px-10 py-4 uppercase text-sm font-bold tracking-widest hover:bg-primary-dim transition-all duration-300"
            style={{
              fontFamily: "var(--font-manrope, 'Manrope'), sans-serif",
              transitionDelay: open ? `${navLinks.length * 60}ms` : "0ms",
              transform: open ? "translateY(0)" : "translateY(20px)",
              opacity: open ? 1 : 0,
            }}
          >
            Book Now
          </Link>
        </nav>
      </div>
    </>
  );
}
