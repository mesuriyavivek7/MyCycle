import type { Metadata } from "next";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
  title: "My Cycle",
  description: "Girls Menstrual Cup Selling site",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <CartProvider>
      <html lang="en">
        <body
          className={`antialiased scroll-smooth`}
        >
          {children}
        </body>
      </html>
     </CartProvider>
    </ClerkProvider>
  );
}
