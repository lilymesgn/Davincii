"use client";

import dynamic from "next/dynamic";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";
import { Calendar, Trophy, Lightbulb, Joystick } from "lucide-react";

const FloatingConsole = dynamic(() => import("@/components/scenes/FloatingConsole"), { ssr: false });

const CATEGORIES = [
  { title: "PS5 Consoles", body: "Standard, Digital Edition, and Pro units — always demoed and boxed fresh." },
  { title: "DualSense Controllers", body: "All current colorways in stock, plus Edge for competitive play." },
  { title: "Headsets & Audio", body: "From budget stereo to full 3D-audio Pulse setups." },
  { title: "Storage & Accessories", body: "Expansion SSDs, charging docks, media remotes, and cases." },
];

const TIPS = [
  "Update your console firmware before big launch weekends — day-one patches are often multi-gigabyte.",
  "Rotate your DualSense grip hand during long sessions — it meaningfully cuts down on thumb fatigue.",
  "Store discs vertically, not stacked, to avoid warping in Addis Ababa's warmer afternoons.",
];

export default function GamingHubPage() {
  return (
    <div className="px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Gaming Hub"
          title="Everything for the setup, none of the guesswork"
          description="Browse what's on the floor, catch our next event, and pick up a few tips from the team."
        />

        {/* Category grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c, i) => (
            <Card key={c.title} delay={i * 0.08}>
              <Joystick className="mb-4 text-accent" size={24} />
              <h3 className="font-display text-base font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm text-ink/60 dark:text-ink-dark/60">{c.body}</p>
            </Card>
          ))}
        </div>

        {/* Events + culture split */}
        <div className="mt-24 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="h-72 sm:h-96 order-2 lg:order-1">
            <FloatingConsole variant="controller" className="h-full w-full" />
          </div>
          <div className="order-1 lg:order-2">
            <div className="mb-3 flex items-center gap-2 text-accent">
              <Calendar size={18} />
              <span className="text-xs font-semibold uppercase tracking-[0.3em]">Events</span>
            </div>
            <h3 className="font-display text-2xl font-semibold">
              Launch nights &amp; local tournaments
            </h3>
            <p className="mt-4 text-ink/60 dark:text-ink-dark/60">
              We open the showroom late for major title launches, with the new
              game running on every demo bay. Monthly, we host a small FIFA or
              fighting-game bracket for regulars — no entry fee, just bragging
              rights and a spot on the shop&apos;s wall of champions.
            </p>
            <div className="mt-6 flex items-center gap-2 text-sm text-ink/50 dark:text-ink-dark/50">
              <Trophy size={16} className="text-accent" />
              Next bracket: last Saturday of the month, 4 PM
            </div>
          </div>
        </div>

        {/* Tips */}
        <div className="mt-24">
          <SectionHeading eyebrow="From the Floor" title="A few tips from the team" align="center" />
          <div className="mx-auto mt-10 max-w-2xl space-y-4">
            {TIPS.map((tip) => (
              <div
                key={tip}
                className="flex items-start gap-3 rounded-2xl border border-line dark:border-line-dark bg-white dark:bg-surface-dark p-5"
              >
                <Lightbulb size={18} className="mt-0.5 shrink-0 text-accent" />
                <p className="text-sm text-ink/70 dark:text-ink-dark/70">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
