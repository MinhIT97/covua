import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://covua.minhnv.work"
  ),
  title: "CHESS ACADEMY 3D — Learn. Play. Master.",
  description:
    "An interactive 3D chess academy where beginners learn chess from zero through hands-on lessons, Stockfish AI coaching, and tactical training.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/brand/logo-mark.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "CHESS ACADEMY 3D — Learn. Play. Master.",
    description:
      "Interactive 3D chess learning platform with Staunton pieces, guided lessons, and Stockfish 19 coaching.",
    images: [{ url: "/brand/logo-512.png", width: 512, height: 512 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen bg-[#151719] text-[#F2EBDD] font-sans antialiased selection:bg-[#C6A56B]/30 selection:text-[#F2EBDD]">
        {children}
      </body>
    </html>
  );
}
