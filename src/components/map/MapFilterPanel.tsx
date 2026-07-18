import { Apartment, apartmentTypes, leaseTermOptions } from "../../data/mockApartments";
import { districtOptions } from "../../utils/districtCoordinates";

export interface MapFilterDraft {
  minPrice: string;
  maxPrice: string;
  type: "Bất kỳ" | Apartment["type"];
  district: string;
  leaseTermMonths: string;
}

interface MapFilterPanelProps {
  value: MapFilterDraft;
  onChange: (value: MapFilterDraft) => void;
  onApply: () => void;
  onReset: () => void;
}

export function MapFilterPanel({ value, onChange, onApply, onReset }: MapFilterPanelProps) {
  return (
    <form
      className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm"
      onSubmit={(event) => {
        event.preventDefault();
        onApply();
      }}
    >
      <div className="grid grid-cols-2 gap-2">
        <label className="text-xs font-medium text-slate-500">
          Giá từ
          <input className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-blue-500" inputMode="numeric" value={value.minPrice} onChange={(event) => onChange({ ...value, minPrice: event.target.value })} />
        </label>
        <label className="text-xs font-medium text-slate-500">
          Giá đến
          <input className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-blue-500" inputMode="numeric" value={value.maxPrice} onChange={(event) => onChange({ ...value, maxPrice: event.target.value })} />
        </label>
      </div>
      <label className="text-xs font-medium text-slate-500">
        Loại
        <select className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-blue-500" value={value.type} onChange={(event) => onChange({ ...value, type: event.target.value as MapFilterDraft["type"] })}>
          {apartmentTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </label>
      <label className="text-xs font-medium text-slate-500">
        Quận
        <select className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-blue-500" value={value.district} onChange={(event) => onChange({ ...value, district: event.target.value })}>
          {districtOptions.map((district) => (
            <option key={district}>{district}</option>
          ))}
        </select>
      </label>
      <label className="text-xs font-medium text-slate-500">
        Kỳ hạn
        <select className="mt-1 h-10 w-full rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-blue-500" value={value.leaseTermMonths} onChange={(event) => onChange({ ...value, leaseTermMonths: event.target.value })}>
          {leaseTermOptions.map((term) => (
            <option key={term}>{term}</option>
          ))}
        </select>
      </label>
      <div className="grid grid-cols-2 gap-2">
        <button className="rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white" type="submit">
          Bộ lọc
        </button>
        <button className="rounded-xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700" type="button" onClick={onReset}>
          Đặt lại
        </button>
      </div>
    </form>
  );
}
