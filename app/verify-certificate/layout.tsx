import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verify Certificate | Royalfinity Academy",
  description:
    "Verify a course completion certificate issued by Royalfinity Academy. Enter your certificate details to check its authenticity.",

  alternates: {
    canonical: "https://royalfinityacademy.com/verify-certificate",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://royalfinityacademy.com/verify-certificate",
    siteName: "Royalfinity Academy",
    title: "Verify Certificate | Royalfinity Academy",
    description:
      "Check the authenticity of a course completion certificate issued by Royalfinity Academy through our certificate verification page.",
  },

  twitter: {
    card: "summary",
    title: "Verify Certificate | Royalfinity Academy",
    description:
      "Verify the authenticity of your Royalfinity Academy course completion certificate.",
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

export default function VerifyCertificateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
