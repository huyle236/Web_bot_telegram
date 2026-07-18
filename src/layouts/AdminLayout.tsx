import { Building2, LayoutDashboard, LogOut, Menu, Moon, Settings, UserRound, Users, X } from "lucide-react";
import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { clearAdminAuthenticated } from "../utils/adminAuth";

const navItems = [
  { to: "/admin/dashboard", label: "Bảng điều khiển", icon: LayoutDashboard },
  { to: "/admin/apartments", label: "Căn hộ", icon: Building2 },
  { to: "/admin/brokers", label: "Môi giới", icon: Users },
  { to: "/admin/settings", label: "Cài đặt", icon: Settings },
];

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <aside className="flex h-full w-[296px] flex-col bg-[#141b2d] px-5 py-5 text-slate-100">
      <div className="mb-9 flex items-center justify-between">
        <div className="text-[13px] font-bold uppercase tracking-[0.28em] text-white">QUẢN TRỊ</div>
        <Menu className="h-5 w-5 text-slate-400" />
      </div>

      <div className="mb-9 flex items-center gap-4 px-2">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-[#4cceac] text-lg font-bold text-[#141b2d]">M</div>
        <div>
          <div className="text-[15px] font-semibold text-white">Quản lý</div>
          <div className="mt-1 text-[11px] font-bold uppercase tracking-[0.22em] text-[#4cceac]">MANAGER</div>
        </div>
      </div>

      <nav className="space-y-1.5">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-4 py-3 text-[14px] font-medium transition ${
                isActive ? "bg-[#3e4396] text-white" : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export function AdminLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  function handleLogout() {
    clearAdminAuthenticated();
    navigate("/admin/login", { replace: true });
  }

  return (
    <div className="min-h-screen bg-[#141b2d] text-slate-100">
      <div className="fixed inset-y-0 left-0 z-30 hidden w-[296px] lg:block">
        <Sidebar />
      </div>

      {isSidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setIsSidebarOpen(false)}>
          <div className="h-full w-[296px]" onClick={(event) => event.stopPropagation()}>
            <Sidebar onNavigate={() => setIsSidebarOpen(false)} />
          </div>
          <button className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-[#1F2A40] text-white" type="button" onClick={() => setIsSidebarOpen(false)}>
            <X className="h-5 w-5" />
          </button>
        </div>
      )}

      <main className="min-h-screen lg:ml-[296px]">
        <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-white/10 bg-[#141b2d]/95 px-4 backdrop-blur sm:px-6 lg:px-8">
          <button className="grid h-10 w-10 place-items-center rounded-md bg-[#1F2A40] text-slate-200 lg:hidden" type="button" onClick={() => setIsSidebarOpen(true)}>
            <Menu className="h-5 w-5" />
          </button>
          <div className="hidden lg:block" />
          <div className="flex items-center gap-2">
            <select className="h-10 rounded-md border border-white/10 bg-[#1F2A40] px-3 text-sm text-slate-100 outline-none">
              <option>Tiếng Việt</option>
              <option>English</option>
            </select>
            <button className="grid h-10 w-10 place-items-center rounded-md bg-[#1F2A40] text-slate-200" type="button" aria-label="Dark mode">
              <Moon className="h-4 w-4" />
            </button>
            <button className="grid h-10 w-10 place-items-center rounded-md bg-[#1F2A40] text-slate-200" type="button" aria-label="Đăng xuất" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
            </button>
            <div className="hidden h-10 w-10 place-items-center rounded-full bg-[#1F2A40] text-[#4cceac] sm:grid">
              <UserRound className="h-5 w-5" />
            </div>
          </div>
        </header>
        <Outlet />
      </main>
    </div>
  );
}
