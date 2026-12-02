import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://revathi-ev-portfolio.netlify.app"),
  title: "Revathi Eedala Venkatesulu | Software, AI & Cloud",
  description:
    "Revathi Eedala Venkatesulu is a computer science graduate student at California State University, Long Beach, with software development experience at IBM, RenderEase, and CSULB.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Revathi Eedala Venkatesulu",
    "software development",
    "generative AI",
    "backend engineering",
    "cloud computing",
    "California State University Long Beach",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Revathi Eedala Venkatesulu | Software, AI & Cloud",
    description:
      "Computer science graduate student at CSULB with experience in software development, enterprise automation, AI, backend systems, and cloud technologies.",
    siteName: "Revathi Eedala Venkatesulu Portfolio",
    url: "/",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/revathi.jpg",
        alt: "Revathi Eedala Venkatesulu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Revathi Eedala Venkatesulu | Software, AI & Cloud",
    description:
      "Computer science graduate student at CSULB with experience in software development, enterprise automation, AI, backend systems, and cloud technologies.",
    images: ["/images/revathi.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#070912",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
