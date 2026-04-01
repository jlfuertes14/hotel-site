"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import Link from "next/link"
import { Facebook, Instagram, Linkedin, Send, Twitter } from "lucide-react"

function Footerdemo() {
  return (
    <footer className="relative border-t border-outline-variant/20 bg-surface-container-low text-on-surface transition-colors duration-500">
      <div className="container mx-auto px-4 py-12 md:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <h2
              className="mb-4 text-3xl font-bold tracking-tighter"
              style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
            >
              Stay Connected
            </h2>
            <p className="mb-6 text-on-surface-variant text-sm" style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}>
              Get seasonal offers, event updates, and island activity highlights.
            </p>
            <form className="relative">
              <Input
                type="email"
                placeholder="Enter your email"
                className="pr-12 backdrop-blur-sm bg-surface-container-lowest border-outline-variant/30 text-on-surface placeholder:text-outline-variant"
              />
              <Button
                type="submit"
                size="icon"
                className="absolute right-1 top-1 h-8 w-8 rounded-full bg-primary text-on-primary transition-transform hover:scale-105 hover:bg-primary-dim"
              >
                <Send className="h-4 w-4" />
                <span className="sr-only">Subscribe</span>
              </Button>
            </form>
            <div className="absolute -right-4 top-0 h-24 w-24 rounded-full bg-primary/10 blur-2xl" />
          </div>
          <div>
            <h3
              className="mb-4 text-lg font-semibold tracking-tight"
              style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
            >
              Quick Links
            </h3>
            <nav className="space-y-2 text-sm" style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}>
              <Link href="/" className="block text-on-surface-variant transition-colors hover:text-primary">Home</Link>
              <Link href="/rooms" className="block text-on-surface-variant transition-colors hover:text-primary">Accommodations</Link>
              <Link href="/amenities" className="block text-on-surface-variant transition-colors hover:text-primary">Amenities</Link>
              <Link href="/promotions" className="block text-on-surface-variant transition-colors hover:text-primary">Promotions</Link>
              <Link href="/events" className="block text-on-surface-variant transition-colors hover:text-primary">Events</Link>
            </nav>
          </div>
          <div>
            <h3
              className="mb-4 text-lg font-semibold tracking-tight"
              style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
            >
              Contact Us
            </h3>
            <address className="space-y-2 text-sm not-italic text-on-surface-variant" style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}>
              <p>Zone 6, Purok 1, Bulao, Iponan, Cagayan de Oro City</p>
              <p>Reservations: 0917 139 6027</p>
              <p>Landmark: Beside Tobil Gas Station</p>
              <p>Facebook: Chamen Resort</p>
            </address>
          </div>
          <div className="relative">
            <h3
              className="mb-4 text-lg font-semibold tracking-tight"
              style={{ fontFamily: "var(--font-manrope, 'Manrope'), sans-serif" }}
            >
              Follow Us
            </h3>
            <div className="mb-6 flex space-x-4">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="icon" className="rounded-full border-outline-variant/30 text-on-surface-variant hover:text-primary hover:border-primary">
                      <Facebook className="h-4 w-4" />
                      <span className="sr-only">Facebook</span>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Follow us on Facebook</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="icon" className="rounded-full border-outline-variant/30 text-on-surface-variant hover:text-primary hover:border-primary">
                      <Twitter className="h-4 w-4" />
                      <span className="sr-only">Twitter</span>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Follow us on Twitter</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="icon" className="rounded-full border-outline-variant/30 text-on-surface-variant hover:text-primary hover:border-primary">
                      <Instagram className="h-4 w-4" />
                      <span className="sr-only">Instagram</span>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Follow us on Instagram</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="icon" className="rounded-full border-outline-variant/30 text-on-surface-variant hover:text-primary hover:border-primary">
                      <Linkedin className="h-4 w-4" />
                      <span className="sr-only">LinkedIn</span>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Connect with us on LinkedIn</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <p className="text-sm text-on-surface-variant" style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}>
              Follow our channels for travel tips, stories, and curated local experiences.
            </p>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-outline-variant/20 pt-8 text-center md:flex-row">
          <p className="text-sm text-on-surface-variant" style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}>
            © 2026 Chamen Resort. All rights reserved.
          </p>
          <nav className="flex gap-4 text-sm" style={{ fontFamily: "var(--font-inter, 'Inter'), sans-serif" }}>
            <Link href="/contact" className="text-on-surface-variant transition-colors hover:text-primary">Contact</Link>
            <Link href="/promotions" className="text-on-surface-variant transition-colors hover:text-primary">Offers</Link>
            <Link href="/events" className="text-on-surface-variant transition-colors hover:text-primary">Events</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}

export { Footerdemo }