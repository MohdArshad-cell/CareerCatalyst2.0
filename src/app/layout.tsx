import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { FloatingChat } from "@/components/FloatingChat";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Career Catalyst | Done-For-You US Job Applications & ATS Resumes",
  description:
    "Stop spending 20 hours a week on Workday. We create role-specific ATS resumes (PDF + .docx), optimize your LinkedIn for US recruiters, and manually submit JD-tailored job applications with a live tracker.",
  openGraph: {
    title: "Career Catalyst | Done-For-You US Job Applications & ATS Resumes",
    description:
      "Role-specific ATS resumes (PDF + .docx), LinkedIn Recruiter SEO, and manual JD-tailored US job applications tracked live in Google Sheets.",
    images: ["/hero-mockup.webp"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Career Catalyst | Done-For-You US Job Applications & ATS Resumes",
    description:
      "Stop spending 20 hours a week on Workday. Manual JD-tailored US job applications, role-specific ATS resumes (PDF + .docx), and LinkedIn SEO.",
    images: ["/hero-mockup.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} antialiased dark scroll-smooth`}>
      <body className="min-h-screen bg-background text-foreground font-sans relative overflow-x-hidden">
        <Navbar />
        {children}
        <FloatingChat />
      </body>
    </html>
  );
}
