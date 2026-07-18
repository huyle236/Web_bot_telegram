import { ApartmentStatus } from "../../data/mockApartments";
import { statusLabels } from "../../utils/statusLabels";

export type AdminApartmentSort = "newest" | "priceAsc" | "priceDesc" | "views";
export type AdminApartmentStatusFilter = "all" | ApartmentStatus;

export interface AdminApartmentFiltersValue {
  mineOnly: boolean;
  manualOnly: boolean;
  subleaseOnly: boolean;
  status: AdminApartmentStatusFilter;
  sort: AdminApartmentSort;
}

interface AdminApartmentFiltersProps {
  value: AdminApartmentFiltersValue;
  onChange: (value: AdminApartmentFiltersValue) => void;
  onAdd: () => void;
}

const checkboxItems = [
  { key: "mineOnly", label: "Chỉ của tôi" },
  { key: "manualOnly", label: "Chỉ tạo thủ công" },
  { key: "subleaseOnly", label: "Chỉ cho thuê lại" },
] as const;

export function AdminApartmentFilters({ value, onChange, onAdd }: AdminApartmentFiltersProps) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      {checkboxItems.map((item) => (
        <label key={item.key} className="flex min-h-10 items-center gap-2 rounded-md bg-[#1F2A40] px-3 text-sm text-slate-200">
          <input
            type="checkbox"
            className="h-4 w-4 accent-[#4cceac]"
            checked={value[item.key]}
            onChange={(event) => onChange({ ...value, [item.key]: event.target.checked })}
          />
          {item.label}
        </label>
      ))}

      <select
        className="h-10 rounded-md border border-white/10 bg-[#1F2A40] px-3 text-sm text-slate-100 outline-none"
        value={value.status}
        onChange={(event) => onChange({ ...value, status: event.target.value as AdminApartmentStatusFilter })}
      >
        <option value="all">Trạng thái</option>
        <option value="published">{statusLabels.published}</option>
        <option value="draft">{statusLabels.draft}</option>
        <option value="rented">{statusLabels.rented}</option>
        <option value="archived">{statusLabels.archived}</option>
      </select>

      <select
        className="h-10 rounded-md border border-white/10 bg-[#1F2A40] px-3 text-sm text-slate-100 outline-none"
        value={value.sort}
        onChange={(event) => onChange({ ...value, sort: event.target.value as AdminApartmentSort })}
      >
        <option value="newest">Sắp xếp</option>
        <option value="priceAsc">Giá tăng</option>
        <option value="priceDesc">Giá giảm</option>
        <option value="views">Lượt xem</option>
      </select>

      <button className="h-10 rounded-md border border-[#4cceac]/40 px-4 text-xs font-bold uppercase tracking-wide text-[#4cceac]" type="button">
        Trạng thái
      </button>
      <button className="h-10 rounded-md border border-[#4cceac]/40 px-4 text-xs font-bold uppercase tracking-wide text-[#4cceac]" type="button">
        Thông báo
      </button>
      <button className="h-10 rounded-md bg-[#4cceac] px-5 text-sm font-bold uppercase text-[#141b2d]" type="button" onClick={onAdd}>
        + Thêm
      </button>
    </div>
  );
}
