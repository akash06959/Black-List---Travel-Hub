import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-dm-serif",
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
    <html lang="en" className={`${dmSans.variable} ${dmSerif.variable}`}>
      <body className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)] antialiased">
        {children}
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}
