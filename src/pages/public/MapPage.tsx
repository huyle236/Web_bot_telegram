import "leaflet/dist/leaflet.css";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Apartment } from "../../data/mockApartments";
import { ApartmentMap } from "../../components/map/ApartmentMap";
import { MapApartmentList } from "../../components/map/MapApartmentList";
import { MapFilterDraft, MapFilterPanel } from "../../components/map/MapFilterPanel";
import { useApartments } from "../../hooks/useApartments";
import { MapFilters, filterMapApartments } from "../../utils/mapFilters";

const defaultDraft: MapFilterDraft = {
  minPrice: "",
  maxPrice: "",
  type: "Bất kỳ",
  district: "Bất kỳ",
  leaseTermMonths: "Bất kỳ",
};

function numberFromSearch(value: string | null) {
  if (!value) {
    return undefined;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
}

function draftFromSearchParams(searchParams: URLSearchParams): MapFilterDraft {
  const leaseTermMonths = searchParams.get("leaseTermMonths");

  return {
    minPrice: searchParams.get("minPrice") ?? "",
    maxPrice: searchParams.get("maxPrice") ?? "",
    type: (searchParams.get("type") as MapFilterDraft["type"] | null) ?? "Bất kỳ",
    district: searchParams.get("district") ?? "Bất kỳ",
    leaseTermMonths: leaseTermMonths ? `${leaseTermMonths} tháng` : "Bất kỳ",
  };
}

function filtersFromSearchParams(searchParams: URLSearchParams): MapFilters {
  const type = searchParams.get("type") as MapFilters["type"] | null;
  const district = searchParams.get("district") ?? undefined;

  return {
    minPrice: numberFromSearch(searchParams.get("minPrice")),
    maxPrice: numberFromSearch(searchParams.get("maxPrice")),
    type: type ?? "Bất kỳ",
    district: district ?? "Bất kỳ",
    leaseTermMonths: numberFromSearch(searchParams.get("leaseTermMonths")),
  };
}

function searchParamsFromDraft(draft: MapFilterDraft) {
  const nextParams = new URLSearchParams();

  if (draft.minPrice.trim()) {
    nextParams.set("minPrice", draft.minPrice.replace(/\D/g, ""));
  }

  if (draft.maxPrice.trim()) {
    nextParams.set("maxPrice", draft.maxPrice.replace(/\D/g, ""));
  }

  if (draft.type !== "Bất kỳ") {
    nextParams.set("type", draft.type);
  }

  if (draft.district !== "Bất kỳ") {
    nextParams.set("district", draft.district);
  }

  if (draft.leaseTermMonths !== "Bất kỳ") {
    nextParams.set("leaseTermMonths", draft.leaseTermMonths.replace(/\D/g, ""));
  }

  return nextParams;
}

export function MapPage() {
  const { publicApartments, loading, error } = useApartments();
  const [searchParams, setSearchParams] = useSearchParams();
  const [draftFilters, setDraftFilters] = useState<MapFilterDraft>(() => draftFromSearchParams(searchParams));
  const [selectedApartmentId, setSelectedApartmentId] = useState<string | null>(null);

  const appliedFilters = useMemo(() => filtersFromSearchParams(searchParams), [searchParams]);
  const apartments = useMemo(() => filterMapApartments(publicApartments, appliedFilters), [appliedFilters, publicApartments]);

  useEffect(() => {
    setDraftFilters(draftFromSearchParams(searchParams));
  }, [searchParams]);

  function selectApartment(apartment: Apartment) {
    setSelectedApartmentId(apartment.id);
  }

  function applyFilters() {
    setSearchParams(searchParamsFromDraft(draftFilters));
    setSelectedApartmentId(null);
  }

  function resetFilters() {
    setDraftFilters(defaultDraft);
    setSearchParams(new URLSearchParams());
    setSelectedApartmentId(null);
  }

  return (
    <div className="min-h-screen bg-[#f6f7f9] md:h-screen md:overflow-hidden">
      <div className="grid md:h-full md:grid-cols-[380px_1fr]">
        <aside className="order-2 max-h-none overflow-y-auto border-r border-slate-200 bg-[#f6f7f9] p-4 md:order-1 md:max-h-screen">
          <header className="mb-4">
            <h1 className="text-3xl font-bold tracking-tight text-slate-950">Bản đồ căn hộ</h1>
            <p className="mt-1 text-slate-500">{apartments.length} cho thuê</p>
          </header>

          <MapFilterPanel value={draftFilters} onChange={setDraftFilters} onApply={applyFilters} onReset={resetFilters} />

          {loading && <div className="mt-4 rounded-2xl bg-white px-4 py-3 text-sm text-slate-500 shadow-sm">Đang tải dữ liệu từ Supabase...</div>}
          {error && <div className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

          <div className="mt-4">
            <MapApartmentList apartments={apartments} selectedApartmentId={selectedApartmentId} onSelectApartment={selectApartment} />
          </div>
        </aside>

        <section className="order-1 md:order-2">
          <ApartmentMap apartments={apartments} selectedApartmentId={selectedApartmentId} onSelectApartment={selectApartment} />
        </section>
      </div>
    </div>
  );
}


