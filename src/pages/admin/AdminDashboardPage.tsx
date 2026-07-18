import { Building2, ClipboardList, FileText } from "lucide-react";
import { StatCard } from "../../components/admin/StatCard";
import { StatusProgress } from "../../components/admin/StatusProgress";
import { TypeDonutChart } from "../../components/admin/TypeDonutChart";
import { useApartments } from "../../hooks/useApartments";
import { statusLabels } from "../../utils/statusLabels";

const icons = [Building2, ClipboardList, FileText];
const totalColor = "#4cceac";

function percent(value: number, total: number) {
  return total > 0 ? Math.round((value / total) * 100) : 0;
}

export function AdminDashboardPage() {
  const { stats, loading, error } = useApartments();
  const summary = [
    { label: "Tổng số căn hộ", value: stats.total, color: "#4cceac", percent: 100 },
    { label: "Đã đăng", value: stats.published, color: "#868dfb", percent: percent(stats.published, stats.total) },
    { label: "Bản nháp", value: stats.draft, color: "#70d8bd", percent: percent(stats.draft, stats.total) },
  ];
  const statusStats = [
    { label: statusLabels.draft, value: stats.draft, total: stats.total, color: totalColor },
    { label: statusLabels.published, value: stats.published, total: stats.total, color: totalColor },
    { label: statusLabels.rented, value: stats.rented, total: stats.total, color: totalColor },
    { label: statusLabels.archived, value: stats.archived, total: stats.total, color: totalColor },
  ];
  const typeStats = [
    { name: "Căn hộ", value: stats.byType["Căn hộ"], color: "#4cceac" },
    { name: "Studio", value: stats.byType.Studio, color: "#6870fa" },
    { name: "Nhà", value: stats.byType.Nhà, color: "#3da58a" },
  ];

  return (
    <div className="px-4 py-6 sm:px-6 lg:px-8">
      <header>
        <h1 className="text-[32px] font-bold leading-tight text-white">Bảng điều khiển</h1>
        <p className="mt-1 text-[15px] text-[#4cceac]">Tổng quan căn hộ</p>
      </header>

      <section className="mt-6 grid gap-5 md:grid-cols-3">
        {summary.map((item, index) => (
          <StatCard key={item.label} {...item} icon={icons[index]} />
        ))}
      </section>

      {loading && <div className="mt-6 rounded-md bg-[#1F2A40] px-4 py-3 text-sm text-slate-300">Đang tải dữ liệu từ Supabase...</div>}
      {error && <div className="mt-6 rounded-md bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</div>}

      <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_1fr]">
        <div className="rounded-md bg-[#1F2A40] p-5 shadow-admin">
          <h2 className="text-lg font-semibold text-white">Theo trạng thái</h2>
          <div className="mt-5 space-y-5">
            {statusStats.map((item) => (
              <StatusProgress key={item.label} {...item} />
            ))}
          </div>
        </div>

        <div className="rounded-md bg-[#1F2A40] p-5 shadow-admin">
          <h2 className="text-lg font-semibold text-white">Theo loại hình</h2>
          <div className="mt-4">
            <TypeDonutChart data={typeStats} />
          </div>
        </div>
      </section>
    </div>
  );
}
