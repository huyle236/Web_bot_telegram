import { Apartment, ApartmentType, LeaseTermLabel } from "../data/mockApartments";

export type ApartmentTypeFilter = "Bất kỳ" | ApartmentType;
export type LeaseTermFilter = "Bất kỳ" | LeaseTermLabel;

export interface ApartmentFilters {
  minPrice: string;
  maxPrice: string;
  term?: LeaseTermFilter;
  leaseTerm?: LeaseTermFilter;
  type: ApartmentTypeFilter;
}

function parsePrice(value: string, fallback: number) {
  const normalized = value.trim();

  if (!normalized || normalized === "∞") {
    return fallback;
  }

  const parsed = Number(normalized.replace(/\D/g, ""));
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function leaseTermToMonths(value: LeaseTermFilter | undefined) {
  if (!value || value === "Bất kỳ") {
    return undefined;
  }

  const months = Number(value.replace(/\D/g, ""));
  return Number.isFinite(months) ? months : undefined;
}

export function filterApartments(apartments: Apartment[], filters: ApartmentFilters) {
  const minPrice = parsePrice(filters.minPrice, 0);
  const maxPrice = parsePrice(filters.maxPrice, Number.POSITIVE_INFINITY);
  const leaseTermMonths = leaseTermToMonths(filters.leaseTerm ?? filters.term);

  return apartments.filter((apartment) => {
    if (apartment.status !== "published") {
      return false;
    }

    const matchesMinPrice = apartment.priceVnd >= minPrice;
    const matchesMaxPrice = apartment.priceVnd <= maxPrice;
    const matchesType = filters.type === "Bất kỳ" || apartment.type === filters.type;
    const matchesLeaseTerm = leaseTermMonths === undefined || apartment.leaseTermMonths === leaseTermMonths;

    return matchesMinPrice && matchesMaxPrice && matchesType && matchesLeaseTerm;
  });
}
