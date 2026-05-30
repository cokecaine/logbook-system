"use client"; // Wajib ada karena kita pakai tombol & state interactif
import { useState } from "react";

// Mock Data (Nanti diganti data dari Backend)
const DATA_SEMESTER = ["Ganjil 2025", "Genap 2026"];
const DATA_BUKU = [
  { id: 1, judul: "Modul Algoritma", semester: "Ganjil 2025" },
  { id: 2, judul: "Modul Struktur Data", semester: "Ganjil 2025" },
  { id: 3, judul: "Modul Jaringan Komputer", semester: "Genap 2026" },
  { id: 4, judul: "Modul Web Programming", semester: "Genap 2026" },
];

export default function TransaksiPage() {
  const [semesterTerpilih, setSemesterTerpilih] = useState("");

  // Logika Filter: Hanya ambil buku yang semesternya cocok
  const bukuFiltered = DATA_BUKU.filter(buku => buku.semester === semesterTerpilih);

  return (
    <div className="p-10 bg-white min-h-screen text-gray-900">
      <h1 className="text-2xl font-bold mb-6">Form Peminjaman Modul</h1>

      <div className="max-w-md bg-gray-50 p-6 rounded-xl shadow-sm border">
        {/* Dropdown 1: Pilih Semester */}
        <label className="block mb-2 font-medium">1. Pilih Periode Semester</label>
        <select 
          className="w-full p-2 mb-6 border rounded-lg bg-white"
          onChange={(e) => setSemesterTerpilih(e.target.value)}
        >
          <option value="">-- Pilih --</option>
          {DATA_SEMESTER.map(s => <option key={s} value={s}>{s}</option>)}
        </select>

        {/* Dropdown 2: Buku (Hanya muncul kalau semester sudah dipilih) */}
        <label className="block mb-2 font-medium">2. Pilih Buku Modul</label>
        <select 
          className="w-full p-2 border rounded-lg bg-white disabled:bg-gray-200"
          disabled={!semesterTerpilih}
        >
          <option value="">-- {semesterTerpilih ? "Pilih Buku" : "Pilih semester dulu"} --</option>
          {bukuFiltered.map(buku => (
            <option key={buku.id} value={buku.id}>{buku.judul}</option>
          ))}
        </select>

        <button className="w-full mt-8 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
          Simpan Transaksi
        </button>
      </div>
    </div>
  );
}