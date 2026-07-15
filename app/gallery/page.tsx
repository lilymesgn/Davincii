"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { getPhotos, type GalleryPhoto } from "@/lib/store";

// Curated placeholder showroom shots. Replace with real store photography,
// or let staff add more from /admin — both sources render side by side below.
const DEFAULT_SHOTS = [
  { id: "d1", src: "https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=800&q=80", caption: "Demo bay, launch night" },
  { id: "d2", src: "https://images.unsplash.com/photo-1580327344181-c1163234e5a0?w=800&q=80", caption: "Controller wall" },
  { id: "d3", src: "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800&q=80", caption: "Console showcase shelf" },
  { id: "d4", src: "https://images.unsplash.com/photo-1591370874773-6702e8f12fd8?w=800&q=80", caption: "Monthly tournament bracket" },
  { id: "d5", src: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=800&q=80", caption: "Storefront, Bole Road" },
  { id: "d6", src: "https://images.unsplash.com/photo-1601737487795-dbe2c0eaa0f4?w=800&q=80", caption: "Headset & audio corner" },
];

export default function GalleryPage() {
  const [uploaded, setUploaded] = useState<GalleryPhoto[]>([]);

  useEffect(() => {
    setUploaded(getPhotos());
  }, []);

  return (
    <div className="px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Gallery"
          title="Inside the showroom"
          description="A look at the floor, the events, and the people — updated by our team from the staff dashboard."
        />

        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {uploaded.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.06 }}
              className="break-inside-avoid overflow-hidden rounded-2xl border border-line dark:border-line-dark"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.dataUrl} alt={photo.caption} className="w-full object-cover" />
              <p className="bg-white dark:bg-surface-dark px-4 py-3 text-sm text-ink/60 dark:text-ink-dark/60">
                {photo.caption}
              </p>
            </motion.div>
          ))}

          {DEFAULT_SHOTS.map((shot, i) => (
            <motion.div
              key={shot.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.06 }}
              className="group relative break-inside-avoid overflow-hidden rounded-2xl border border-line dark:border-line-dark"
            >
              <Image
                src={shot.src}
                alt={shot.caption}
                width={800}
                height={600}
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <p className="bg-white dark:bg-surface-dark px-4 py-3 text-sm text-ink/60 dark:text-ink-dark/60">
                {shot.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
