"use client";

import { useEffect, useState, ChangeEvent, FormEvent } from "react";
import { motion } from "framer-motion";
import { Lock, Upload, Trash2, LogOut, Inbox, Type } from "lucide-react";
import {
  login,
  logout,
  isLoggedIn,
  getPhotos,
  addPhoto,
  removePhoto,
  getSiteText,
  setSiteText,
  getInquiries,
  removeInquiry,
  DEFAULT_TEXT,
  DEMO_CREDENTIALS,
  type GalleryPhoto,
  type Inquiry,
  type SiteText,
} from "@/lib/store";

type Tab = "photos" | "text" | "inquiries";

export default function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);

  useEffect(() => setAuthed(isLoggedIn()), []);

  if (authed === null) return null; // avoid hydration flash
  return authed ? <Dashboard onLogout={() => setAuthed(false)} /> : <LoginForm onSuccess={() => setAuthed(true)} />;
}

function LoginForm({ onSuccess }: { onSuccess: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (login(username, password)) {
      onSuccess();
    } else {
      setError("Incorrect username or password.");
    }
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-5">
      <motion.form
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-3xl border border-line dark:border-line-dark bg-white dark:bg-surface-dark p-8 shadow-card"
      >
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft dark:bg-accent/10">
            <Lock className="text-accent" size={20} />
          </div>
          <h1 className="font-display text-xl font-semibold">Staff Login</h1>
          <p className="mt-1 text-sm text-ink/50 dark:text-ink-dark/50">
            Manage gallery, site text, and inquiries.
          </p>
        </div>

        <div className="space-y-4">
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            className="w-full rounded-xl border border-line dark:border-line-dark bg-transparent px-4 py-2.5 text-sm outline-none focus:border-accent"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full rounded-xl border border-line dark:border-line-dark bg-transparent px-4 py-2.5 text-sm outline-none focus:border-accent"
          />
        </div>

        {error && <p className="mt-3 text-sm text-red-500">{error}</p>}

        <button
          type="submit"
          className="mt-6 w-full rounded-full bg-accent py-3 font-display text-sm font-semibold uppercase tracking-wider text-white transition-transform hover:scale-[1.02]"
        >
          Log In
        </button>

        <p className="mt-4 text-center text-xs text-ink/40 dark:text-ink-dark/40">
          Demo credentials — {DEMO_CREDENTIALS.username} / {DEMO_CREDENTIALS.password}
        </p>
      </motion.form>
    </div>
  );
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<Tab>("photos");

  return (
    <div className="px-5 py-14 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold">Staff Dashboard</h1>
            <p className="text-sm text-ink/50 dark:text-ink-dark/50">
              Changes here save to this browser only — a demo data layer.
            </p>
          </div>
          <button
            onClick={() => {
              logout();
              onLogout();
            }}
            className="flex items-center gap-2 rounded-full border border-line dark:border-line-dark px-4 py-2 text-sm font-medium hover:border-accent hover:text-accent"
          >
            <LogOut size={15} /> Log out
          </button>
        </div>

        <div className="mb-8 flex gap-2 rounded-full border border-line dark:border-line-dark bg-surface dark:bg-surface-dark p-1 w-fit">
          {[
            { id: "photos" as Tab, label: "Photos", icon: Upload },
            { id: "text" as Tab, label: "Site Text", icon: Type },
            { id: "inquiries" as Tab, label: "Inquiries", icon: Inbox },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                tab === t.id ? "bg-accent text-white" : "text-ink/60 dark:text-ink-dark/60 hover:text-accent"
              }`}
            >
              <t.icon size={14} /> {t.label}
            </button>
          ))}
        </div>

        {tab === "photos" && <PhotosTab />}
        {tab === "text" && <TextTab />}
        {tab === "inquiries" && <InquiriesTab />}
      </div>
    </div>
  );
}

function PhotosTab() {
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [caption, setCaption] = useState("");

  useEffect(() => setPhotos(getPhotos()), []);

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const updated = addPhoto({ dataUrl: reader.result as string, caption: caption || "Showroom photo" });
      setPhotos(updated);
      setCaption("");
      e.target.value = "";
    };
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-dashed border-line dark:border-line-dark p-6 sm:flex-row sm:items-center">
        <input
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="Caption (optional)"
          className="flex-1 rounded-xl border border-line dark:border-line-dark bg-transparent px-4 py-2.5 text-sm outline-none focus:border-accent"
        />
        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white">
          <Upload size={15} /> Upload photo
          <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((p) => (
          <div key={p.id} className="overflow-hidden rounded-2xl border border-line dark:border-line-dark">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.dataUrl} alt={p.caption} className="h-40 w-full object-cover" />
            <div className="flex items-center justify-between px-4 py-3">
              <p className="text-sm">{p.caption}</p>
              <button
                onClick={() => setPhotos(removePhoto(p.id))}
                aria-label="Delete photo"
                className="text-ink/40 hover:text-red-500"
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
        {photos.length === 0 && (
          <p className="text-sm text-ink/40 dark:text-ink-dark/40">No uploads yet — add one above.</p>
        )}
      </div>
    </div>
  );
}

function TextTab() {
  const [text, setText] = useState<SiteText>(DEFAULT_TEXT);
  const [saved, setSaved] = useState(false);

  useEffect(() => setText(getSiteText()), []);

  const save = () => {
    setSiteText(text);
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  return (
    <div className="max-w-xl space-y-5 rounded-2xl border border-line dark:border-line-dark p-6">
      <div>
        <label className="mb-1.5 block text-sm font-medium">Hero tagline</label>
        <textarea
          rows={2}
          value={text.heroTagline}
          onChange={(e) => setText({ ...text, heroTagline: e.target.value })}
          className="w-full rounded-xl border border-line dark:border-line-dark bg-transparent px-4 py-2.5 text-sm outline-none focus:border-accent"
        />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium">About blurb</label>
        <textarea
          rows={4}
          value={text.aboutBlurb}
          onChange={(e) => setText({ ...text, aboutBlurb: e.target.value })}
          className="w-full rounded-xl border border-line dark:border-line-dark bg-transparent px-4 py-2.5 text-sm outline-none focus:border-accent"
        />
      </div>
      <button
        onClick={save}
        className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105"
      >
        {saved ? "Saved ✓" : "Save changes"}
      </button>
    </div>
  );
}

function InquiriesTab() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  useEffect(() => setInquiries(getInquiries()), []);

  if (inquiries.length === 0) {
    return <p className="text-sm text-ink/40 dark:text-ink-dark/40">No inquiries yet.</p>;
  }

  return (
    <div className="space-y-3">
      {inquiries.map((i) => (
        <div key={i.id} className="flex items-start justify-between rounded-2xl border border-line dark:border-line-dark p-5">
          <div>
            <p className="font-medium">{i.name}{i.phone && <span className="text-ink/40"> · {i.phone}</span>}</p>
            <p className="mt-1 text-sm text-ink/60 dark:text-ink-dark/60">{i.message}</p>
            <p className="mt-2 text-xs text-ink/30">{new Date(i.submittedAt).toLocaleString()}</p>
          </div>
          <button
            onClick={() => setInquiries(removeInquiry(i.id))}
            aria-label="Dismiss inquiry"
            className="text-ink/40 hover:text-red-500"
          >
            <Trash2 size={15} />
          </button>
        </div>
      ))}
    </div>
  );
}
