import type { Metadata } from "next";
import Link from "next/link";
import "vazirmatn/Vazirmatn-font-face.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "آگهی‌یار",
  description: "آگهی فریلنسری را بچسبانید و تحلیلش را ببینید.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="min-h-screen bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
        <header className="mx-auto flex max-w-3xl items-center justify-between px-4 py-5">
          <Link href="/" className="text-xl font-bold">آگهی‌یار</Link>
          <Link href="/profile" className="text-teal-700 dark:text-teal-400">پروفایل مهارت</Link>
        </header>
        <main className="mx-auto max-w-3xl px-4 pb-16">{children}</main>
      </body>
    </html>
  );
}
