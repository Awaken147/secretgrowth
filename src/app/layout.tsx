import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SecretGrowth — India's Most Trusted Instagram Growth Service",
  description:
    "Get real Instagram followers, likes, views & more at India's cheapest rates. Non-drop guarantee, instant delivery, real Indian audience. Order now on WhatsApp.",
  keywords: [
    "SecretGrowth",
    "Instagram followers India",
    "buy Instagram likes India",
    "Instagram growth service",
    "real Indian followers",
    "non-drop followers",
    "Instagram views",
    "Instagram story views",
    "cheapest Instagram followers",
    "Instagram marketing India",
  ],
  authors: [{ name: "SecretGrowth" }],
  icons: {
    icon: [
      { url: "/favicon.ico", type: "image/x-icon" },
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
    ],
  },
  openGraph: {
    title: "SecretGrowth — India's #1 Instagram Growth Service",
    description:
      "Real followers, likes & views at the cheapest rates in India. Non-drop guaranteed. Instant delivery.",
    type: "website",
    locale: "en_IN",
    siteName: "SecretGrowth",
  },
  twitter: {
    card: "summary_large_image",
    title: "SecretGrowth — India's #1 Instagram Growth Service",
    description:
      "Real followers, likes & views at the cheapest rates. Non-drop guaranteed.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-cyber-darker text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
