import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeContextProvider } from "@/context/ThemeContext";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "FraudShield – Ad Fraud & Identity Platform",
  description:
    "Unified dashboard for Ad Fraud Detection and User Identity Verification",
  icons: {
    icon: "/M_FILTER_FAV_ICON.png",
    shortcut: "/M_FILTER_FAV_ICON.png",
    apple: "/M_FILTER_FAV_ICON.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, geist.variable)}
    >
      <body className="antialiased">
        <ThemeProvider>
          <ThemeContextProvider>{children}</ThemeContextProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
