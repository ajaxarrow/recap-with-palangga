import type { Metadata, Viewport } from "next";
import { recap } from "@/content/recap";
import "./fonts.css";
import "./globals.css";

export const metadata: Metadata = {
  title: recap.meta.title,
  description: recap.meta.description,
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f0d9d6",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
