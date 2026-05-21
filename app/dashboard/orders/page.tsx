'use client';

interface Order {
  id: string;
  customer: string;
  date: string;
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  items: number;
}

const orders: Order[] = [
  { id: "ORD-8921", customer: "Emma Thompson", date: "2026-05-18", total: 189.98, status: "Shipped", items: 3 },
  { id: "ORD-8920", customer: "Michael Chen", date: "2026-05-17", total: 129.99, status: "Processing", items: 2 },
  { id: "ORD-8919", customer: "Aisha Patel", date: "2026-05-16", total: 349.50, status: "Delivered", items: 5 },
];

const statusColors = {
  Processing: "bg-yellow-500/10 text-yellow-500",
  Shipped: "bg-blue-500/10 text-blue-500",
  Delivered: "bg-green-500/10 text-green-500",
  Cancelled: "bg-red-500/10 text-red-500",
};

export default function OrdersPage() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Orders</h1>

      <div className="bg-gray-900 rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead className="border-b border-gray-800">
            <tr>
              <th className="text-left p-6">Order ID</th>
              <th className="text-left p-6">Customer</th>
              <th className="text-left p-6">Date</th>
              <th className="text-left p-6">Items</th>
              <th className="text-left p-6">Total</th>
              <th className="text-left p-6">Status</th>
              <th className="p-6"></th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order.id} className="border-b border-gray-800 hover:bg-gray-800/50">
                <td className="p-6 font-mono text-blue-400">{order.id}</td>
                <td className="p-6">{order.customer}</td>
                <td className="p-6 text-gray-400">{order.date}</td>
                <td className="p-6">{order.items} items</td>
                <td className="p-6 font-bold">${order.total}</td>
                <td className="p-6">
                  <span className={`px-4 py-1 rounded-full text-sm ${statusColors[order.status]}`}>
                    {order.status}
                  </span>
                </td>
                <td className="p-6">
                  <button className="text-blue-500 hover:underline">View Details</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}