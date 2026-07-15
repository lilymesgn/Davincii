"use client";

/**
 * Demo-grade persistence layer for the /admin dashboard.
 *
 * IMPORTANT — this is intentionally a localStorage shim, per the brief
 * ("use local storage for demo"). It is NOT a real backend: data lives
 * only in the current browser, isn't shared across devices, and the
 * "login" below is a simple gate, not real auth. Swap this module for
 * calls to a real API (Supabase, etc.) when moving past the demo.
 */

const KEYS = {
  auth: "davinci_admin_auth",
  photos: "davinci_admin_photos",
  text: "davinci_admin_text",
  inquiries: "davinci_admin_inquiries",
} as const;

// ── Auth (demo only — do not use this pattern in production) ──────────
// Default credentials, changeable by editing this constant.
export const DEMO_CREDENTIALS = { username: "admin", password: "davinci2026" };

export function login(username: string, password: string): boolean {
  const ok = username === DEMO_CREDENTIALS.username && password === DEMO_CREDENTIALS.password;
  if (ok) localStorage.setItem(KEYS.auth, "1");
  return ok;
}

export function logout() {
  localStorage.removeItem(KEYS.auth);
}

export function isLoggedIn(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(KEYS.auth) === "1";
}

// ── Gallery photos ──────────────────────────────────────────────────
export type GalleryPhoto = { id: string; dataUrl: string; caption: string; uploadedAt: string };

export function getPhotos(): GalleryPhoto[] {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem(KEYS.photos) || "[]");
}

export function addPhoto(photo: Omit<GalleryPhoto, "id" | "uploadedAt">) {
  const photos = getPhotos();
  photos.unshift({ ...photo, id: crypto.randomUUID(), uploadedAt: new Date().toISOString() });
  localStorage.setItem(KEYS.photos, JSON.stringify(photos));
  return photos;
}

export function removePhoto(id: string) {
  const photos = getPhotos().filter((p) => p.id !== id);
  localStorage.setItem(KEYS.photos, JSON.stringify(photos));
  return photos;
}

// ── Editable site text (e.g. hero tagline, about blurb) ────────────
export type SiteText = { heroTagline: string; aboutBlurb: string };

export const DEFAULT_TEXT: SiteText = {
  heroTagline: "Ethiopia's home for PlayStation and premium electronics.",
  aboutBlurb:
    "DaVinci opened its doors to bring genuine, warrantied gaming and electronics to Addis Ababa — no imports gamble, no guesswork, just people who play what they sell.",
};

export function getSiteText(): SiteText {
  if (typeof window === "undefined") return DEFAULT_TEXT;
  const raw = localStorage.getItem(KEYS.text);
  return raw ? { ...DEFAULT_TEXT, ...JSON.parse(raw) } : DEFAULT_TEXT;
}

export function setSiteText(text: SiteText) {
  localStorage.setItem(KEYS.text, JSON.stringify(text));
}

// ── Inquiries submitted via the Visit Us contact form ──────────────
export type Inquiry = { id: string; name: string; phone: string; message: string; submittedAt: string };

export function getInquiries(): Inquiry[] {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem(KEYS.inquiries) || "[]");
}

export function addInquiry(inquiry: Omit<Inquiry, "id" | "submittedAt">) {
  const inquiries = getInquiries();
  inquiries.unshift({ ...inquiry, id: crypto.randomUUID(), submittedAt: new Date().toISOString() });
  localStorage.setItem(KEYS.inquiries, JSON.stringify(inquiries));
  return inquiries;
}

export function removeInquiry(id: string) {
  const inquiries = getInquiries().filter((i) => i.id !== id);
  localStorage.setItem(KEYS.inquiries, JSON.stringify(inquiries));
  return inquiries;
}
