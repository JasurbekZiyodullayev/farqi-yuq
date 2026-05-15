import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Farqi Yuq — Ichimlik Tanlash",
  description: "Qaysi ichimlikni olishni bilmaysizmi? G'ildirak tanlaydi!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
