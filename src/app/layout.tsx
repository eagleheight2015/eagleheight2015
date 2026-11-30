
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

import Header from "@/app/components/Layout/Header";
import Footer from "@/app/components/Layout/Footer";
import ScrollToTop from "@/app/components/ScrollToTop";

const font = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = "https://eagleheighttech.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default:
      "Eagle's Height Institute | Science & Advanced Technology in Juba",
    template: "%s | Eagle's Height Institute",
  },

  description:
    "Eagle's Height Institute for Science & Advanced Technology in Juba, South Sudan. Explore computer training, English and Arabic languages, academic coaching, audio editing, and accounting programmes. Apply for admission today.",

  applicationName: "Eagle's Height Institute",

  keywords: [
    "Eagle's Height Institute",
    "Eagle Height Institute",
    "Computer Training in Juba",
    "Computer Courses in South Sudan",
    "English Language Training in Juba",
    "Arabic Language Courses",
    "Academic Coaching in Juba",
    "Audio Editing Training",
    "Financial Accounting Courses",
    "Education in South Sudan",
    "Technical Institute in Juba",
    "Science and Advanced Technology",
  ],

  authors: [
    {
      name: "Eagle's Height Institute",
      url: siteUrl,
    },
  ],

  creator: "Eagle's Height Institute",
  publisher: "Eagle's Height Institute",

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: [
      { url: "/favicon.ico" },
      {
        url: "/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },

  manifest: "/site.webmanifest",

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Eagle's Height Institute",
    title:
      "Eagle's Height Institute | Science & Advanced Technology",
    description:
      "Build your skills and shape your future. Explore practical training, language programmes, academic coaching, and professional courses in Juba, South Sudan.",
    images: [
      {
        url: "/images/logo.png",
        width: 512,
        height: 512,
        alt: "Eagle's Height Institute Logo",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Eagle's Height Institute",
    description:
      "Learn practical skills, improve your knowledge, and prepare for a brighter future in Juba, South Sudan.",
    images: ["/images/logo.png"],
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

  category: "education",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={font.className}>
        <Header />
        {children}
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
