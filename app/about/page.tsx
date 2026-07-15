"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";

const FloatingConsole = dynamic(() => import("@/components/scenes/FloatingConsole"), { ssr: false });

const VALUES = [
  {
    title: "Authenticity first",
    body: "Every console, controller, and accessory we carry is genuine and sourced through channels we can vouch for — no grey-market roulette.",
  },
  {
    title: "Demo before you decide",
    body: "Our floor units stay powered on. Sit down, play for ten minutes, and only buy what actually feels right in your hands.",
  },
  {
    title: "Community over inventory",
    body: "We host launch nights and local tournaments because the store is a gathering point for Addis Ababa's gamers first, a shop second.",
  },
];

export default function AboutPage() {
  return (
    <div className="px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Our Story"
          title="Why DaVinci exists"
          description="DaVinci started as a simple frustration: it was too hard to buy a real PlayStation in Addis Ababa without gambling on authenticity. We opened a small showroom on Bole Road to fix that — one console, one honest conversation at a time."
        />

        <div className="relative mt-16 grid items-center gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-display text-2xl font-semibold">
              From a single console to a showroom
            </h3>
            <p className="mt-4 text-ink/60 dark:text-ink-dark/60">
              We started small — a handful of imported units and a lot of word of
              mouth. Today the showroom carries the full PlayStation lineup,
              curated accessories, and a rotating shelf of electronics we&apos;ve
              personally tested. What hasn&apos;t changed is the size of the team:
              small enough that whoever greets you at the door can also tell you
              exactly what&apos;s different between two controllers.
            </p>
            <p className="mt-4 text-ink/60 dark:text-ink-dark/60">
              We&apos;re not trying to be the biggest electronics shop in the
              city — just the one you trust enough to ask a genuinely dumb
              question in.
            </p>
          </motion.div>
          <div className="h-72 sm:h-96">
            <FloatingConsole variant="console" className="h-full w-full" />
          </div>
        </div>

        <div className="mt-24">
          <SectionHeading eyebrow="What We Stand For" title="Our values" align="center" />
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {VALUES.map((v, i) => (
              <Card key={v.title} delay={i * 0.1}>
                <h3 className="font-display text-lg font-semibold text-accent">{v.title}</h3>
                <p className="mt-2 text-sm text-ink/60 dark:text-ink-dark/60">{v.body}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
