import { Apartment } from "../../data/mockApartments";
import { formatVndPerMonth } from "../../utils/formatCurrency";

interface MapApartmentListProps {
  apartments: Apartment[];
  selectedApartmentId: string | null;
  onSelectApartment: (apartment: Apartment) => void;
}

export function MapApartmentList({ apartments, selectedApartmentId, onSelectApartment }: MapApartmentListProps) {
  if (apartments.length === 0) {
    return <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">Không có căn hộ phù hợp.</div>;
  }

  return (
    <div className="space-y-3">
      {apartments.map((apartment) => (
        <button
          key={apartment.id}
          className={`flex w-full gap-3 rounded-2xl border bg-white p-3 text-left shadow-sm transition ${
            apartment.id === selectedApartmentId ? "border-blue-500 ring-2 ring-blue-100" : "border-slate-200 hover:border-blue-300"
          }`}
          type="button"
          onClick={() => onSelectApartment(apartment)}
        >
          <img src={apartment.mainImage} alt="" className="h-20 w-24 rounded-xl object-cover" />
          <span className="min-w-0 flex-1">
            <span className="block truncate font-semibold text-slate-950">{apartment.title}</span>
            <span className="mt-1 block text-sm text-slate-500">{apartment.district}</span>
            <span className="mt-2 block font-bold text-slate-950">{formatVndPerMonth(apartment.priceVnd)}</span>
            <span className="mt-1 block text-xs font-medium text-blue-700">
              {apartment.type} · {apartment.leaseTermMonths} tháng
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}
