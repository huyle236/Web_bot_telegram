import { useApartments } from "./useApartments";

export function useAdminApartments() {
  const { apartments, saveApartment, deleteApartment } = useApartments();

  return {
    apartments,
    addApartment: saveApartment,
    updateApartment: saveApartment,
    deleteApartment,
  };
}
