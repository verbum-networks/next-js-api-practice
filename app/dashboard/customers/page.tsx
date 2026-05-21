'use client';

interface Customer {
  id: number;
  name: string;
  email: string;
  orders: number;
  spent: number;
  joinDate: string;
  status: 'Active' | 'Inactive';
}

const customers: Customer[] = [
  { id: 1, name: "Emma Thompson", email: "emma.t@email.com", orders: 12, spent: 1249.99, joinDate: "2025-01-15", status: "Active" },
  { id: 2, name: "Michael Chen", email: "mchen@email.com", orders: 8, spent: 678.50, joinDate: "2025-02-20", status: "Active" },
  { id: 3, name: "Aisha Patel", email: "aisha.p@email.com", orders: 15, spent: 2199.00, joinDate: "2024-11-10", status: "Active" },
];

export default function CustomersPage() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Customers</h1>

      <div className="bg-gray-900 rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead className="border-b border-gray-800">
            <tr>
              <th className="text-left p-6">Customer</th>
              <th className="text-left p-6">Email</th>
              <th className="text-left p-6">Orders</th>
              <th className="text-left p-6">Total Spent</th>
              <th className="text-left p-6">Joined</th>
              <th className="text-left p-6">Status</th>
              <th className="p-6"></th>
            </tr>
          </thead>
          <tbody>
            {customers.map(customer => (
              <tr key={customer.id} className="border-b border-gray-800 hover:bg-gray-800/50">
                <td className="p-6 font-medium">{customer.name}</td>
                <td className="p-6 text-gray-400">{customer.email}</td>
                <td className="p-6">{customer.orders}</td>
                <td className="p-6 font-medium">${customer.spent.toFixed(2)}</td>
                <td className="p-6 text-gray-400">{customer.joinDate}</td>
                <td className="p-6">
                  <span className="bg-green-500/10 text-green-500 px-3 py-1 rounded-full text-sm">
                    {customer.status}
                  </span>
                </td>
                <td className="p-6">
                  <button className="text-blue-500 hover:text-blue-400">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}