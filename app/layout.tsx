import type { Metadata } from "next";
import { Michroma } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";

// Load Google Font Michroma
const michroma = Michroma({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-michroma",
});

export const metadata: Metadata = {
  title: "Praktikum Bab 10",
  description: "Website dengan Next.js Layout Components",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={michroma.variable}>
        {children}
      </body>
    </html>
  );
}
