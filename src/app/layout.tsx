import type { Metadata, Viewport } from "next";
import { Press_Start_2P, VT323 } from "next/font/google";
import "./globals.css";
import Skybox from "@/components/Skybox";

const pressStart = Press_Start_2P({
  variable: "--font-press-start",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const vt323 = VT323({
  variable: "--font-vt323",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Proyecto Dylan — Aprende programación e IA estilo Minecraft",
  description:
    "Webapp educativa para Dylan: 10 mundos para aprender programación, IA, agentes y arquitectura — al estilo Minecraft.",
  applicationName: "Proyecto Dylan",
  authors: [{ name: "Dr. Alex Mitre" }],
  keywords: [
    "programación para niños",
    "minecraft",
    "IA para niños",
    "Claude",
    "Codex",
    "Python",
    "Node",
    "agentes",
  ],
};

export const viewport: Viewport = {
  themeColor: "#5DBB46",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${pressStart.variable} ${vt323.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative no-select">
        <Skybox />
        <main className="relative z-10 flex-1 flex flex-col">{children}</main>
      </body>
    </html>
  );
}
