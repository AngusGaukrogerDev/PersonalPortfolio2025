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
  title: "Angus Gaukroger - Software Engineer & Full-Stack Developer",
  description: "Experienced Software Engineer specializing in .NET, React, and full-stack development. Currently at True Group, founder of Pitahaya Labs. Expert in C#, Blazor, Next.js, Vue.js, and cloud technologies. Available for remote software development projects.",
  keywords: [
    "Software Engineer",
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
  openGraph: {
    title: "Angus Gaukroger - Software Engineer & Full-Stack Developer",
    description: "Experienced Software Engineer specializing in .NET, React, and full-stack development. Currently at True Group, founder of Pitahaya Labs.",
    url: "https://angusgaukroger.com",
    siteName: "Angus Gaukroger Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Angus Gaukroger - Software Engineer & Full-Stack Developer",
    description: "Experienced Software Engineer specializing in .NET, React, and full-stack development.",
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
