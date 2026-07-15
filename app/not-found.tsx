import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <p className="font-display text-7xl font-bold text-accent">404</p>
      <h1 className="mt-4 font-display text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 max-w-sm text-sm text-ink/60 dark:text-ink-dark/60">
        That page drifted off the shelf. Let&apos;s get you back to the showroom.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-accent px-7 py-3 font-display text-sm font-semibold uppercase tracking-wider text-white transition-transform hover:scale-105"
      >
        Back to Home
      </Link>
    </div>
  );
}
