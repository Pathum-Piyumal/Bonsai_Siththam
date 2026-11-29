import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Roots of Ceylon",
  description: "සිංහලෙන් බොන්සායි කලාව ඉගෙන ගන්න.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="si">
      <body>{children}</body>
    </html>
  );
}
