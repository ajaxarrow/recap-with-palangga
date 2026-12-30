import type { Metadata, Viewport } from "next";
import "@fontsource-variable/lora/wght.css";
import "@fontsource-variable/lora/wght-italic.css";
import "@fontsource/caveat/500.css";
import { recap } from "@/content/recap";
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
