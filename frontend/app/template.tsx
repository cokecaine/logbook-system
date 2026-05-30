"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Calendar,
  BookOpen,
} from "lucide-react";

export default function Template({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // LOGIN = TANPA SIDEBAR
  if (pathname === "/login") {
    return <>{children}</>;
  }

  // SELAIN LOGIN = PAKAI SIDEBAR
  return (
    <div className="bg-gray-100 flex min-h-screen text-gray-900">
      
      <aside className="w-64 bg-slate-950 text-white p-6 flex flex-col gap-8 fixed h-full">
        <div>
          <h1 className="text-xl font-bold tracking-wider text-blue-400">
            LOGBOOK LAB
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Admin Panel v1.0
          </p>
        </div>

        <nav className="flex flex-col gap-2 flex-grow">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800"
          >
            <LayoutDashboard size={20} />
            Dashboard
          </Link>

          <Link
            href="/transaksi"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800"
          >
            <FileText size={20} />
            Form Transaksi
          </Link>

          <Link
            href="/semester"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800"
          >
            <Calendar size={20} />
            Kelola Semester
          </Link>

          <Link
            href="/buku"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800"
          >
            <BookOpen size={20} />
            Kelola Buku
          </Link>
        </nav>
      </aside>

      <main className="ml-64 flex-1 p-10">
        {children}
      </main>
    </div>
  );
}