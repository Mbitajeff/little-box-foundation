import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "The Little Box Foundation - Hope, Healing, and Human Connection",
  description: "Little Box Foundation restores dignity and sparks hope through consistent, compassionate outreach — serving children, youth, and families in Nairobi by meeting basic needs, creating safe spaces, and building human connection.",
  keywords: "charity, foundation, Nairobi, Kenya, community outreach, feeding programs, youth empowerment, mental wellness, volunteer",
  authors: [{ name: "The Little Box Foundation" }],
  openGraph: {
    title: "The Little Box Foundation - Hope, Healing, and Human Connection",
    description: "It Starts with a Box, But It Becomes a Movement — Of Hope, Healing, and Human Connection.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}