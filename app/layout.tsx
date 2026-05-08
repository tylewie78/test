import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ty Lewis — Speaker, Consultant, Mentor",
  description:
    "Ty Lewis helps leaders, organizations, and emerging talent cut through the noise—with strategy rooted in lived experience.",
  openGraph: {
    title: "Ty Lewis — Speaker, Consultant, Mentor",
    description:
      "Real talk. Real results. Ty Lewis is a sought-after speaker, business consultant, and mentor.",
    url: "https://tylewie.com",
    siteName: "Ty Lewis",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
