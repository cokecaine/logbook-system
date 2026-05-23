export default function DashboardPage() {
  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold text-blue-600">
        Dashboard Logbook Modul
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="p-6 bg-white shadow rounded-lg border-l-4 border-blue-500">
          <h2 className="text-gray-500 uppercase text-xs font-bold">
            Total Modul
          </h2>
          <p className="text-2xl font-semibold">120</p>
        </div>

        <div className="p-6 bg-white shadow rounded-lg border-l-4 border-green-500">
          <h2 className="text-gray-500 uppercase text-xs font-bold">
            Semester Aktif
          </h2>
          <p className="text-2xl font-semibold">Ganjil 2026</p>
        </div>
      </div>
    </main>
  );
}