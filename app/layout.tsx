import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { LayoutDashboard, FileText, Calendar, BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Logbook System Lab",
  description: "Sistem Tracking Modul Praktikum",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-gray-100 flex min-h-screen text-gray-900">
        
        {/* SIDEBAR (Kiri) */}
        <aside className="w-64 bg-slate-900 text-white p-6 flex flex-col gap-8 fixed h-full">
          <div>
            <h1 className="text-xl font-bold tracking-wider text-blue-400">LOGBOOK LAB</h1>
            <p className="text-xs text-gray-400 mt-1">Admin Panel v1.0</p>
          </div>

          {/* Menu Navigasi */}
          <nav className="flex flex-col gap-2 flex-grow">
            <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors">
              <LayoutDashboard size={20} />
              <span>Dashboard</span>
            </Link>
            
            <Link href="/transaksi" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors">
              <FileText size={20} />
              <span>Form Transaksi</span>
            </Link>

            {/* SEKARANG SUDAH AKTIF: Mengarah ke /semester dan warna abu-abunya dihapus */}
            <Link href="/semester" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors">
              <Calendar size={20} />
              <span>Kelola Semester</span>
            </Link>

            {/* SEKARANG SUDAH AKTIF: Mengarah ke /buku dan warna abu-abunya dihapus */}
            <Link href="/buku" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors">
              <BookOpen size={20} />
              <span>Kelola Buku</span>
            </Link>
          </nav>

          <div className="border-t border-slate-800 pt-4 text-xs text-gray-500 text-center">
            Magang Project © 2026
          </div>
        </aside>

        {/* KONTEN HALAMAN (Kanan) */}
        <div className="flex-grow ml-64 p-10">
          {children}
        </div>

      </body>
    </html>
  );
}