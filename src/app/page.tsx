import Link from "next/link";

const students = [
  { name: "Ahmed Khan", batch: "2024-A", amountDue: "PKR 5,000" },
  { name: "Sara Ali", batch: "2024-B", amountDue: "PKR 12,500" },
  { name: "Bilal Sheikh", batch: "2023-C", amountDue: "PKR 0" },
  { name: "Zainab Fatima", batch: "2024-A", amountDue: "PKR 15,000" },
  { name: "Hassan Ali", batch: "2023-C", amountDue: "PKR 7,500" },
  { name: "Ayesha Khan", batch: "2024-B", amountDue: "PKR 0" },
];

const cards = [
  { label: "PENDING FEES", value: "PKR 47,500", className: "text-red-600" },
  { label: "STUDENTS", value: "280", className: "text-blue-600" },
  { label: "COLLECTED", value: "PKR 652,500", className: "text-emerald-600" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-bold text-slate-900">Academy Dashboard</h1>
          <Link
            href="/attendance"
            className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
          >
            Teacher Attendance →
          </Link>
        </div>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {cards.map((card) => (
            <div key={card.label} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold tracking-wide text-gray-500">{card.label}</p>
              <p className={`mt-2 text-2xl font-bold ${card.className}`}>{card.value}</p>
            </div>
          ))}
        </section>

        <section className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 px-5 py-4">
            <h2 className="text-lg font-semibold text-slate-900">Recent Student Records</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                  <th className="px-5 py-3 font-semibold">Name</th>
                  <th className="px-5 py-3 font-semibold">Batch</th>
                  <th className="px-5 py-3 font-semibold">Amount Due</th>
                  <th className="px-5 py-3 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.name} className="border-b border-gray-100 last:border-0">
                    <td className="px-5 py-4 font-medium text-slate-900">{student.name}</td>
                    <td className="px-5 py-4 text-gray-600">{student.batch}</td>
                    <td className="px-5 py-4 text-gray-600">{student.amountDue}</td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
                      >
                        Send Reminder
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
