import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

function getMetadataBase(): URL {
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
  }
  if (process.env.VERCEL_URL) {
    return new URL(`https://${process.env.VERCEL_URL}`);
  }
  return new URL("http://localhost:3000");
}

export const viewport: Viewport = {
  themeColor: "#F8F1E7",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: "RK. — Richa Kumari | Data Scientist & AI/ML Engineer Portfolio",
  description:
    "Portfolio of Richa Kumari, a B.Tech student and aspiring Data Scientist & AI Developer building data-driven, real-world solutions using ML, analytics and scalable applications.",
  keywords: [
    "Richa Kumari",
    "Data Scientist",
    "ML Engineer",
    "AI Developer",
    "Portfolio",
    "Python",
    "Machine Learning",
    "Nagpur",
  ],
  authors: [{ name: "Richa Kumari" }],
  openGraph: {
    siteName: "RK. Portfolio",
    title: "RK. — Richa Kumari | Data Scientist & AI/ML Engineer",
    description:
      "Turning complex data into meaningful decisions. Explore featured ML, analytics, and engineering projects by Richa Kumari.",
    type: "website",
    images: [
      {
        url: "/images/hero-workspace.jpg",
        width: 1248,
        height: 832,
        alt: "RK. — Richa Kumari Data Science & AI/ML Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RK. — Richa Kumari | Data Scientist & AI/ML Engineer",
    description:
      "Turning complex data into meaningful decisions. Explore featured ML, analytics, and engineering projects by Richa Kumari.",
    images: ["/images/hero-workspace.jpg"],
  },
  robots: {
    index: true,
    follow: true,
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
      suppressHydrationWarning
      className={`${playfair.variable} ${inter.variable} ${jakarta.variable}`}
    >
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-[#F8F1E7] text-[#171B16]"
      >
        {children}
      </body>
    </html>
  );
}
