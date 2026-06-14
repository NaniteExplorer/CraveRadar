import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://craveradar.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "CraveRadar — Find street food the moment it drops",
    template: "%s · CraveRadar",
  },
  description:
    "CraveRadar maps live street-food vendors in real time. Discover ghost drops near you, follow verified taste-makers, and never miss the good stuff.",
  keywords: [
    "street food",
    "food map",
    "real-time vendors",
    "food discovery",
    "ghost drops",
    "CraveRadar",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "CraveRadar — Find street food the moment it drops",
    description:
      "Real-time map of street-food vendors near you. Ghost drops, verified vloggers, live demand heatmaps.",
    siteName: "CraveRadar",
  },
  twitter: {
    card: "summary_large_image",
    title: "CraveRadar — Find street food the moment it drops",
    description:
      "Real-time map of street-food vendors near you. Ghost drops, verified vloggers, live demand heatmaps.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0f",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
