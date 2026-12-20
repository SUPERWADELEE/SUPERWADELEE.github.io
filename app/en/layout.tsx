import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Wade Lee | Backend Engineer" },
  description: "Wade Lee's backend engineering portfolio. Four-plus years of experience with TypeScript, Node.js, PHP, Laravel, and PostgreSQL, focused on payment integration, webhook reliability, data consistency, concurrency control, and cloud delivery.",
  authors: [{ name: "Wade Lee", url: "https://wadelee.dev/en" }],
  creator: "Wade Lee",
  publisher: "Wade Lee",
  keywords: ["Wade Lee", "Backend Engineer", "Node.js", "TypeScript", "PHP", "Laravel", "PostgreSQL", "Webhook", "Payment Integration"],
  alternates: {
    canonical: "/en",
    languages: {
      "zh-TW": "/",
      en: "/en",
    },
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "/en",
    siteName: "Wade Lee Portfolio",
    title: "Wade Lee | Backend Engineer",
    description: "Backend engineering portfolio: TypeScript, Node.js, PHP, Laravel, payment integration, data consistency, concurrency control, and cloud delivery.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Wade Lee, Backend Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wade Lee | Backend Engineer",
    description: "Backend engineering portfolio: TypeScript, Node.js, PHP, Laravel, payment integration, data consistency, concurrency control, and cloud delivery.",
    images: ["/og.png"],
  },
};

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
