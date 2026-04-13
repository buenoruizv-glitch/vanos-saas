import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VanOS — Fleet Management Platform",
  description:
    "La plataforma de referencia mundial en gestión de alquiler de autocaravanas. Gestión integral de flotas, telemetría, soporte al cliente e inteligencia de negocio.",
  keywords: [
    "autocaravanas",
    "alquiler",
    "fleet management",
    "SaaS",
    "campervan",
    "rental",
    "VanOS",
  ],
  authors: [{ name: "VanOS" }],
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body>{children}</body>
    </html>
  );
}
