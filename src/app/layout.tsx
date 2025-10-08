import type { Metadata } from "next";
import { Raleway, Lora } from "next/font/google";
import "./globals.css";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Angus Gaukroger - Software Developer",
  description: "Experienced Software Developer specializing in .NET, React, and full-stack development. Currently at True Group, founder of Pitahaya Labs. Expert in C#, Blazor, Next.js, Vue.js, and cloud technologies. Available for software development projects.",
  keywords: [
    "Software Developer",
    "Full-Stack Developer", 
    ".NET Developer",
    "C# Developer",
    "React Developer",
    "Next.js Developer",
    "Blazor Developer",
    "Vue.js Developer",
    "Remote Developer",
    "Software Development",
    "Web Development",
    "API Development",
    "Microservices",
    "Azure",
    "Docker",
    "CI/CD"
  ],
  authors: [{ name: "Angus Gaukroger" }],
  creator: "Angus Gaukroger",
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" }
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }
    ],
    other: [
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" }
    ]
  },
  openGraph: {
    title: "Angus Gaukroger - Software Developer",
    description: "Experienced Software Developer specializing in .NET, React, and full-stack development. Currently at True Group, founder of Pitahaya Labs.",
    url: "https://angusgaukroger.com",
    siteName: "Angus Gaukroger Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Angus Gaukroger - Software Developer",
    description: "Experienced Software Developer specializing in .NET, React, and full-stack development.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${raleway.variable} ${lora.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
