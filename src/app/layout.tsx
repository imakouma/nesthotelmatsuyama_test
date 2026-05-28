import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ConvexClientProvider } from "@/components/providers/ConvexClientProvider";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ChatWidget } from "@/components/ChatWidget";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ネストホテル松山 nest HOTEL Matsuyama - ホテル館内のご案内",
  description:
    "ネストホテル松山 nest HOTEL Matsuyama の館内案内サイトです（愛媛県松山市）",
  icons: {
    icon: "/logo/nest-hotel-matsuyama.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ConvexClientProvider>
          <LanguageProvider>
            {children}
            <ChatWidget />
          </LanguageProvider>
        </ConvexClientProvider>
      </body>
    </html>
  );
}
