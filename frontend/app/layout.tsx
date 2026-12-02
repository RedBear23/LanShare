
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LanShare | انتقال فایل",
  description: "انتقال فایل بین کامپیوتر و موبایل در شبکه محلی",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
