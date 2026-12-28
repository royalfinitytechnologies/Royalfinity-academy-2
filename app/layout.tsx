
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Caveat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollIndicator from "@/components/ScrollIndicator";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const caveat = Caveat({
  variable: "--font-accent",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://royalfinityacademy.com"),

  title: {
    default:
      "Royalfinity Academy | Digital Marketing Institute in Delhi NCR",
    template: "%s | Royalfinity Academy",
  },

  description:
    "Learn digital marketing, performance marketing, SEO, Google Ads, Meta Ads and web development at Royalfinity Academy. Explore practical, career-focused training in Faridabad and South Delhi.",

  applicationName: "Royalfinity Academy",

  keywords: [
    "Royalfinity Academy",
    "Digital Marketing Institute",
    "Digital Marketing Institute in South Delhi",
    "Digital Marketing Institute in Faridabad",
    "Digital Marketing Course",
    "Performance Marketing Course",
    "SEO Training",
    "Google Ads Training",
    "Meta Ads Training",
    "Web Development Course",
    "MERN Stack Course",
    "PHP Full Stack Course",
  ],

  authors: [{ name: "Royalfinity Academy" }],
  creator: "Royalfinity Academy",
  publisher: "Royalfinity Academy",

  icons: {
    icon: "/fav.ico",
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

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://royalfinityacademy.com/",
    siteName: "Royalfinity Academy",
    title:
      "Royalfinity Academy | Digital Marketing & Web Development Institute",
    description:
      "Explore practical training in digital marketing, performance marketing, SEO, paid advertising and web development at Royalfinity Academy.",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Royalfinity Academy | Digital Marketing & Web Development Institute",
    description:
      "Learn digital marketing, performance marketing, SEO, paid ads and web development with Royalfinity Academy.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0A0A0C] text-white selection:bg-amber-500 selection:text-black">
        <SmoothScroll>
          <Header />
          <ScrollIndicator />
          <main className="flex-grow overflow-x-hidden w-full">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
