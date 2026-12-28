import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Why Choose Royalfinity Academy | Practical Skill-Based Training",
  description:
    "Choose Royalfinity Academy for practical, industry-focused training in Digital Marketing, Performance Marketing and Web Development. Learn with hands-on projects and build career-ready skills.",

  alternates: {
    canonical: "https://royalfinityacademy.com/why-us",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://royalfinityacademy.com/why-us",
    siteName: "Royalfinity Academy",
    title: "Why Choose Royalfinity Academy | Practical Skill-Based Training",
    description:
      "Discover why students choose Royalfinity Academy for practical learning, industry-focused training and career-oriented skill development.",
  },

  twitter: {
    card: "summary",
    title: "Why Choose Royalfinity Academy",
    description:
      "Explore the benefits of learning Digital Marketing and Web Development at Royalfinity Academy.",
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

export default function WhyUsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
