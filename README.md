# DaVinci PlayStation & Electronics Store — Website

Multi-page Next.js 15 (App Router) + TypeScript + Tailwind CSS + Three.js
(`@react-three/fiber` + `drei`) + Framer Motion site for a PlayStation &
electronics showroom in Addis Ababa, Ethiopia.

## Quick start

```bash
npm install
npm run dev
# open http://localhost:3000
```

Requires Node.js 18.18+ (Next.js 15 requirement).

## File structure

```
app/
  layout.tsx          Root shell: fonts, ThemeProvider, SplashScreen, Header/Footer
  globals.css          Base styles, theme transition, Ethiopian pattern utility
  page.tsx             Home — hero, parallax 3D strip, feature grid, CTA
  about/page.tsx        About the Store — origin story, values
  gaming-hub/page.tsx   Gaming Hub — categories, events, tips
  team/page.tsx         Our Team — staff profile cards
  gallery/page.tsx      Gallery — curated + admin-uploaded photos (masonry grid)
  visit-us/page.tsx     Visit Us — Google Maps embed, hours, WhatsApp, inquiry form
  admin/page.tsx        /admin — protected staff dashboard (login gate)
  not-found.tsx         Branded 404

components/
  SplashScreen.tsx      First-load full-screen 3D intro (see below)
  Header.tsx             Sticky nav, mobile hamburger, active-route underline
  Footer.tsx              Store info, quick links, socials
  ThemeProvider.tsx        next-themes wrapper (class-based dark mode)
  ThemeToggle.tsx           Sun/Moon toggle button
  WhatsAppButton.tsx        Floating WhatsApp CTA
  scenes/
    SplashScene.tsx        Full interactive 3D rig: PS5 + 2 DualSense, orbit controls, PBR lighting
    FloatingConsole.tsx     Lightweight decorative 3D accent for in-page sections
    PS5Model.tsx             Procedural PS5 console geometry (placeholder — see below)
    DualSenseModel.tsx       Procedural DualSense controller geometry (placeholder — see below)
  ui/
    Card.tsx                Apple-inspired hover card
    SectionHeading.tsx       Eyebrow + title + description block

lib/
  store.ts                  localStorage-backed demo data layer (auth, photos, text, inquiries)
  3d-model-instructions.md  Exact steps to swap in the real Sketchfab GLB models
```

## The splash screen

`components/SplashScreen.tsx`:

- Renders full-screen (`z-100`) over the whole site on first load.
- Shows the "DaVinci" logo (fades/rises in after a half-second beat),
  the interactive 3D rig (`SplashScene.tsx`), and an **"Enter the Store"**
  button.
- Auto-dismisses after 7 seconds even if the button isn't clicked.
- Writes `localStorage["davinci_splash_seen_v1"] = "1"` on dismissal, so
  return visitors skip straight to the site. Clear that key (or open in a
  private window) to see the splash again.
- The main site (`Header`/`main`/`Footer`) is already mounted underneath
  the splash the whole time — it's just visually covered — so dismissal is
  an instant fade, not a page reload or content pop-in.

## 3D models — important

The brief links two Sketchfab pages for the PS5 console and DualSense
controller. **Sketchfab has no public anonymous-download API** — getting
those exact assets requires a logged-in account, accepting each model's
license, and a manual export. So this codebase ships with realistic
**procedural placeholder geometry** (`PS5Model.tsx`, `DualSenseModel.tsx`)
that already has the right silhouette, PBR materials, glowing blue accent
strips, and animation rig (float + gentle rotation + idle tilt).

Full step-by-step swap instructions — including glTF/Draco compression so
the real assets stay fast — are in **`lib/3d-model-instructions.md`**.
The lighting rig, `Float` wrapper, and orbit controls in `SplashScene.tsx`
are written to accept any child mesh/group, so importing the real models
doesn't require touching anything else.

## Theming

- Light: pure white canvas (`#FFFFFF`), bright blue accent (`#00BFFF`).
- Dark: near-black canvas (`#0A0A0F`), same blue accent for continuity.
- Toggle lives in the header; respects system preference on first visit via
  `next-themes`; all color/background transitions are eased (0.5s) for a
  seamless switch, not a hard cut.

## Admin dashboard (`/admin`)

Demo-grade only, per the brief ("use local storage for demo"):

- **Login:** username `admin`, password `davinci2026` (change in
  `lib/store.ts` → `DEMO_CREDENTIALS`). This is a simple client-side gate,
  **not real authentication** — don't ship it to production as-is.
- **Photos tab:** upload images (stored as base64 data URLs in
  localStorage), add captions, delete. They appear immediately on the
  public `/gallery` page in the same browser.
- **Site Text tab:** edit the hero tagline and about blurb copy (stored
  under `lib/store.ts` → `getSiteText`/`setSiteText`; wire these into
  `app/page.tsx` / `app/about/page.tsx` if you want live editing to reflect
  on those pages — currently the dashboard demonstrates the save flow).
- **Inquiries tab:** view and dismiss messages submitted through the
  `/visit-us` contact form.

To move past the demo: replace the functions in `lib/store.ts` with calls
to a real backend (Supabase is a natural fit given the rest of the stack)
and add real session-based auth.

## Contact integrations

- **WhatsApp:** floating button (`WhatsAppButton.tsx`) and a link on
  `/visit-us`. Update the phone number constant `WHATSAPP_NUMBER` in both
  files with the store's real WhatsApp Business number.
- **Google Maps:** embedded iframe on `/visit-us` using a text query —
  swap the `src` for a precise `place_id` embed once you have the exact
  pin from Google Business Profile.

## Performance notes

- `SplashScene` and `FloatingConsole` are loaded via `next/dynamic` with
  `ssr: false` so WebGL never blocks server rendering or first paint of
  page text.
- `dpr={[1, 2]}` (splash) / `[1, 1.5]` (section accents) caps device-pixel-
  ratio rendering cost on high-DPI phones.
- Swap the procedural geometry for compressed (Draco) glTF per
  `lib/3d-model-instructions.md` before shipping for the smallest real
  models bundle.
