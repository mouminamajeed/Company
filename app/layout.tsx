import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL('https://agency.com'),
  title: {
    default: "Agency | Web Design & Development",
    template: "%s | Agency"
  },
  description: "A design-focused web agency helping startups and growing businesses craft stunning, high-performance websites that drive real results. From strategy to launch — we handle it all.",
  keywords: ["web design", "web development", "UI/UX design", "digital agency", "startup websites", "SaaS design"],
  authors: [{ name: "Agency" }],
  creator: "Agency",
  alternates: {
    canonical: './',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://agency.com',
    siteName: 'Agency',
    title: 'Agency | Web Design & Development',
    description: 'A design-focused web agency helping startups and growing businesses craft stunning, high-performance websites.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Agency - Web Design & Development',
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Agency | Web Design & Development',
    description: 'A design-focused web agency helping startups and growing businesses craft stunning, high-performance websites.',
    creator: '@agency',
    images: ['/og-image.png'],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <JsonLd />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
