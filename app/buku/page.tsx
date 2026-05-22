"use client";
import { BookOpen, Layers } from "lucide-react";

export default function BukuPage() {
  // Mock Data Buku & Relasi Semesternya
  const daftarBuku = [
    { id: 1, judul: "Modul Algoritma", semester: "Ganjil 2025/2026", stok: 45 },
    { id: 2, judul: "Modul Struktur Data", semester: "Ganjil 2025/2026", stok: 12 },
    { id: 3, judul: "Modul Jaringan Komputer", semester: "Genap 2025/2026", stok: 50 },
    { id: 4, judul: "Modul Web Programming", semester: "Genap 2025/2026", stok: 5 }, // Stok menipis
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Daftar Modul Praktikum</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {daftarBuku.map((buku) => (
          <div key={buku.id} className="bg-white p-6 rounded-xl shadow-sm border flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2 text-blue-600 mb-2">
                <BookOpen size={20} />
                <h3 className="font-bold text-lg text-gray-900">{buku.judul}</h3>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-gray-500">
                <Layers size={14} />
                <span>{buku.semester}</span>
              </div>
            </div>
            
            <div className="text-right">
              <span className="text-xs text-gray-400 block mb-1">Sisa Stok</span>
              <span className={`text-xl font-bold px-3 py-1 rounded-lg ${buku.stok <= 10 ? 'bg-red-100 text-red-700 animate-pulse' : 'bg-gray-100 text-gray-800'}`}>
                {buku.stok} Pcs
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}