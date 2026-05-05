import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Think FWD Consulting Services",
  description:
    "Empowering Chartered Accountants, Finance Experts & Business Professionals with Career Opportunities That Truly Match Their Potential.",
  robots: {
    index: false, // noindex
    follow: false, // nofollow
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      "max-video-preview": -1,
      "max-image-preview": "none",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico", // ensure file exists at app/favicon.ico or public/favicon.ico
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
