import type { Metadata } from "next";
import localFont from "next/font/local";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import IntroLoader from "@/components/IntroLoader";
import "./globals.css";

const inter = localFont({
  src: "../fonts/Inter.woff2",
  variable: "--font-inter",
  weight: "400 700",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jeffmariano.com"),
  icons: {
    icon: [
      { url: "/images/fivicon.png", media: "(prefers-color-scheme: light)" },
      { url: "/images/fivicon-white.png", media: "(prefers-color-scheme: dark)" },
    ],
    apple: "/images/apple-touch-icon.png",
  },
  title: {
    default: "Jeff Mariano — AI Adoption & Agent Experience Design",
    template: "%s | Jeff Mariano",
  },
  description:
    "I help organizations build AI that their teams and customers actually adopt, using behavioral design and rapid experiments.",
  openGraph: {
    title: "Jeff Mariano — AI Adoption & Agent Experience Design",
    description:
      "I help organizations build AI that their teams and customers actually adopt, using behavioral design and rapid experiments.",
    url: "https://jeffmariano.com",
    siteName: "Jeff Mariano Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jeff Mariano — AI Adoption & Agent Experience Design",
    description:
      "I help organizations build AI that their teams and customers actually adopt, using behavioral design and rapid experiments.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} antialiased`}
      >
        <GoogleAnalytics />
        <IntroLoader />
        {children}
      </body>
    </html>
  );
}
