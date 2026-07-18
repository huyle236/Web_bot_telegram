import { useMemo, useState } from "react";
import { ApartmentCard } from "../../components/public/ApartmentCard";
import { FilterPanel, Filters } from "../../components/public/FilterPanel";
import { useApartments } from "../../hooks/useApartments";
import { filterApartments } from "../../utils/filterApartments";

const defaultFilters: Filters = {
  minPrice: "0",
  maxPrice: "",
  term: "Bất kỳ",
  type: "Bất kỳ",
};

const languageLabels = {
  VI: { title: "Căn hộ", subtitleSuffix: "cho thuê" },
  EN: { title: "Apartments", subtitleSuffix: "rentals" },
  RU: { title: "Апартаменты", subtitleSuffix: "в аренду" },
};

export function ApartmentListPage() {
  const { publicApartments, loading, error } = useApartments();
  const [draftFilters, setDraftFilters] = useState<Filters>(defaultFilters);
  const [appliedFilters, setAppliedFilters] = useState<Filters>(defaultFilters);
  const [language, setLanguage] = useState<keyof typeof languageLabels>("VI");

  const apartments = useMemo(() => filterApartments(publicApartments, appliedFilters), [appliedFilters, publicApartments]);

  function resetFilters() {
    setDraftFilters(defaultFilters);
    setAppliedFilters(defaultFilters);
  }

  const currentLanguageLabel = languageLabels[language];

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 lg:py-8">
      <header className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950">{currentLanguageLabel.title}</h1>
          <p className="mt-1 text-slate-500">
            {apartments.length} {currentLanguageLabel.subtitleSuffix}
          </p>
        </div>
        <select
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700"
          value={language}
          onChange={(event) => setLanguage(event.target.value as keyof typeof languageLabels)}
        >
          <option>VI</option>
          <option>EN</option>
          <option>RU</option>
        </select>
      </header>

      <FilterPanel
        filters={draftFilters}
        onChange={setDraftFilters}
        onApply={() => setAppliedFilters(draftFilters)}
        onReset={resetFilters}
      />

      {loading && <div className="mt-4 rounded-2xl bg-white px-4 py-3 text-sm text-slate-500 shadow-sm">Đang tải dữ liệu từ Supabase...</div>}
      {error && <div className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

      <a
        href="#"
        className="my-4 block rounded-3xl border border-indigo-100 bg-gradient-to-r from-blue-50 to-violet-50 px-5 py-4 text-center font-semibold text-indigo-800"
      >
        Cho thuê lại nhà của bạn? Đăng tin →
      </a>

      <div className="grid gap-4">
        {apartments.length > 0 ? (
          apartments.map((apartment) => <ApartmentCard key={apartment.id} apartment={apartment} />)
        ) : (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-5 py-10 text-center font-medium text-slate-500">
            Không tìm thấy căn hộ phù hợp.
          </div>
        )}
      </div>
    </div>
  );
}
