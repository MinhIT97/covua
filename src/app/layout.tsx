import type { Metadata } from "next";
import "@fontsource/lora/500.css";
import "@fontsource/lora/600.css";
import "@fontsource/lora/700.css";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "./globals.css";
import { ThemeSync } from "@/components/layout/ThemeSync";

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
    <html lang="vi">
      <body className="min-h-screen bg-background text-foreground font-sans antialiased selection:bg-gold/30 selection:text-foreground">
        <ThemeSync />
        {children}
      </body>
    </html>
  );
}
