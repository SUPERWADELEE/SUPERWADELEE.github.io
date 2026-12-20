import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://wadelee.dev"),
  title: {
    default: "李威德 Wade Lee｜Backend Engineer",
    template: "%s｜Wade Lee",
  },
  description: "李威德（Wade Lee）的後端工程作品集。具近 5 年後端開發經驗，以 Java Spring Boot 為主，兼具 PHP Laravel、Node.js 與 PostgreSQL 實務經驗，專注金流整合、Webhook、資料一致性、併發控制及雲端部署。",
  applicationName: "Wade Lee Portfolio",
  authors: [{ name: "李威德 Wade Lee", url: "https://wadelee.dev" }],
  creator: "李威德 Wade Lee",
  publisher: "李威德 Wade Lee",
  keywords: ["李威德", "Wade Lee", "Backend Engineer", "Java", "Spring Boot", "Node.js", "TypeScript", "PHP", "Laravel", "PostgreSQL", "Webhook", "Payment", "EMG", "Signal Processing", "Machine Learning"],
  alternates: {
    canonical: "/",
    languages: {
      "zh-TW": "/",
      en: "/en",
    },
  },
  openGraph: {
    type: "profile",
    locale: "zh_TW",
    url: "/",
    siteName: "Wade Lee Portfolio",
    title: "李威德 Wade Lee｜Backend Engineer",
    description: "後端工程作品集：Java Spring Boot、PHP Laravel、Node.js、支付整合、資料一致性、併發控制與雲端部署。",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Wade Lee Backend Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "李威德 Wade Lee｜Backend Engineer",
    description: "後端工程作品集：Java Spring Boot、PHP Laravel、Node.js、支付整合、資料一致性、併發控制與雲端部署。",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const requestHeaders = await headers();
  const language = requestHeaders.get("x-portfolio-locale") === "en" ? "en" : "zh-Hant";

  return (
    <html lang={language}>
      <body>{children}</body>
    </html>
  );
}
