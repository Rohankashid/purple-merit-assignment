import type { Metadata, Viewport } from "next";
import { DM_Sans, Figtree, Geist, Geist_Mono, Urbanist } from "next/font/google";
import { AppStateProvider } from "@/lib/app-state";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Creators.app — Creator Login, Onboarding & 1:1 Bookings",
    template: "%s | Creators.app",
  },
  description:
    "Sign in, customize your creator storefront, and manage 1:1 paid video and voice call bookings with fans and brands on Creators.app.",
  keywords: [
    "Creators.app",
    "creator platform",
    "1:1 bookings",
    "creator storefront",
    "paid video calls",
    "brand collaborations",
  ],
  authors: [{ name: "Creators.app" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Creators.app",
    title: "Creators.app — Creator Login & 1:1 Bookings",
    description:
      "Get paid for your time and let brands come to you. Manage 1:1 call requests, availability, and your creator website.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Creators.app — Creator Login & 1:1 Bookings",
    description:
      "Get paid for your time and let brands come to you. Manage 1:1 call requests and availability.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${figtree.variable} ${dmSans.variable} ${urbanist.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white text-gray-900 flex flex-col selection:bg-gray-900 selection:text-white">
        <AppStateProvider>{children}</AppStateProvider>
      </body>
    </html>
  );
}
