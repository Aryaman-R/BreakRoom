"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { BookPartyButton } from "@/components/BookPartyButton";
import clsx from "clsx";


const HEADLINE = "Coffee, boba, and good food — all day.";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  // Parallax: image moves at 0.85x scroll speed (i.e., translates 15% of scroll)
  const yImage = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  const words = HEADLINE.split(" ");

   return (
    <>
      {/* Announcement Banner */}
      <div className="w-full bg-qh-accent text-white text-center py-3 px-4 text-sm font-medium">
        Holiday Break: Closed Thursday 12/24 and Friday 12/25
      </div>
      <section ref={ref} className="relative pt-10 sm:pt-16 pb-24">
      <div className="container-page grid lg:grid-cols-12 gap-8 lg:gap-14 items-start">
        <div className="lg:col-span-6 relative z-[2]">
          <h1 className="font-display tracking-tighter2 text-qh-ink">
            <span className="sr-only">{HEADLINE}</span>
            {words.map((w, i) => {
              const italic = i === 3;
              return (
                <span
                  key={i}
                  aria-hidden="true"
                  // padding + negative margin gives the overflow-hidden box
                  // breathing room on both sides so italic letterforms don't
                  // clip on the left edge, without changing visible spacing.
                  className="inline-block overflow-hidden align-bottom mr-[0.18em] px-[0.12em] -mx-[0.12em] pb-[0.05em]"
                >
                  <motion.span
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      delay: 0.05 * i,
                      duration: 0.7,
                      ease: [0.2, 0.7, 0.2, 1],
                    }}
                    className={`inline-block ${italic ? "italic text-qh-accent" : ""}`}
                  >
                    {w}
                  </motion.span>
                </span>
              );
            })}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-6 max-w-md text-qh-ink-soft text-lg"
          >
            By day it&#8217;s coffee, bubble tea, and Asian-American comfort food.
            In the evening the room opens up for dinners, gatherings, and private events.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.6 }}
            className="mt-8 flex items-center gap-4 flex-wrap"
          >
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-qh-ink text-qh-ink hover:bg-qh-ink hover:text-qh-bg transition-colors text-sm"
            >
              See the menu
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                <path d="M3 7 H11 M8 4 L11 7 L8 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>

            <Link
            href="https://www.doordash.com/store/the-breakroom-bothell-45695059/111526546/?cursor=eyJzZWFyY2hfaXRlbV9jYXJvdXNlbF9jdXJzb3IiOnsicXVlcnkiOiJUaGUgQnJlYWtyb29tIiwiaXRlbV9pZHMiOltdLCJzZWFyY2hfdGVybSI6InRoZSBicmVha3Jvb20iLCJ2ZXJ0aWNhbF9pZCI6LTk5OSwidmVydGljYWxfbmFtZSI6ImFsbCIsInF1ZXJ5X2ludGVudCI6IlNUT1JFX1JYIn0sInN0b3JlX3ByaW1hcnlfdmVydGljYWxfaWRzIjpbMSwxMTAwMzcsMTEwMDQ1LDExMDA1MiwxMTAwNTUsMTEwMDYyLDRdfQ==&pickup=false"
            target="_blank"
            rel="noopener noreferrer"
            className={clsx(
                "hidden sm:inline-flex items-center justify-center px-5 py-3.5 rounded-full text-sm font-medium transition-colors", "bg-ah-electric text-black hover:bg-ah-electric/90", "bg-qh-accent text-white hover:bg-qh-accent/90"
              )}
          >
          Order
          </Link>
            
            <BookPartyButton size="md" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0.8 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          style={{ y: yImage }}
          className="lg:col-span-6 relative aspect-[4/5] rounded-3xl overflow-hidden shadow-soft border border-qh-line"
        >
          <Image
            src="/photos/lounge.jpg"
            alt="The lounge at The Breakroom — soft grey sofas, plants, and big windows letting in morning light."
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </motion.div>
      </div>
    </section>
    </>
  );
}
