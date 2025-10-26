import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
// 1. Import the ThemeProvider
import { ThemeProvider } from "./components/theme-provider";
import { OrganizationSchema, LocalBusinessSchema, WebSiteSchema } from "./components/structured-data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://taaza.com'), // Update with your actual domain
  title: {
    default: "Taaza - Fresh Meat Delivery | Premium Quality Chicken, Mutton & Fish",
    template: "%s | Taaza - Fresh Meat Delivery"
  },
  description: "Order fresh, premium quality meat online. Taaza delivers hand-selected chicken, mutton, fish, and seafood to your doorstep in 30 minutes. 100% FSSAI certified, ethically sourced from local farms. Download our app for exclusive deals!",
  keywords: [
    "fresh meat delivery",
    "online meat shop",
    "chicken delivery",
    "mutton delivery",
    "fish delivery",
    "seafood delivery",
    "fresh chicken online",
    "buy meat online India",
    "FSSAI certified meat",
    "premium meat delivery",
    "Taaza meat",
    "fresh meat Mumbai",
    "halal meat online",
    "ready to cook meat"
  ],
  authors: [{ name: "Taaza" }],
  creator: "Taaza",
  publisher: "Taaza",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://taaza.com",
    siteName: "Taaza - Fresh Meat Delivery",
    title: "Taaza - Fresh Meat Delivery | Premium Quality Chicken, Mutton & Fish",
    description: "Order fresh, premium quality meat online. Delivered to your doorstep in 30 minutes. 100% FSSAI certified, ethically sourced.",
    images: [
      {
        url: "/og-image.jpg", // You'll need to add this image
        width: 1200,
        height: 630,
        alt: "Taaza - Fresh Meat Delivery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Taaza - Fresh Meat Delivery | Premium Quality Chicken, Mutton & Fish",
    description: "Order fresh, premium quality meat online. Delivered in 30 minutes. 100% FSSAI certified.",
    images: ["/twitter-image.jpg"], // You'll need to add this image
    creator: "@taaza", // Update with your actual Twitter handle
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: "your-google-verification-code", // Add your Google Search Console verification code
    // yandex: "your-yandex-verification-code",
    // bing: "your-bing-verification-code",
  },
  alternates: {
    canonical: "https://taaza.com",
  },
  category: "Food & Beverages",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // 2. Add suppressHydrationWarning
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Structured Data for SEO */}
        <OrganizationSchema />
        <LocalBusinessSchema />
        <WebSiteSchema />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* 3. Wrap your children with the ThemeProvider */}
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          storageKey="taaza-theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}