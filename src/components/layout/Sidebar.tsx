import { NavLink } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import {
  LayoutDashboard,
  ShoppingCart,
  Users,
  Stethoscope,
  Package,
  Warehouse,
  Phone,
  FileText,
  Settings,
  LogOut,
} from "lucide-react";
const menus = [
  { title: "Dashboard", path: "/", icon: LayoutDashboard },
  { title: "Orders", path: "/orders", icon: ShoppingCart },
  { title: "Customers", path: "/customers", icon: Users },
  { title: "Doctors", path: "/doctors", icon: Stethoscope },
  { title: "Products", path: "/products", icon: Package },
  { title: "Warehouse", path: "/warehouse", icon: Warehouse },
  { title: "Telecaller", path: "/telecaller", icon: Phone },
  { title: "Reports", path: "/reports", icon: FileText },
  { title: "Settings", path: "/settings", icon: Settings },
];

export default function Sidebar() {
  const { logout } = useAuth();
  return (
    <div className="w-64 h-screen bg-white border-r shadow-xl flex flex-col">

      <div className="p-6 border-b">
        <h1 className="text-2xl font-bold text-blue-700">
          HOMEOTRADE
        </h1>

        <p className="text-gray-500">
          ERP V2
        </p>
      </div>

      <div className="flex-1 py-5">

        {menus.map((menu) => {
          const Icon = menu.icon;

          return (
            <NavLink
  key={menu.title}
  to={menu.path}
  className={({ isActive }) =>
    `flex items-center gap-3 px-6 py-4 transition-colors ${
      isActive
        ? "bg-blue-600 text-white"
        : "hover:bg-blue-50 text-gray-700"
    }`
  }
>
  <Icon size={20} />
  <span>{menu.title}</span>
</NavLink>
          );
        })}

      </div>

      <div className="border-t">

        <div
  onClick={() => {
    logout();
    window.location.href = "/login";
  }}
  className="flex items-center gap-3 px-6 py-5 text-red-600 hover:bg-red-50 cursor-pointer"
>

          <LogOut size={20} />

          <span>Logout</span>

        </div>

      </div>

    </div>
  );
}