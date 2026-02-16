import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google"; // Using Montserrat for headings like reference
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });

export const metadata: Metadata = {
  title: "Anjali Minakshi | Full-Stack Developer",
  description: "Portfolio of Anjali Minakshi - Full Stack Developer specializing in MERN stack.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${montserrat.variable} antialiased bg-background text-foreground`}>
        {children}
      </body>
    </html>
  );
}
