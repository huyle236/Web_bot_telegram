import { useCallback, useEffect, useState } from "react";
import { Apartment } from "../data/mockApartments";
import {
  APARTMENTS_CHANGED_EVENT,
  AdminStats,
  getAdminStats,
  getAllApartments,
  getPublicApartments,
  saveApartment as saveApartmentToRepository,
  deleteApartment as deleteApartmentFromRepository,
} from "../utils/apartmentRepository";

const emptyStats: AdminStats = {
  total: 0,
  published: 0,
  draft: 0,
  rented: 0,
  archived: 0,
  byType: {
    "Căn hộ": 0,
    Studio: 0,
    Nhà: 0,
  },
};

export function useApartments() {
  const [apartments, setApartments] = useState<Apartment[]>([]);
  const [publicApartments, setPublicApartments] = useState<Apartment[]>([]);
  const [stats, setStats] = useState<AdminStats>(emptyStats);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [nextApartments, nextPublicApartments, nextStats] = await Promise.all([
        getAllApartments(),
        getPublicApartments(),
        getAdminStats(),
      ]);

      setApartments(nextApartments);
      setPublicApartments(nextPublicApartments);
      setStats(nextStats);
    } catch (caughtError) {
      const message = caughtError instanceof Error ? caughtError.message : "Không tải được dữ liệu căn hộ.";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();

    function handleApartmentsChanged() {
      void refresh();
    }

    window.addEventListener(APARTMENTS_CHANGED_EVENT, handleApartmentsChanged);
    return () => window.removeEventListener(APARTMENTS_CHANGED_EVENT, handleApartmentsChanged);
  }, [refresh]);

  const saveApartment = useCallback(
    async (apartment: Apartment) => {
      const savedApartment = await saveApartmentToRepository(apartment);
      await refresh();
      return savedApartment;
    },
    [refresh],
  );

  const deleteApartment = useCallback(
    async (apartmentId: string) => {
      await deleteApartmentFromRepository(apartmentId);
      await refresh();
    },
    [refresh],
  );

  return {
    apartments,
    publicApartments,
    stats,
    loading,
    error,
    saveApartment,
    deleteApartment,
    refresh,
  };
}

export { getPublicApartments };
