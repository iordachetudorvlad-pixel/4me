import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TurboMarket",
  description: "Platforma de vânzări auto ultra-rapidă",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro">
      <body className="antialiased bg-gray-900 text-white">
        {children}
      </body>
    </html>
  );
}
