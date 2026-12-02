import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Student Profile Management",
  description: "Student Profile Management System using Next.js",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}