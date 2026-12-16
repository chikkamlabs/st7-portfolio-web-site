import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ST7 Group of Companies",
  description:
    "Portfolio website for ST7 Group of Companies across technology, cybersecurity, investment, infrastructure, hospitality, education, and global networking.",
  openGraph: {
    title: "ST7 Group of Companies",
    description:
      "Innovate. Collaborate. Grow. Building Opportunities. Empowering Businesses. Creating Impact.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ST7 Group of Companies",
    description:
      "Innovate. Collaborate. Grow. Building Opportunities. Empowering Businesses. Creating Impact.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-deep-navy text-pure-white"
      >
        {children}
      </body>
    </html>
  );
}
