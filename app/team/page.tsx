"use client";

import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";

const TEAM = [
  {
    name: "Nathnael Girma",
    role: "Founder & Store Lead",
    bio: "Started DaVinci after years of importing consoles for friends. Still does every product demo personally.",
  },
  {
    name: "Bethelhem Alemu",
    role: "Gaming Specialist",
    bio: "Runs the monthly tournament bracket and knows every controller's stick-drift history by heart.",
  },
  {
    name: "Yonas Tesfaye",
    role: "Electronics & Repairs",
    bio: "Handles diagnostics and warranty support — the person to ask about anything that's stopped working.",
  },
  {
    name: "Selam Worku",
    role: "Customer Experience",
    bio: "Usually the first face you see at the door, and the one who remembers what you demoed last visit.",
  },
];

export default function TeamPage() {
  return (
    <div className="px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Our Team"
          title="The people behind the counter"
          description="Small team, on purpose — everyone here plays what they sell and can walk you through it honestly."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((member, i) => (
            <Card key={member.name} delay={i * 0.08} className="text-center">
              <div
                className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full
                           bg-gradient-to-br from-accent to-accent-deep font-display text-2xl font-bold text-white"
              >
                {member.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <h3 className="font-display text-base font-semibold">{member.name}</h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-accent">
                {member.role}
              </p>
              <p className="mt-3 text-sm text-ink/60 dark:text-ink-dark/60">{member.bio}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
