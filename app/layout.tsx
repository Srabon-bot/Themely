import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Themely — Theme Customizer",
  description:
    "Themely: a theme customization interface with live storefront preview.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
