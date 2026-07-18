import { ChevronLeft, ChevronRight, Eye, Pencil, Trash2 } from "lucide-react";
import { Apartment, ApartmentStatus, formatAdminVnd, placeholderApartmentImage } from "../../data/mockApartments";
import { statusLabels } from "../../utils/statusLabels";

interface AdminApartmentTableProps {
  apartments: Apartment[];
  page: number;
  rowsPerPage: number;
  total: number;
  onPageChange: (page: number) => void;
  onRowsPerPageChange: (rowsPerPage: number) => void;
  onEdit: (apartment: Apartment) => void;
  onDelete: (apartment: Apartment) => void;
}

const statusClasses: Record<ApartmentStatus, string> = {
  draft: "bg-amber-400/15 text-amber-200",
  published: "bg-[#4cceac]/15 text-[#4cceac]",
  rented: "bg-sky-400/15 text-sky-200",
  archived: "bg-slate-400/15 text-slate-300",
};

export function AdminApartmentTable({
  apartments,
  page,
  rowsPerPage,
  total,
  onPageChange,
  onRowsPerPageChange,
  onEdit,
  onDelete,
}: AdminApartmentTableProps) {
  const from = total === 0 ? 0 : page * rowsPerPage + 1;
  const to = Math.min(total, (page + 1) * rowsPerPage);
  const maxPage = Math.max(0, Math.ceil(total / rowsPerPage) - 1);

  return (
    <div className="mt-5 overflow-hidden rounded-md bg-[#1F2A40] shadow-admin">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1060px] text-left text-sm">
          <thead className="bg-[#3e4396] text-xs uppercase tracking-wide text-slate-100">
            <tr>
              <th className="w-12 px-4 py-4">
                <input type="checkbox" className="h-4 w-4 accent-[#4cceac]" aria-label="Chọn tất cả" />
              </th>
              <th className="px-4 py-4">Tiêu đề</th>
              <th className="px-4 py-4">Thành phố / quận</th>
              <th className="px-4 py-4">Giá</th>
              <th className="px-4 py-4">Lượt xem</th>
              <th className="px-4 py-4">Trạng thái</th>
              <th className="w-24 px-4 py-4 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 bg-[#1F2A40]">
            {apartments.map((apartment) => (
              <tr key={apartment.id} className="text-slate-200 transition hover:bg-white/[0.03]">
                <td className="px-4 py-4">
                  <input type="checkbox" className="h-4 w-4 accent-[#4cceac]" aria-label={`Chọn ${apartment.title}`} />
                </td>
                <td className="px-4 py-4">
                  <button className="flex min-w-0 items-center gap-3 text-left" type="button" onClick={() => onEdit(apartment)}>
                    <img
                      src={apartment.mainImage || placeholderApartmentImage}
                      alt=""
                      className="h-12 w-16 rounded-md object-cover ring-1 ring-white/10"
                    />
                    <span className="min-w-0">
                      <span className="block truncate font-semibold text-white">{apartment.title}</span>
                      <span className="mt-1 block text-xs text-slate-400">{apartment.code}</span>
                    </span>
                  </button>
                </td>
                <td className="px-4 py-4">
                  <div className="font-medium text-white">{apartment.city}</div>
                  <div className="mt-1 text-xs text-slate-400">{apartment.district}</div>
                </td>
                <td className="whitespace-nowrap px-4 py-4">{formatAdminVnd(apartment.priceVnd)}</td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <Eye className="h-4 w-4 text-[#4cceac]" />
                    {apartment.views}
                  </div>
                </td>
                <td className="px-4 py-4">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClasses[apartment.status]}`}>
                    {statusLabels[apartment.status]}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <div className="flex justify-end gap-2">
                    <button className="grid h-8 w-8 place-items-center rounded-md bg-white/5 text-slate-300 hover:text-white" type="button" onClick={() => onEdit(apartment)} aria-label="Sửa">
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button className="grid h-8 w-8 place-items-center rounded-md bg-red-500/10 text-red-300 hover:text-red-200" type="button" onClick={() => onDelete(apartment)} aria-label="Xóa">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {apartments.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center text-slate-400">
                  Không có căn hộ phù hợp.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-4 bg-[#3e4396] px-4 py-3 text-sm text-slate-100">
        <span>Rows per page:</span>
        <select
          className="h-8 rounded border border-white/10 bg-[#1F2A40] px-2 outline-none"
          value={rowsPerPage}
          onChange={(event) => {
            onRowsPerPageChange(Number(event.target.value));
            onPageChange(0);
          }}
        >
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={50}>50</option>
        </select>
        <span>
          {from}–{to} of {total}
        </span>
        <button className="grid h-8 w-8 place-items-center rounded-md hover:bg-white/10 disabled:opacity-40" type="button" disabled={page === 0} onClick={() => onPageChange(Math.max(0, page - 1))}>
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button className="grid h-8 w-8 place-items-center rounded-md hover:bg-white/10 disabled:opacity-40" type="button" disabled={page >= maxPage} onClick={() => onPageChange(Math.min(maxPage, page + 1))}>
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
