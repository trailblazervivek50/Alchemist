import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alchemist",
  description: "Work like tharun naik; Be like Virat Kohli; Think like a Shree Shree Krishna",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}