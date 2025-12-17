import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "SAaS EDJE - Empowering B2B SaaS & AI Growth",
  description:
    "Transform your business with AI-powered sales optimization, customer engagement automation, and expert consulting services",
  icons: {
    icon: "/theme/images/inc/logo512x512.png",
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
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
        <link rel="stylesheet" href="/css3.0/default.css" />
        <link rel="stylesheet" href="/css3.0/custom.css" />
        <link rel="stylesheet" href="/css3.0/custom_fonts.css" />
        <link rel="stylesheet" href="/css3.0/utility.css" />
        <link rel="stylesheet" href="/css3.0/animates.css" />
        <link rel="stylesheet" href="/css3.0/intro.css" />
        <link rel="stylesheet" href="/css3.0/mobirize_icons.css" />
        <link rel="stylesheet" href="/css3.0/vector_icons.css" />
        <link rel="stylesheet" href="/css3.0/flexcrollstyles.css" />
        <link rel="stylesheet" href="/css3.0/postform.css" />
        <link rel="stylesheet" href="/css3.0/toggle.css" />
        <link rel="stylesheet" href="/css3.0/mobile-responsive.css" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
        />
      </head>
      <body suppressHydrationWarning={true}>
        {children}
        <Script src="/js/jquery-2.1.4.min.js" strategy="beforeInteractive" />
        <Script src="/css3.0/flexcroll.js" strategy="afterInteractive" />
        <Script src="/js/motion.js" strategy="afterInteractive" />
        <Script src="/js/web.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
