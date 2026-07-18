import { AdminStats } from "../utils/apartmentRepository";
import { statusLabels } from "../utils/statusLabels";

export function createDashboardSummary(stats: AdminStats) {
  const percent = (value: number) => (stats.total > 0 ? Math.round((value / stats.total) * 100) : 0);

  return [
    { label: "Tổng số căn hộ", value: stats.total, color: "#4cceac", percent: 100 },
    { label: statusLabels.published, value: stats.published, color: "#868dfb", percent: percent(stats.published) },
    { label: statusLabels.draft, value: stats.draft, color: "#70d8bd", percent: percent(stats.draft) },
  ];
}

export function createStatusStats(stats: AdminStats) {
  return [
    { label: statusLabels.draft, value: stats.draft, total: stats.total, color: "#4cceac" },
    { label: statusLabels.published, value: stats.published, total: stats.total, color: "#4cceac" },
    { label: statusLabels.rented, value: stats.rented, total: stats.total, color: "#4cceac" },
    { label: statusLabels.archived, value: stats.archived, total: stats.total, color: "#4cceac" },
  ];
}

export function createTypeStats(stats: AdminStats) {
  return [
    { name: "Căn hộ", value: stats.byType["Căn hộ"], color: "#4cceac" },
    { name: "Studio", value: stats.byType.Studio, color: "#6870fa" },
    { name: "Nhà", value: stats.byType.Nhà, color: "#3da58a" },
  ];
}
