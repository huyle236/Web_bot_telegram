import { getDistrictCoordinates } from "../utils/districtCoordinates";

export type ApartmentType = "Căn hộ" | "Studio" | "Nhà";
export type ApartmentStatus = "draft" | "published" | "rented" | "archived";
export type LeaseTermLabel = "1 tháng" | "3 tháng" | "6 tháng" | "12 tháng";

export interface Apartment {
  id: string;
  code: string;
  title: string;
  type: ApartmentType;
  city: string;
  district: string;
  address: string;
  priceVnd: number;
  areaM2: number;
  leaseTermMonths: number;
  status: ApartmentStatus;
  images: string[];
  mainImage: string;
  views: number;
  isMine: boolean;
  isManual: boolean;
  isSublease: boolean;
  createdAt: string;
  description: string;
  latitude: number;
  longitude: number;
}

export const placeholderApartmentImage = "/images/apartment-studio.png";

const districts = ["Ngũ Hành Sơn", "Sơn Trà", "Hải Châu", "Thanh Khê", "Liên Chiểu", "Cẩm Lệ"];

function makeApartment(index: number, overrides: Partial<Apartment>): Apartment {
  const district = districts[index % districts.length];
  const coordinates = getDistrictCoordinates(district);
  const type: ApartmentType = index % 5 === 0 ? "Nhà" : index % 3 === 0 ? "Căn hộ" : "Studio";
  const status: ApartmentStatus =
    index % 11 === 0 ? "archived" : index % 7 === 0 ? "rented" : index % 4 === 0 ? "draft" : "published";
  const priceVnd = 4200000 + index * 650000;

  return {
    id: `apt-${String(index).padStart(3, "0")}`,
    code: `#${390 + index}`,
    title: `${type} ${district} ${index}`,
    type,
    city: "Đà Nẵng",
    district,
    address: `${12 + index} đường An Thượng ${index}`,
    priceVnd,
    areaM2: 26 + index * 3,
    leaseTermMonths: [1, 3, 6, 12][index % 4],
    status,
    images: [placeholderApartmentImage],
    mainImage: placeholderApartmentImage,
    views: 80 + index * 37,
    isMine: index % 2 === 0,
    isManual: index % 3 !== 0,
    isSublease: index % 5 === 0,
    createdAt: new Date(Date.UTC(2026, 5, 30 - index, 8, 0, 0)).toISOString(),
    description: `Tin căn hộ tại ${district}, đầy đủ nội thất, phù hợp thuê ngắn và dài hạn.`,
    latitude: coordinates.latitude + index * 0.0007,
    longitude: coordinates.longitude + index * 0.0007,
    ...overrides,
  };
}

export const mockApartments: Apartment[] = Array.from({ length: 24 }, (_, rawIndex) => {
  const index = rawIndex + 1;
  const overrides: Partial<Apartment> =
    index === 1
      ? {
          title: "Studio Mỹ Khê sáng thoáng",
          code: "#394",
          type: "Studio",
          district: "Ngũ Hành Sơn",
          priceVnd: 5500000,
          areaM2: 32,
          leaseTermMonths: 6,
          status: "published",
          views: 394,
          isMine: true,
          isManual: true,
          isSublease: false,
          description: "Studio sáng, gần biển Mỹ Khê, ban công thoáng và đầy đủ nội thất.",
          latitude: 16.0036,
          longitude: 108.2634,
        }
      : index === 2
        ? {
            title: "Căn hộ Mỹ An gần biển",
            code: "#812",
            type: "Căn hộ",
            district: "Ngũ Hành Sơn",
            priceVnd: 7800000,
            areaM2: 45,
            leaseTermMonths: 12,
            status: "published",
            views: 812,
            latitude: 16.006,
            longitude: 108.261,
          }
        : index === 3
          ? {
              title: "Studio Nguyễn Văn Thoại",
              code: "#271",
              type: "Studio",
              district: "Sơn Trà",
              priceVnd: 6200000,
              areaM2: 35,
              leaseTermMonths: 3,
              status: "published",
              views: 271,
              latitude: 16.1065,
              longitude: 108.2524,
            }
          : {};

  return makeApartment(index, overrides);
});

export const apartmentTypes: Array<"Bất kỳ" | ApartmentType> = ["Bất kỳ", "Căn hộ", "Studio", "Nhà"];
export const leaseTermOptions: Array<"Bất kỳ" | LeaseTermLabel> = ["Bất kỳ", "1 tháng", "3 tháng", "6 tháng", "12 tháng"];

export function formatVnd(value: number) {
  return new Intl.NumberFormat("vi-VN").format(value) + " đ";
}

export function formatAdminVnd(value: number) {
  return `${new Intl.NumberFormat("vi-VN").format(value)} VND mỗi tháng`;
}
