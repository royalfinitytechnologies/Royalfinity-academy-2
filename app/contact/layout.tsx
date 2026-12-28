import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Royalfinity Academy | Enquire About Our Courses",
  description:
    "Get in touch with Royalfinity Academy for admissions, course details and career guidance. Contact us to enquire about Digital Marketing, Performance Marketing and Web Development courses.",

  alternates: {
    canonical: "https://royalfinityacademy.com/contact",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://royalfinityacademy.com/contact",
    siteName: "Royalfinity Academy",
    title: "Contact Royalfinity Academy | Enquire About Our Courses",
    description:
      "Have questions about our courses or admissions? Contact Royalfinity Academy for course information and guidance.",
  },

  twitter: {
    card: "summary",
    title: "Contact Royalfinity Academy | Enquire About Our Courses",
    description:
      "Contact Royalfinity Academy for admissions, course details and career guidance.",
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

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
