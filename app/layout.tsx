import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "./components/sidebar";

export const metadata: Metadata = {
  title: "Tae Won Han - Portfolio",
  description:
    "NUS Computer Science student focused on data analytics, business analysis, KPI reporting, dashboards, ETL workflows, and finance-oriented analytical work.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex bg-white text-gray-900">
        <Sidebar />
        <main className="flex-1 md:ml-56 pt-16 md:pt-0">
          {children}
        </main>
      </body>
    </html>
  );
}
