import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI-COMPANY | Your AI-powered company",
  description:
    "A central AI executive coordinating ten specialist AI employees for your business.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
