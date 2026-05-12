import type { Metadata } from "next";
import { Noto_Sans_JP, Oswald, Padauk, Almarai } from "next/font/google";
import "./globals.css";

const notoSansJp = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

const padauk = Padauk({
  variable: "--font-padauk",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const almarai = Almarai({
  variable: "--font-almarai",
  subsets: ["arabic"],
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  title: "株式会社切札 | kirifuda inc.",
  description: "kirifuda is a creative company based in tokyo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${notoSansJp.variable} ${oswald.variable} ${padauk.variable} ${almarai.variable}`}>
      <body className="antialiased overflow-x-hidden w-full min-h-screen">
        {children}
      </body>
    </html>
  );
}
