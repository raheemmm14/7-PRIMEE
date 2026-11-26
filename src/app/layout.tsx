import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "7 PRIMEE — Precision Gear for Every Smartphone",
  description:
    "Shop premium mobile accessories: cases, screen protectors, chargers, cables, and audio gear for iPhone, Samsung Galaxy, OnePlus, and Pixel.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      style={{
        fontFamily:
          'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      }}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
