import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ProvidersWrapper } from './providers-wrapper'

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Wisdomous - Agentic Product Management Platform",
  description: "AI agents that simulate every stakeholder to get requirements right. Stop building the wrong thing faster. Join the waitlist for early access.",
  openGraph: {
    title: "Wisdomous - Agentic Product Management Platform",
    description: "AI agents that simulate every stakeholder to get requirements right. Stop building the wrong thing faster. Join the waitlist for early access.",
    url: "https://waitlist.wisdomous.io",
    siteName: "Wisdomous",
    images: [
      {
        url: "https://waitlist.wisdomous.io/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wisdomous - Agentic Product Management Platform",
    description: "AI agents that simulate every stakeholder to get requirements right. Stop building the wrong thing faster. Join the waitlist for early access.",
    images: ["https://waitlist.wisdomous.io/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ProvidersWrapper>
          {children}
        </ProvidersWrapper>
      </body>
    </html>
  );
}