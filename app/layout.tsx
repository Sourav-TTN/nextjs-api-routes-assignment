import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Assignment-5",
  description: "Let's try something new",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="p-2 flex flex-col min-h-screen">{children}</body>
    </html>
  );
}
