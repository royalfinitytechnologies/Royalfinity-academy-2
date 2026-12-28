import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Royalfinity Academy | Our Mission, Vision & Training",
  description:
    "Discover Royalfinity Academy, a skill-focused institute offering practical training in digital marketing, web development and performance marketing to help students build successful careers.",

  alternates: {
    canonical: "https://royalfinityacademy.com/about",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://royalfinityacademy.com/about",
    siteName: "Royalfinity Academy",
    title: "About Royalfinity Academy | Our Mission, Vision & Training",
    description:
      "Know more about Royalfinity Academy, our approach to practical learning, industry-focused training and career development.",
  },

  twitter: {
    card: "summary",
    title: "About Royalfinity Academy | Our Mission, Vision & Training",
    description:
      "Learn about Royalfinity Academy and our mission to build industry-ready skills through practical training.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
