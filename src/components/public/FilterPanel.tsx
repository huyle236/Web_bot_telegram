import { RotateCcw, SlidersHorizontal } from "lucide-react";
import { apartmentTypes, leaseTermOptions } from "../../data/mockApartments";
import { ApartmentFilters } from "../../utils/filterApartments";

export type Filters = ApartmentFilters;

interface FilterPanelProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
  onApply: () => void;
  onReset: () => void;
}

export function FilterPanel({ filters, onChange, onApply, onReset }: FilterPanelProps) {
  return (
    <form
      className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm"
      onSubmit={(event) => {
        event.preventDefault();
        onApply();
      }}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm text-slate-500">
          Giá từ
          <input
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-blue-500"
            inputMode="numeric"
            value={filters.minPrice}
            onChange={(event) => onChange({ ...filters, minPrice: event.target.value })}
          />
        </label>
        <label className="text-sm text-slate-500">
          Giá đến
          <input
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-blue-500"
            inputMode="numeric"
            value={filters.maxPrice}
            onChange={(event) => onChange({ ...filters, maxPrice: event.target.value })}
          />
        </label>
        <label className="text-sm text-slate-500">
          Kỳ hạn
          <select
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-blue-500"
            value={filters.term}
            onChange={(event) => onChange({ ...filters, term: event.target.value as Filters["term"] })}
          >
            {leaseTermOptions.map((term) => (
              <option key={term}>{term}</option>
            ))}
          </select>
        </label>
        <label className="text-sm text-slate-500">
          Loại
          <select
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-blue-500"
            value={filters.type}
            onChange={(event) => onChange({ ...filters, type: event.target.value as Filters["type"] })}
          >
            {apartmentTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white" type="submit">
          <SlidersHorizontal className="h-4 w-4" />
          Bộ lọc
        </button>
        <button
          className="flex items-center justify-center gap-2 rounded-xl bg-slate-100 px-4 py-3 font-semibold text-slate-700"
          type="button"
          onClick={onReset}
        >
          <RotateCcw className="h-4 w-4" />
          Đặt lại
        </button>
      </div>
    </form>
  );
}
