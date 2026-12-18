import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";
import { SiteContentProvider } from "@/components/SiteContentProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Black List Travel Hub | Private Kerala & Tamil Nadu Journeys",
    template: "%s | Black List Travel Hub",
  },
  description:
    "Plan private Kerala and Tamil Nadu holidays, handpicked stays, and custom-paced itineraries with Black List Travel Hub.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)] antialiased">
        <SiteContentProvider>
          {children}
          <WhatsAppFloatingButton />
        </SiteContentProvider>
      </body>
    </html>
  );
}
