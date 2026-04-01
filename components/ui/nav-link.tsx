"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLinkProps {
  href: string;
  label: string;
}

export function NavLink({ href, label }: NavLinkProps) {
  const pathname = usePathname();

  /* Match exact "/" for Home, prefix match for everything else */
  const isActive =
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Link
      href={href}
      className={`relative uppercase text-xs font-bold tracking-wider transition-colors duration-300 pb-1 ${
        isActive
          ? "text-primary"
          : "text-on-surface-variant hover:text-primary"
      }`}
      style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
    >
      {label}
      {/* Active gold underline indicator */}
      {isActive && (
        <span
          className="absolute bottom-0 left-0 w-full h-[2px] bg-primary"
          style={{ borderRadius: "1px" }}
        />
      )}
    </Link>
  );
}
