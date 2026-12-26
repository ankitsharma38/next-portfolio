import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Ankit Sharma | Software Development Engineer",
  description:
    "Software Development Engineer skilled in Python, FastAPI, Next.js, PostgreSQL, Docker, and production AI agent systems.",
  keywords: [
    "Ankit Sharma",
    "Software Development Engineer",
    "Python",
    "FastAPI",
    "Next.js",
    "React",
    "TypeScript",
    "AI Agents",
    "LangChain",
  ],
  authors: [{ name: "Ankit Sharma" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Ankit Sharma | Software Development Engineer",
    description:
      "Software Development Engineer skilled in Python, FastAPI, Next.js, PostgreSQL, Docker, and production AI agent systems.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ankit Sharma | Software Development Engineer",
    description:
      "Software Development Engineer skilled in Python, FastAPI, Next.js, PostgreSQL, Docker, and production AI agent systems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
          >
            {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
