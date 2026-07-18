import { useEffect, useMemo, useState } from "react";
import { AdminApartmentFilters, AdminApartmentFiltersValue } from "../../components/admin/AdminApartmentFilters";
import { AdminApartmentTable } from "../../components/admin/AdminApartmentTable";
import { ApartmentFormModal } from "../../components/admin/ApartmentFormModal";
import { Apartment } from "../../data/mockApartments";
import { useApartments } from "../../hooks/useApartments";

const defaultFilters: AdminApartmentFiltersValue = {
  mineOnly: false,
  manualOnly: false,
  subleaseOnly: false,
  status: "all",
  sort: "newest",
};

function applyAdminFilters(apartments: Apartment[], filters: AdminApartmentFiltersValue) {
  return [...apartments]
    .filter((apartment) => filters.status === "all" || apartment.status === filters.status)
    .filter((apartment) => !filters.mineOnly || apartment.isMine)
    .filter((apartment) => !filters.manualOnly || apartment.isManual)
    .filter((apartment) => !filters.subleaseOnly || apartment.isSublease)
    .sort((leftApartment, rightApartment) => {
      if (filters.sort === "priceAsc") {
        return leftApartment.priceVnd - rightApartment.priceVnd;
      }

      if (filters.sort === "priceDesc") {
        return rightApartment.priceVnd - leftApartment.priceVnd;
      }

      if (filters.sort === "views") {
        return rightApartment.views - leftApartment.views;
      }

      return new Date(rightApartment.createdAt).getTime() - new Date(leftApartment.createdAt).getTime();
    });
}

export function AdminApartmentsPage() {
  const { apartments, loading, error, saveApartment, deleteApartment } = useApartments();
  const [filters, setFilters] = useState<AdminApartmentFiltersValue>(defaultFilters);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(20);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingApartment, setEditingApartment] = useState<Apartment | null>(null);

  const filteredApartments = useMemo(() => applyAdminFilters(apartments, filters), [apartments, filters]);
  const pagedApartments = filteredApartments.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  useEffect(() => {
    const maxPage = Math.max(0, Math.ceil(filteredApartments.length / rowsPerPage) - 1);
    if (page > maxPage) {
      setPage(maxPage);
    }
  }, [filteredApartments.length, page, rowsPerPage]);

  function openCreateModal() {
    setEditingApartment(null);
    setModalOpen(true);
  }

  async function handleDelete(apartment: Apartment) {
    if (!window.confirm(`Xóa ${apartment.title}?`)) {
      return;
    }

    try {
      await deleteApartment(apartment.id);
    } catch (caughtError) {
      window.alert(caughtError instanceof Error ? caughtError.message : "Không xóa được căn hộ.");
    }
  }

  return (
    <div className="px-4 py-6 sm:px-6 lg:px-8">
      <header>
        <h1 className="text-[32px] font-bold leading-tight text-white">Căn hộ</h1>
        <p className="mt-1 text-[15px] text-[#4cceac]">Quản lý tin đăng</p>
      </header>

      <AdminApartmentFilters
        value={filters}
        onChange={(nextFilters) => {
          setFilters(nextFilters);
          setPage(0);
        }}
        onAdd={openCreateModal}
      />

      {loading && <div className="mt-5 rounded-md bg-[#1F2A40] px-4 py-3 text-sm text-slate-300">Đang tải dữ liệu từ Supabase...</div>}
      {error && <div className="mt-5 rounded-md bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</div>}

      <AdminApartmentTable
        apartments={pagedApartments}
        page={page}
        rowsPerPage={rowsPerPage}
        total={filteredApartments.length}
        onPageChange={setPage}
        onRowsPerPageChange={setRowsPerPage}
        onEdit={(apartment) => {
          setEditingApartment(apartment);
          setModalOpen(true);
        }}
        onDelete={(apartment) => void handleDelete(apartment)}
      />

      <ApartmentFormModal
        open={modalOpen}
        apartment={editingApartment}
        onClose={() => setModalOpen(false)}
        onSave={saveApartment}
      />
    </div>
  );
}
