"use client";

import { useRef } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { Gamepad2, ShieldCheck, Users, MapPinned } from "lucide-react";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";

const FloatingConsole = dynamic(() => import("@/components/scenes/FloatingConsole"), { ssr: false });

const FEATURES = [
  {
    icon: Gamepad2,
    title: "Hands-on demo bays",
    body: "Every console and controller on the floor is playable — try before you decide.",
  },
  {
    icon: ShieldCheck,
    title: "Genuine, warrantied stock",
    body: "No grey-market gambles. Every unit we sell is authentic and backed locally.",
  },
  {
    icon: Users,
    title: "People who actually play",
    body: "Our team recommends gear the way friends do — based on what you'll actually enjoy.",
  },
  {
    icon: MapPinned,
    title: "A real Addis Ababa home",
    body: "One showroom on Bole Road. Come talk shop, not just check out.",
  },
];

export default function HomePage() {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: parallaxRef,
    offset: ["start end", "end start"],
  });
  const yLeft = useTransform(scrollYProgress, [0, 1], [40, -60]);
  const yRight = useTransform(scrollYProgress, [0, 1], [-30, 70]);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden px-5 pb-24 pt-20 sm:px-8 sm:pt-28">
        <div className="mx-auto max-w-4xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-accent"
          >
            Addis Ababa · Bole Road
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl font-bold leading-tight sm:text-6xl"
          >
            Ethiopia&apos;s home for{" "}
            <span className="text-glow-gradient">PlayStation</span> &amp; premium
            electronics
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-6 max-w-xl text-lg text-ink/60 dark:text-ink-dark/60"
          >
            A showroom built for people who play — genuine consoles, real demos,
            and a team that knows the difference between a good frame rate and
            a great one.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              href="/gaming-hub"
              className="rounded-full bg-accent px-8 py-3.5 font-display text-sm font-semibold uppercase
                         tracking-wider text-white shadow-glow transition-transform hover:scale-105"
            >
              Explore Gaming Hub
            </Link>
            <Link
              href="/visit-us"
              className="rounded-full border border-line dark:border-line-dark px-8 py-3.5 font-display text-sm
                         font-semibold uppercase tracking-wider transition-colors hover:border-accent hover:text-accent"
            >
              Visit the Store
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Parallax 3D showcase strip ───────────────────── */}
      <section ref={parallaxRef} className="relative h-[70vh] overflow-hidden">
        <div className="ethio-pattern absolute inset-0" />
        <motion.div style={{ y: yLeft }} className="absolute -left-10 top-10 h-72 w-72 sm:h-96 sm:w-96">
          <FloatingConsole variant="console" className="h-full w-full" />
        </motion.div>
        <motion.div style={{ y: yRight }} className="absolute -right-6 bottom-10 h-64 w-64 sm:h-80 sm:w-80">
          <FloatingConsole variant="controller" className="h-full w-full" />
        </motion.div>
        <div className="relative z-10 flex h-full items-center justify-center px-6 text-center">
          <p className="max-w-lg font-display text-2xl font-semibold text-ink/80 dark:text-ink-dark/80 sm:text-3xl">
            Built for the drop, the launch day, and the 2 a.m. squad session.
          </p>
        </div>
      </section>

      {/* ── Feature grid ─────────────────────────────────── */}
      <section className="px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Why DaVinci"
            title="A showroom, not a warehouse"
            description="We keep the floor small on purpose — every piece of stock is something the team has used and can talk you through."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f, i) => (
              <Card key={f.title} delay={i * 0.08}>
                <f.icon className="mb-4 text-accent" size={26} />
                <h3 className="font-display text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-ink/60 dark:text-ink-dark/60">{f.body}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA band ──────────────────────────────────────── */}
      <section className="px-5 pb-24 sm:px-8">
        <div className="mx-auto max-w-5xl rounded-3xl bg-ink dark:bg-surface-dark px-8 py-14 text-center shadow-glow-lg">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Come see it before you buy it.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-white/60">
            Bole Road, Addis Ababa. Open daily. Demo units always on.
          </p>
          <Link
            href="/visit-us"
            className="mt-7 inline-block rounded-full bg-accent px-8 py-3.5 font-display text-sm font-semibold
                       uppercase tracking-wider text-white transition-transform hover:scale-105"
          >
            Get Directions
          </Link>
        </div>
      </section>
    </>
  );
}
