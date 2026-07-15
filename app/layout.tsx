import type { Metadata } from "next";
import { Inter, Rajdhani } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import SplashScreen from "@/components/SplashScreen";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-rajdhani",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DaVinci PlayStation & Electronics | Addis Ababa, Ethiopia",
  description:
    "Ethiopia's home for PlayStation and premium electronics. Visit our Bole Road showroom, meet the team, and explore Ethiopia's gaming culture.",
  keywords: ["PlayStation Ethiopia", "DaVinci store", "gaming Addis Ababa", "PS5 Ethiopia", "electronics store Ethiopia"],
  openGraph: {
    title: "DaVinci PlayStation & Electronics",
    description: "Ethiopia's home for PlayStation and premium electronics.",
    locale: "en_ET",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${rajdhani.variable} font-body`}>
        <ThemeProvider>
          {/* Splash sits above everything at z-100 and self-removes via
              localStorage; the main site underneath mounts immediately
              but is visually covered until dismissal, so there's no
              layout jump when it disappears. */}
          <SplashScreen />
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <WhatsAppButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
