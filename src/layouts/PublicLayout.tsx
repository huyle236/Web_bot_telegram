import { Bell, Bookmark, Building2, Compass, List, Map, Search } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";

const navItems = [
  { to: "/apartments", label: "Danh sách", icon: List },
  { to: "/map", label: "Bản đồ", icon: Map },
  { to: "/nearby", label: "Gần đây", icon: Compass },
  { to: "/saved", label: "Đã lưu", icon: Bookmark },
  { to: "/notifications", label: "Thông báo", icon: Bell },
];

export function PublicLayout() {
  return (
    <div className="min-h-screen bg-[#f6f7f9] text-slate-900">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-[260px] border-r border-slate-200 bg-white px-4 py-5 md:block">
        <div className="mb-7 flex items-center gap-3 px-3 text-xl font-bold">
          <Building2 className="h-6 w-6 text-blue-600" />
          <span>Căn hộ</span>
        </div>
        <nav className="space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 text-[15px] transition ${
                  isActive ? "bg-blue-600 text-white shadow-soft" : "text-slate-700 hover:bg-slate-100"
                }`
              }
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="pb-24 md:ml-[260px] md:pb-0">
        <Outlet />
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-slate-200 bg-white md:hidden">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex min-h-[64px] flex-col items-center justify-center gap-1 text-[11px] ${isActive ? "text-blue-600" : "text-slate-500"}`
            }
          >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="fixed bottom-20 right-4 hidden rounded-full bg-white p-3 text-slate-400 shadow-soft md:block">
        <Search className="h-5 w-5" />
      </div>
    </div>
  );
}
