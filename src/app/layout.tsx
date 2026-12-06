import type { Metadata } from "next";
import localFont from "next/font/local";
import { cn } from "@/lib/utils";
import "./globals.css";

const spotifyMix = localFont({
  src: [
    { path: "../../public/fonts/SpotifyMix-Thin.woff2", weight: "100", style: "normal" },
    { path: "../../public/fonts/SpotifyMix-Light.woff2", weight: "300", style: "normal" },
    { path: "../../public/fonts/SpotifyMix-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/SpotifyMix-Medium.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/SpotifyMix-Bold.woff2", weight: "700", style: "normal" },
    { path: "../../public/fonts/SpotifyMix-Extrabold.woff2", weight: "800", style: "normal" },
    { path: "../../public/fonts/SpotifyMix-Black.woff2", weight: "900", style: "normal" },
    { path: "../../public/fonts/SpotifyMix-Ultra.woff2", weight: "1000", style: "normal" },
  ],
  display: "swap",
  variable: "--font-spotify-mix",
});

export const metadata: Metadata = {
  title: "Spotagalog - Web Player: Listen to OPM music, podcasts, reels and chat with friends.",
  description: "Spotagalog is a web player that allows you to listen to OPM music, podcasts, reels, and chat with friends. Enjoy your favorite Filipino content in one place.",
  icons: {
    icon: "/main/logo-primary-icon.png"
  }
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", "font-sans", spotifyMix.variable)}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
