import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://souravchauhan.dev"),
  title: {
    default: "Sourav Chauhan | Full Stack Developer",
    template: "%s | Sourav Chauhan"
  },
  description:
    "Senior-focused developer portfolio for Sourav Chauhan, a Full Stack Developer with Laravel, React.js, Next.js, Node.js, AWS, and AI integration experience.",
  keywords: [
    "Sourav Chauhan",
    "Full Stack Developer",
    "Laravel Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "AWS Deployment"
  ],
  authors: [{ name: "Sourav Chauhan" }],
  creator: "Sourav Chauhan",
  openGraph: {
    title: "Sourav Chauhan | Full Stack Developer",
    description:
      "Building scalable web applications with modern technologies and cloud infrastructure.",
    url: "https://souravchauhan.dev",
    siteName: "Sourav Chauhan Portfolio",
    images: [
      {
        url: "/images/hero-workspace.png",
        width: 1200,
        height: 675,
        alt: "Modern developer workstation representing full stack engineering"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Sourav Chauhan | Full Stack Developer",
    description:
      "Laravel, React.js, Next.js, Node.js, AWS, and AI integrations.",
    images: ["/images/hero-workspace.png"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
