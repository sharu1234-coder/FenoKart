import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";
import "./storefront.css";

export const metadata: Metadata = {
  title: {
    default: "FenoKart | Everything Your Home Deserves",
    template: "%s | FenoKart"
  },
  description:
    "Discover thoughtful home, kitchen, lifestyle, puja and learning essentials for better everyday living.",
  applicationName: "FenoKart"
};

export default function RootLayout({
  children
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}

