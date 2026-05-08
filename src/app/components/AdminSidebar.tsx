import { Link, useLocation, useNavigate } from "react-router";
import {
  LayoutDashboard, Calendar, CreditCard, Users,
  LogOut
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export function AdminSidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  const menuItems = [
    { to: "/admin", label: "Overview", icon: LayoutDashboard },
    { to: "/admin/concerts", label: "Manage Concerts", icon: Calendar },
    { to: "/admin/transactions", label: "Transactions", icon: CreditCard },
    { to: "/admin/users", label: "Users", icon: Users },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-[#E5E5E5] flex flex-col z-50">
      {/* Header */}
      <div className="p-6">
        <Link to="/admin" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#0A0A0A] flex items-center justify-center">
            <LayoutDashboard className="w-5 h-5 text-white" />
          </div>
          <span className="font-semibold text-[#0A0A0A] text-lg tracking-tight">
            AdminHub
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-2">
        <p className="px-3 text-xs font-medium text-gray-400 mb-3">Main Menu</p>
        <div className="space-y-1">
          {menuItems.map((item) => {
            const active = location.pathname === item.to || 
              (item.to !== "/admin" && location.pathname.startsWith(item.to));
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200 ${
                  active
                    ? "bg-[#0A0A0A] text-white"
                    : "text-gray-600 hover:bg-[#F5F5F5] hover:text-gray-900"
                }`}
              >
                <item.icon className={`w-5 h-5 ${active ? "text-white" : "text-gray-400"}`} />
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-[#E5E5E5]">
        <div className="flex items-center gap-3 px-2 mb-4">
          {currentUser?.avatar_url ? (
            <img
              src={currentUser.avatar_url}
              alt={currentUser.name || "Administrator"}
              className="w-10 h-10 rounded-full object-cover border border-gray-200"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-700 font-semibold text-sm">
              {currentUser?.name?.charAt(0).toUpperCase() || "A"}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-gray-900 truncate">
              {currentUser?.name || "Administrator"}
            </p>
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-gray-100 text-gray-600 mt-0.5">
              Administrator
            </span>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium text-gray-600 hover:bg-[#F5F5F5] hover:text-gray-900 transition-colors duration-200"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </aside>
  );
}