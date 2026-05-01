"use client"
import { useSession } from "next-auth/react";

export default function AdminHome() {
  const { data } = useSession();
  return (
    <div className="space-y-6 mt-6 px-4 text-black">

      {/* Header */}
      <div className="text-white">
        <h1 className="text-3xl font-bold">Welcome back,{data?.user?.name}👋</h1>
        <p>Here’s what’s happening today.</p>
      </div>

      {/* Stats */}
      <div className="text-black grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        <div className="bg-white p-4 rounded-2xl shadow">
          <p>Total Products</p>
          <h2 className="text-2xl font-bold">120</h2>
        </div>

        <div className="bg-white p-4 rounded-2xl shadow">
          <p>Customers</p>
          <h2 className="text-2xl font-bold">340</h2>
        </div>

        <div className="bg-white p-4 rounded-2xl shadow">
          <p>Orders</p>
          <h2 className="text-2xl font-bold">89</h2>
        </div>

        <div className="bg-white p-4 rounded-2xl shadow">
          <p>Revenue</p>
          <h2 className="text-2xl font-bold">₦450,000</h2>
        </div>

      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Activity */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow">
          <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>

          <ul className="space-y-3 text-sm">
            <li>🛒 New order placed</li>
            <li>👤 New customer registered</li>
            <li>📦 Product updated</li>
            <li>💰 Payment received</li>
          </ul>
        </div>

        {/* Quick Actions */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>

          <div className="space-y-3">
            <button className="w-full bg-blue-600 text-white p-2 rounded-lg">
              Add Product
            </button>

            <button className="w-full bg-green-600 text-white p-2 rounded-lg">
              View Orders
            </button>

            <button className="w-full bg-purple-600 text-white p-2 rounded-lg">
              Manage Customers
            </button>
          </div>
        </div>

      </div>

      {/* Recent Table */}
      <div className="bg-white p-6 rounded-2xl shadow">
        <h2 className="text-lg font-semibold mb-4">Recent Customers</h2>

        <table className="w-full text-left text-sm">
          <thead>
            <tr className="text-black border-b">
              <th className="py-2">Name</th>
              <th>Email</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td className="py-2">John Doe</td>
              <td>john@email.com</td>
              <td className="text-green-600">Active</td>
            </tr>

            <tr className="border-b">
              <td className="py-2">Jane Smith</td>
              <td>jane@email.com</td>
              <td className="text-yellow-600">Pending</td>
            </tr>

            <tr>
              <td className="py-2">Michael Lee</td>
              <td>michael@email.com</td>
              <td className="text-red-600">Inactive</td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  );
}