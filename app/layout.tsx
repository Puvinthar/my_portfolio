import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { getProfile, getStudio } from "@/lib/content/load";
import { fontVariables } from "@/lib/fonts";
import { site } from "@/lib/site";
import "./globals.css";

export function generateMetadata(): Metadata {
  const { name } = getProfile();
  const { title, description } = getStudio();
  return {
    metadataBase: new URL(site.url),
    title: { default: title, template: `%s | ${name}` },
    description,
    openGraph: {
      type: "website",
      url: "/",
      siteName: name,
      title,
      description,
      locale: "en_GB",
      images: [{ url: "/studio/hero.webp", alt: name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/studio/hero.webp"],
    },
  };
}

export const viewport: Viewport = { themeColor: site.themeColor };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
