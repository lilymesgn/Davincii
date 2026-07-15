"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Clock, MapPin, Phone, MessageCircle } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { addInquiry } from "@/lib/store";

const WHATSAPP_NUMBER = "251912345678";

export default function VisitUsPage() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.message) return;
    addInquiry(form);
    setSubmitted(true);
    setForm({ name: "", phone: "", message: "" });
  };

  return (
    <div className="px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Visit Us"
          title="Come play before you pay"
          description="Bole Road, Addis Ababa — open daily, demo units always powered on."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          {/* Map + details */}
          <div>
            <div className="overflow-hidden rounded-3xl border border-line dark:border-line-dark shadow-card">
              <iframe
                title="DaVinci Store location on Google Maps"
                src="https://www.google.com/maps?q=Bole+Road,+Addis+Ababa,+Ethiopia&output=embed"
                width="100%"
                height="360"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="border-0"
              />
            </div>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 shrink-0 text-accent" size={20} />
                <div>
                  <p className="font-medium">Bole Road, Addis Ababa, Ethiopia</p>
                  <p className="text-sm text-ink/50 dark:text-ink-dark/50">Near Bole Medhanialem</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 shrink-0 text-accent" size={20} />
                <div>
                  <p className="font-medium">Mon – Sat: 9:00 AM – 8:00 PM</p>
                  <p className="text-sm text-ink/50 dark:text-ink-dark/50">Sunday: 11:00 AM – 6:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 shrink-0 text-accent" size={20} />
                <p className="font-medium">+251 91 234 5678</p>
              </div>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
              >
                <MessageCircle size={16} />
                Message us on WhatsApp
              </a>
            </div>
          </div>

          {/* Contact form */}
          <div>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex h-full flex-col items-center justify-center rounded-3xl border border-accent/30 bg-accent-soft dark:bg-accent/10 p-10 text-center"
              >
                <h3 className="font-display text-xl font-semibold text-accent">Message sent</h3>
                <p className="mt-2 text-sm text-ink/60 dark:text-ink-dark/60">
                  Thanks — our team will get back to you shortly. For a faster reply,
                  reach us directly on WhatsApp.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm font-semibold text-accent hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl border border-line dark:border-line-dark bg-white dark:bg-surface-dark p-8 shadow-card"
              >
                <h3 className="font-display text-lg font-semibold">Send an inquiry</h3>
                <div className="mt-6 space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Name</label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full rounded-xl border border-line dark:border-line-dark bg-transparent px-4 py-2.5 text-sm outline-none focus:border-accent"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Phone (optional)</label>
                    <input
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full rounded-xl border border-line dark:border-line-dark bg-transparent px-4 py-2.5 text-sm outline-none focus:border-accent"
                      placeholder="09xx xxx xxx"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Message</label>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full rounded-xl border border-line dark:border-line-dark bg-transparent px-4 py-2.5 text-sm outline-none focus:border-accent"
                      placeholder="What are you looking for?"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="mt-6 w-full rounded-full bg-accent py-3 font-display text-sm font-semibold uppercase tracking-wider text-white transition-transform hover:scale-[1.02]"
                >
                  Send Message
                </button>
                <p className="mt-3 text-center text-xs text-ink/40 dark:text-ink-dark/40">
                  Demo form — inquiries are stored locally and visible to staff in /admin.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
