export default function Dashboard() {
  const students = [
    { name: "Ahmed Khan", batch: "2024-A", amountDue: "PKR 5,000" },
    { name: "Sara Ali", batch: "2024-B", amountDue: "PKR 12,500" },
    { name: "Bilal Sheikh", batch: "2023-C", amountDue: "PKR 0" },
    { name: "Zainab Fatima", batch: "2024-A", amountDue: "PKR 15,000" },
    { name: "Umer Farooq", batch: "2024-C", amountDue: "PKR 15,000" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8 text-gray-900">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Academy Dashboard</h1>
        
        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Pending Fees</p>
            <p className="text-3xl font-bold text-red-600 mt-2">PKR 47,500</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Students</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">280</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Collected</p>
            <p className="text-3xl font-bold text-green-600 mt-2">PKR 652,500</p>
          </div>
        </div>

        {/* Students Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200 bg-white">
            <h2 className="text-xl font-semibold text-gray-800">Recent Student Records</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-6 py-4 text-sm font-bold text-gray-600">Name</th>
                  <th className="px-6 py-4 text-sm font-bold text-gray-600">Batch</th>
                  <th className="px-6 py-4 text-sm font-bold text-gray-600">Amount Due</th>
                  <th className="px-6 py-4 text-sm font-bold text-gray-600 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {students.map((student, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-gray-800">{student.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{student.batch}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-800">{student.amountDue}</td>
                    <td className="px-6 py-4 text-sm text-right">
                      <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-sm active:scale-95">
                        Send Reminder
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
