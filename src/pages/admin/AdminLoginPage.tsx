import { FormEvent, useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { Building2, Lock } from "lucide-react";
import { isAdminAuthenticated, setAdminAuthenticated } from "../../utils/adminAuth";

interface LoginLocationState {
  from?: string;
}

export function AdminLoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const locationState = location.state as LoginLocationState | null;
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const adminPassword = import.meta.env.VITE_ADMIN_PASSWORD;
  const redirectTo = locationState?.from && locationState.from !== "/admin/login" ? locationState.from : "/admin/dashboard";

  if (isAdminAuthenticated()) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!adminPassword) {
      setError("Thiếu VITE_ADMIN_PASSWORD trong .env.");
      return;
    }

    if (password !== adminPassword) {
      setError("Mật khẩu không đúng.");
      return;
    }

    setAdminAuthenticated();
    navigate(redirectTo, { replace: true });
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#141b2d] px-4 text-slate-100">
      <form className="w-full max-w-sm rounded-md bg-[#1F2A40] p-6 shadow-admin" onSubmit={handleSubmit}>
        <div className="mb-6 flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-md bg-[#4cceac] text-[#141b2d]">
            <Building2 className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Đăng nhập admin</h1>
            <p className="mt-1 text-sm text-slate-400">Nhập mật khẩu demo để tiếp tục.</p>
          </div>
        </div>

        <label className="text-sm font-medium text-slate-300">
          Mật khẩu
          <div className="mt-2 flex h-11 items-center gap-2 rounded-md border border-white/10 bg-[#141b2d] px-3 focus-within:border-[#4cceac]">
            <Lock className="h-4 w-4 text-slate-400" />
            <input
              className="min-w-0 flex-1 bg-transparent text-white outline-none"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoFocus
            />
          </div>
        </label>

        {error && <div className="mt-4 rounded-md bg-red-500/10 px-3 py-2 text-sm text-red-200">{error}</div>}

        <button className="mt-6 h-11 w-full rounded-md bg-[#4cceac] font-bold text-[#141b2d]" type="submit">
          Đăng nhập
        </button>
      </form>
    </main>
  );
}
