export default function Dashboard() {
  const stats = [
    { label: "Total Sales", value: "$12,450", color: "bg-green-100 text-green-800" },
    { label: "Orders", value: "145", color: "bg-blue-100 text-blue-800" },
    { label: "Customers", value: "1,203", color: "bg-purple-100 text-purple-800" },
    { label: "Pending", value: "12", color: "bg-orange-100 text-orange-800" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">Dashboard Overview</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="text-sm text-gray-500">{stat.label}</div>
            <div className="text-2xl font-bold mt-2">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold">Recent Orders</h2>
        </div>
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-600 text-sm">
            <tr>
              <th className="p-4">Order ID</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Status</th>
              <th className="p-4">Total</th>
              <th className="p-4">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {[1, 2, 3, 4, 5].map((i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="p-4 font-medium">#ORD-00{i}</td>
                <td className="p-4">John Doe</td>
                <td className="p-4">
                  <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-700">
                    Completed
                  </span>
                </td>
                <td className="p-4">$120.00</td>
                <td className="p-4 text-gray-500">Oct 24, 2023</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}