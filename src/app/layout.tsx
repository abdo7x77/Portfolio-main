import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import GoogleAnalytics from "./components/GoogleAnalytics";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Abdelrhman Ismail - Frontend Developer | React, Next.js, TypeScript Expert",
    template: "%s | Abdelrhman Ismail - Frontend Developer"
  },
  description: "Professional Frontend Developer specializing in React, Next.js, TypeScript, and modern web technologies. Creating beautiful, responsive, and user-friendly web applications. Available for hire.",
  keywords: [
    "Frontend Developer", "React Developer", "Next.js Developer", "TypeScript Developer", 
    "JavaScript Developer", "Web Development", "Portfolio", "UI/UX Developer", 
    "Responsive Design", "Modern Web Technologies", "React Expert", "Next.js Expert",
    "TypeScript Expert", "Frontend Engineer", "Web Developer Egypt", "React Portfolio",
    "Next.js Portfolio", "Hire Frontend Developer", "React Freelancer", "Web Development Services",
    "Mansoura Developer", "Egypt Web Developer", "React.js Expert", "Next.js Expert",
    "TypeScript Expert", "TailwindCSS Developer", "Frontend Engineer Egypt", "Web Developer Portfolio",
    "React Freelancer Egypt", "Next.js Freelancer", "TypeScript Freelancer", "UI Developer",
    "UX Developer", "Web App Developer", "Mobile Responsive Design", "PWA Developer",
    "Full Stack Developer", "Web Solutions", "Custom Web Development", "React Native Developer"
  ],
  authors: [{ name: "Abdelrhman Ismail", url: "" }],
  creator: "Abdelrhman Ismail",
  publisher: "Abdelrhman Ismail",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://portfolio-main-rho-three.vercel.app/"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Abdelrhman Ismail - Frontend Developer Portfolio",
    description: "Professional Frontend Developer specializing in React, Next.js, TypeScript, and modern web technologies. Creating beautiful, responsive, and user-friendly web applications.",
    url: "https://portfolio-main-rho-three.vercel.app",
    siteName: "Abdelrhman Ismail Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://portfolio-main-rho-three.vercel.app/abdo13.png", // تم التعديل هنا
        width: 1200,
        height: 630,
        alt: "Abdelrhman Ismail - Frontend Developer Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdelrhman Ismail - Frontend Developer Portfolio",
    description: "Professional Frontend Developer specializing in React, Next.js, TypeScript, and modern web technologies.",
    images: ["https://portfolio-main-rho-three.vercel.app/abdo13.png"], // تم التعديل هنا
    creator: "@abdelrhmancodee",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "Yh11JiefW7EiCWAnzpnagHkuZ4tHTTDt5NJGO9EkbvY",
  },
  category: "technology",
  classification: "Portfolio Website",
  other: {
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "apple-mobile-web-app-title": "Abdelrhman Portfolio",
    "application-name": "Abdelrhman Portfolio",
    "msapplication-TileColor": "#3b82f6",
    "theme-color": "#3b82f6",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Abdelrhman Ismail",
    "jobTitle": "Front-End Developer (React.js | Next.js)",
    "description": "Front-End Developer specializing in React.js, Next.js, TypeScript, performance optimization, and SEO. Known for strong problem-solving skills and creating responsive web applications.",
    "url": "https://abdo7x77.github.io/my-Personal-Portfolio--main",
    "image": "https://portfolio-main-rho-three.vercel.app/abdo13.png", // تم التعديل هنا
    "sameAs": [
      "https://github.com/abdo7x77",
      "https://www.linkedin.com/in/abdelrhman-ismail-42aa1525a",
      "https://wa.me/201027523303"
    ],
    "email": "abdelrhmancodee@gmail.com",
    "telephone": "+201027523303",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "El Giza",
      "addressCountry": "EG"
    },
    "knowsAbout": [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "TailwindCSS",
      "Web Development",
      "Frontend Development",
      "UI/UX Design",
      "Responsive Design",
      "Redux Toolkit",
      "Zustand",
      "Prisma",
      "PostgreSQL",
      "MongoDB",
      "REST APIs",
      "Strapi",
      "Framer Motion",
      "Figma"
    ],
    "hasOccupation": {
      "@type": "Occupation",
      "name": "Frontend Developer",
      "description": "Creating beautiful, responsive, and user-friendly web applications using modern technologies",
      "skills": ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "TailwindCSS", "Redux", "Zustand", "Prisma", "PostgreSQL"]
    },
    "alumniOf": {
      "@type": "Organization",
      "name": "Self-taught Developer"
    },
    "worksFor": {
      "@type": "Organization",
      "name": "Freelancer",
      "description": "Independent Frontend Developer"
    },
    "award": "100% Client Satisfaction",
    "nationality": "Egyptian",
    "birthPlace": "Egypt"
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#3b82f6" />
        <meta name="color-scheme" content="dark" />
        <meta name="supported-color-schemes" content="dark" />
        <meta name="google-site-verification" content="Yh11JiefW7EiCWAnzpnagHkuZ4tHTTDt5NJGO9EkbvY" />
        <GoogleAnalytics />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}