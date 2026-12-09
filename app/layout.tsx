import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://portfilo-three-sigma.vercel.app/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Arijit Baksi | Software Developer",
    template: "%s | Arijit Baksi"
  },
  description:
    "Developer portfolio for Arijit Baksi, a B.Tech student at Kalyani Government Engineering College focused on software development, web development, algorithms, and problem solving.",
  keywords: [
    "Arijit Baksi",
    "Software Developer",
    "Developer Portfolio",
    "React",
    "Kalyani Government Engineering College"
  ],
  authors: [{ name: "Arijit Baksi" }],
  creator: "Arijit Baksi",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Arijit Baksi | Software Developer",
    description:
      "Building intelligent software and modern digital experiences through code, creativity, and continuous learning.",
    siteName: "Arijit Baksi Portfolio"
  },
  twitter: {
    card: "summary_large_image",
    title: "Arijit Baksi | Software Developer",
    description:
      "Building intelligent software and modern digital experiences through code, creativity, and continuous learning."
  },
  icons: {
    icon: "/favicon.svg"
  }
};

export const viewport: Viewport = {
  themeColor: "#050816",
  colorScheme: "dark"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
