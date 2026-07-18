import { ApartmentStatus } from "../data/mockApartments";

export const statusLabels: Record<ApartmentStatus, string> = {
  draft: "Bản nháp",
  published: "Đã đăng",
  rented: "Đã cho thuê",
  archived: "Lưu trữ",
};
