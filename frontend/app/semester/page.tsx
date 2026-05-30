"use client";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

export default function SemesterPage() {
  // Mock Data Awal
  const [semesters, setSemesters] = useState([
    { id: 1, name: "Ganjil 2025/2026", status: "Aktif" },
    { id: 2, name: "Genap 2025/2026", status: "Non-Aktif" },
  ]);
  const [inputBaru, setInputBaru] = useState("");

  // Fungsi tambah data simulasi
  const tambahSemester = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputBaru) return;
    setSemesters([
      ...semesters,
      { id: Date.now(), name: inputBaru, status: "Non-Aktif" }
    ]);
    setInputBaru("");
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Kelola Data Semester</h1>

      {/* Form Tambah */}
      <form onSubmit={tambahSemester} className="mb-8 flex gap-4 max-w-md">
        <input
          type="text"
          placeholder="Contoh: Ganjil 2026/2027"
          className="flex-grow p-2 border rounded-lg bg-white"
          value={inputBaru}
          onChange={(e) => setInputBaru(e.target.value)}
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700">
          <Plus size={18} /> Tambah
        </button>
      </form>

      {/* Tabel Data */}
      <div className="bg-white rounded-xl shadow-sm border overflow-hidden max-w-2xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b">
              <th className="p-4 font-semibold text-gray-600">ID</th>
              <th className="p-4 font-semibold text-gray-600">Nama Semester</th>
              <th className="p-4 font-semibold text-gray-600">Status</th>
            </tr>
          </thead>
          <tbody>
            {semesters.map((s, index) => (
              <tr key={s.id} className="border-b hover:bg-gray-50">
                <td className="p-4 text-gray-500">{index + 1}</td>
                <td className="p-4 font-medium">{s.name}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${s.status === 'Aktif' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                    {s.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}