"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { COMPANY } from "@/data/company";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative min-h-[680px] lg:min-h-[760px] flex items-center bg-[#101316] text-white overflow-hidden pt-24 pb-16 lg:pt-28 lg:pb-20">
      {/* Background Hero Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/industrial/hero-rcb-lab.jpeg"
          alt="Recovered Carbon Black powder and beads manufactured by Shri Shyam Corporation"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_center] md:object-center opacity-85"
        />
        {/* Multi-layer directional charcoal overlay for crisp text legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#101316] via-[#101316]/85 to-[#101316]/25"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#101316] via-transparent to-[#101316]/60"
          aria-hidden="true"
        />
      </div>

      {/* Subtle architectural grid overlay */}
      <div className="absolute inset-0 bg-carbon-grid opacity-30 pointer-events-none z-0" />

      <Container className="relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3 mb-5"
          >
            <span className="h-[2px] w-8 bg-[#4B9CCB]" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4D8D9]">
              {COMPANY.legalName}
            </span>
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-bold tracking-[-0.03em] leading-[1.06] text-[clamp(2.375rem,4.7vw,4.5rem)] text-white"
          >
            Recovered Carbon Black.{" "}
            <span className="block text-[#E4E7E7] mt-1">
              Designed for{" "}
              <span className="text-[#76A987]">Industrial Applications.</span>
            </span>
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-base sm:text-lg text-[#C7CCCD] leading-[1.65] max-w-xl"
          >
            Delivering recovered carbon black solutions in powder and bead forms
            for diverse industrial applications across India.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4"
          >
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white text-[#101316] px-7 h-12 text-sm font-semibold tracking-[0.02em] hover:bg-[#ECECE7] transition-all duration-200 shadow-lg"
            >
              Explore Our Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/30 bg-[#101316]/50 backdrop-blur-sm text-white px-7 h-12 text-sm font-medium tracking-[0.02em] hover:border-white hover:bg-white/10 transition-all duration-200"
            >
              Discuss Your Requirements
            </Link>
          </motion.div>

          {/* Grounded industrial metadata strip */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-12 pt-7 border-t border-white/15 grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-2xl"
          >
            <div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-[#A3A9AA]">
                Grades Supplied
              </div>
              <div className="mt-1 font-display text-sm font-semibold text-white">
                PI, TR &amp; CO (Coated) (Powder / Beads)
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.16em] text-[#A3A9AA]">
                Manufacturing Origin
              </div>
              <div className="mt-1 font-display text-sm font-semibold text-white">
                Jaipur, Rajasthan, India
              </div>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <div className="text-[11px] uppercase tracking-[0.16em] text-[#A3A9AA]">
                Quality Reference
              </div>
              <div className="mt-1 font-display text-sm font-semibold text-[#76A987]">
                ISO 9001:2015 Certified*
              </div>
            </div>
          </motion.div>
        </div>
      </Container>

      {/* Subtle Scroll Indicator */}
      <a
        href="#company-intro"
        aria-label="Scroll to company introduction"
        className="hidden md:inline-flex items-center gap-2 absolute bottom-7 right-10 lg:right-16 z-10 text-xs uppercase tracking-[0.18em] text-[#A3A9AA] hover:text-white transition-colors"
      >
        <span>Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
      </a>
    </section>
  );
}
