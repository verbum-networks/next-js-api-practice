"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Box, Users, Grid, LogOut } from "lucide-react";
import {signOut} from "next-auth/react";
import { Session } from "next-auth";

type NavItem = {
  name: string;
  href: string;
  icon: React.ElementType;
};

const adminNavItems: NavItem[] = [
  { name: "Home", href: "/dashboard", icon: Home },
  { name: "Products", href: "/dashboard/products", icon: Box },
  { name: "Customers", href: "/dashboard/customers", icon: Users },
  { name: "Orders", href: "/dashboard/orders", icon: Grid },
];
const customerNavItems: NavItem[] = [
  { name: "Home", href: "/", icon: Home },
  { name: "Products", href: "/products", icon: Box },
  { name: "Orders", href: "/orders", icon: Grid },
];
export default function SideNavBar({session}: {session: Session}) {
  const pathname = usePathname();
  
  const navItems = session.user?.role === "admin" ? adminNavItems : customerNavItems;
  return (
    <aside className="h-screen w-64 bg-gray-900 text-white flex flex-col justify-between p-4">
      
      {/* Top */}
      <div>
        <h1 className="text-2xl font-bold mb-8">Dashboard</h1>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 p-2 rounded-lg transition 
                  ${isActive ? "bg-gray-800" : "hover:bg-gray-800"}
                `}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom */}
      <button
        className="flex items-center gap-3 w-full p-2 rounded-lg bg-red-600 hover:bg-red-700 transition"
        onClick={() => {
          console.log("Sign out clicked");
          signOut();
        }}
      >
        <LogOut size={20} />
        <span>Sign Out</span>
      </button>
    </aside>
  );
}