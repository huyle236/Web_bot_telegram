import { Apartment } from "../data/mockApartments";

export interface MapFilters {
  minPrice?: number;
  maxPrice?: number;
  type?: Apartment["type"] | "Bất kỳ";
  district?: string;
  leaseTermMonths?: number;
}

function hasValidCoordinates(apartment: Apartment) {
  return (
    Number.isFinite(apartment.latitude) &&
    Number.isFinite(apartment.longitude) &&
    apartment.latitude >= -90 &&
    apartment.latitude <= 90 &&
    apartment.longitude >= -180 &&
    apartment.longitude <= 180
  );
}

export function filterMapApartments(apartments: Apartment[], filters: MapFilters): Apartment[] {
  return apartments.filter((apartment) => {
    if (!hasValidCoordinates(apartment)) {
      return false;
    }

    if (filters.minPrice !== undefined && apartment.priceVnd < filters.minPrice) {
      return false;
    }

    if (filters.maxPrice !== undefined && apartment.priceVnd > filters.maxPrice) {
      return false;
    }

    if (filters.type && filters.type !== "Bất kỳ" && apartment.type !== filters.type) {
      return false;
    }

    if (filters.district && filters.district !== "Bất kỳ" && apartment.district !== filters.district) {
      return false;
    }

    if (filters.leaseTermMonths !== undefined && apartment.leaseTermMonths !== filters.leaseTermMonths) {
      return false;
    }

    return true;
  });
}
