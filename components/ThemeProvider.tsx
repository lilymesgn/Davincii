"use client";

// Thin wrapper around next-themes. Handles:
//  - respecting system preference on first visit
//  - persisting the user's explicit choice (localStorage, key: "theme")
//  - class-based dark mode ("dark" class on <html>) matching tailwind.config.ts
import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

// Typing props off the component itself (rather than importing from a
// package-internal path like "next-themes/dist/types") avoids build
// breaks when next-themes changes its internal file layout between
// versions — ComponentProps always matches whatever actually installed.
type ThemeProviderProps = ComponentProps<typeof NextThemesProvider>;

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange={false}
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
