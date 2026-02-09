import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
// @ts-ignore: side-effect import of global CSS without type declarations
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["200","300","400","500","600","700","800"],
  variable: "--font-bricolage",
});

export const metadata: Metadata = {
  title: "RebeBook",
  description: "Una historia de amor en proceso de construcción",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bricolage.variable} ${bricolage.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
