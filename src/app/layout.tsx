import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ballast — Float Analysis Lab",
  description:
    "Learn to analyze and value float-driven businesses like a serious capital allocator.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
