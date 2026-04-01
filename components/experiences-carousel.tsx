"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export interface Experience {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  icon: string;
  highlight?: boolean;
}

interface ExperiencesCarouselProps {
  experiences: Experience[];
  title?: string;
  subtitle?: string;
  className?: string;
}

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.08,
      duration: 0.5,
      ease: "easeOut" as const,
    },
  }),
};

export const ExperiencesCarousel = React.forwardRef<
  HTMLDivElement,
  ExperiencesCarouselProps
>(
  (
    {
      experiences,
      title = "Activities & Experiences",
      subtitle = "Curated moments that define your stay",
      className,
      ...props
    },
    ref
  ) => {
    const scrollContainerRef = React.useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = React.useState(false);
    const [canScrollRight, setCanScrollRight] = React.useState(true);
    const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

    const checkScrollability = React.useCallback(() => {
      const container = scrollContainerRef.current;
      if (container) {
        const { scrollLeft, scrollWidth, clientWidth } = container;
        setCanScrollLeft(scrollLeft > 0);
        setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
      }
    }, []);

    React.useEffect(() => {
      const container = scrollContainerRef.current;
      if (container) {
        checkScrollability();
        container.addEventListener("scroll", checkScrollability);
        window.addEventListener("resize", checkScrollability);
      }
      return () => {
        if (container) {
          container.removeEventListener("scroll", checkScrollability);
        }
        window.removeEventListener("resize", checkScrollability);
      };
    }, [experiences, checkScrollability]);

    const scroll = (direction: "left" | "right") => {
      const container = scrollContainerRef.current;
      if (container) {
        const scrollAmount = container.clientWidth * 0.7;
        container.scrollBy({
          left: direction === "left" ? -scrollAmount : scrollAmount,
          behavior: "smooth",
        });
      }
    };

    return (
      <section
        ref={ref}
        className={cn("w-full py-8", className)}
        aria-labelledby="experiences-heading"
        {...props}
      >
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="text-xs tracking-[0.3em] uppercase text-primary font-bold mb-3"
              style={{
                fontFamily: "var(--font-inter, 'Inter'), sans-serif",
              }}
            >
              Explore
            </motion.p>
            <motion.h2
              id="experiences-heading"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="text-3xl md:text-5xl font-extrabold tracking-tighter text-on-surface leading-[0.95]"
              style={{
                fontFamily: "var(--font-manrope, 'Manrope'), sans-serif",
              }}
            >
              {title}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-2 text-sm text-on-surface-variant max-w-md"
              style={{
                fontFamily: "var(--font-inter, 'Inter'), sans-serif",
              }}
            >
              {subtitle}
            </motion.p>
          </div>

          {/* Navigation arrows */}
          <div className="hidden sm:flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              aria-label="Scroll left"
              className={cn(
                "p-3 border border-outline-variant text-on-surface transition-all duration-300",
                "disabled:opacity-20 disabled:cursor-not-allowed",
                "hover:bg-primary hover:text-on-primary hover:border-primary"
              )}
            >
              <ChevronLeft className="h-5 w-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              aria-label="Scroll right"
              className={cn(
                "p-3 border border-outline-variant text-on-surface transition-all duration-300",
                "disabled:opacity-20 disabled:cursor-not-allowed",
                "hover:bg-primary hover:text-on-primary hover:border-primary"
              )}
            >
              <ChevronRight className="h-5 w-5" />
            </motion.button>
          </div>
        </div>

        {/* Scrollable carousel */}
        <div
          ref={scrollContainerRef}
          className="flex overflow-x-auto scroll-smooth snap-x snap-mandatory space-x-5 pb-4"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={cardVariants}
              className="shrink-0 w-[280px] sm:w-[320px] snap-start"
            >
              <div
                className="group cursor-pointer"
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                {/* Image card */}
                <div
                  className="relative overflow-hidden mb-4"
                  style={{ borderRadius: "16px" }}
                >
                  <motion.div
                    className="relative w-full h-[360px] sm:h-[420px]"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.4, ease: "easeOut" as const }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={exp.imageSrc}
                      alt={exp.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                      loading="lazy"
                    />
                  </motion.div>

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />


                  {/* Highlight badge */}
                  {exp.highlight && (
                    <motion.span
                      className="absolute top-4 right-4 text-[10px] font-bold tracking-widest uppercase bg-primary text-on-primary px-3 py-1"
                      style={{ borderRadius: "4px" }}
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3, duration: 0.3 }}
                    >
                      Popular
                    </motion.span>
                  )}

                  {/* Bottom title overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <motion.h3
                      className="text-white text-lg font-bold tracking-tight mb-1"
                      style={{
                        fontFamily:
                          "var(--font-manrope, 'Manrope'), sans-serif",
                      }}
                      animate={{
                        y: activeIndex === index ? -4 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {exp.title}
                    </motion.h3>

                    {/* Description slides up on hover */}
                    <AnimatePresence>
                      {activeIndex === index && (
                        <motion.p
                          className="text-white/80 text-xs leading-relaxed max-w-[260px]"
                          style={{
                            fontFamily:
                              "var(--font-inter, 'Inter'), sans-serif",
                          }}
                          initial={{ opacity: 0, y: 10, height: 0 }}
                          animate={{ opacity: 1, y: 0, height: "auto" }}
                          exit={{ opacity: 0, y: 10, height: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          {exp.description}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    );
  }
);

ExperiencesCarousel.displayName = "ExperiencesCarousel";
