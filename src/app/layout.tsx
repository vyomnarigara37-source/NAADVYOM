import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Naadvyom",
  description: "Naadvyom – where sound meets the infinite.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
