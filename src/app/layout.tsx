import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tech Wealth | We Build Websites That Sell",
  description: "Tech Wealth - GTA themed portfolio. Business websites, e-commerce stores, landing pages.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#0b0014", color: "white", fontFamily: "Arial, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}