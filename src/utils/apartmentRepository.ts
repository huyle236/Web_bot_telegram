import { Apartment, ApartmentStatus, ApartmentType } from "../data/mockApartments";
import { supabase } from "../lib/supabaseClient";
import { DA_NANG_CENTER } from "./districtCoordinates";

export interface AdminStats {
  total: number;
  published: number;
  draft: number;
  rented: number;
  archived: number;
  byType: Record<ApartmentType, number>;
}

interface ApartmentRow {
  id: string;
  code: string;
  title: string;
  type: ApartmentType;
  city: string;
  district: string;
  address: string;
  price_vnd: number;
  area_m2: number | string;
  lease_term_months: number;
  status: ApartmentStatus;
  images: string[] | null;
  main_image: string;
  views: number;
  is_mine: boolean;
  is_manual: boolean;
  is_sublease: boolean;
  description: string;
  latitude?: number | null;
  longitude?: number | null;
  created_at: string;
  updated_at?: string;
}

type ApartmentWriteRow = Omit<ApartmentRow, "updated_at">;

export const APARTMENTS_CHANGED_EVENT = "dudos:apartments-changed";

function dispatchApartmentsChanged() {
  if (typeof window === "undefined") {
    return;
  }

  window.dispatchEvent(new Event(APARTMENTS_CHANGED_EVENT));
}

function fromRow(row: ApartmentRow): Apartment {
  return {
    id: row.id,
    code: row.code,
    title: row.title,
    type: row.type,
    city: row.city,
    district: row.district,
    address: row.address,
    priceVnd: row.price_vnd,
    areaM2: Number(row.area_m2),
    leaseTermMonths: row.lease_term_months,
    status: row.status,
    images: row.images ?? [],
    mainImage: row.main_image,
    views: row.views,
    isMine: row.is_mine,
    isManual: row.is_manual,
    isSublease: row.is_sublease,
    createdAt: row.created_at,
    description: row.description,
    latitude: row.latitude ?? DA_NANG_CENTER.latitude,
    longitude: row.longitude ?? DA_NANG_CENTER.longitude,
  };
}

function toRow(apartment: Apartment): ApartmentWriteRow {
  return {
    id: apartment.id,
    code: apartment.code,
    title: apartment.title,
    type: apartment.type,
    city: apartment.city,
    district: apartment.district,
    address: apartment.address,
    price_vnd: apartment.priceVnd,
    area_m2: apartment.areaM2,
    lease_term_months: apartment.leaseTermMonths,
    status: apartment.status,
    images: apartment.images,
    main_image: apartment.mainImage,
    views: apartment.views,
    is_mine: apartment.isMine,
    is_manual: apartment.isManual,
    is_sublease: apartment.isSublease,
    description: apartment.description,
    latitude: Number.isFinite(apartment.latitude) ? apartment.latitude : DA_NANG_CENTER.latitude,
    longitude: Number.isFinite(apartment.longitude) ? apartment.longitude : DA_NANG_CENTER.longitude,
    created_at: apartment.createdAt,
  };
}

function emptyStats(): AdminStats {
  return {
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
}

function statsFromApartments(apartments: Apartment[]): AdminStats {
  return apartments.reduce((stats, apartment) => {
    stats.total += 1;
    stats[apartment.status] += 1;
    stats.byType[apartment.type] += 1;
    return stats;
  }, emptyStats());
}

export async function getAllApartments(): Promise<Apartment[]> {
  const { data, error } = await supabase.from("apartments").select("*").order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Không tải được danh sách căn hộ từ Supabase: ${error.message}`);
  }

  return (data ?? []).map((row) => fromRow(row as ApartmentRow));
}

export async function getPublicApartments(): Promise<Apartment[]> {
  const { data, error } = await supabase
    .from("apartments")
    .select("*")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Không tải được danh sách căn hộ public từ Supabase: ${error.message}`);
  }

  return (data ?? []).map((row) => fromRow(row as ApartmentRow));
}

export async function saveApartment(apartment: Apartment): Promise<Apartment> {
  const { data, error } = await supabase.from("apartments").upsert(toRow(apartment), { onConflict: "id" }).select("*").single();

  if (error) {
    throw new Error(`Không lưu được căn hộ vào Supabase: ${error.message}`);
  }

  dispatchApartmentsChanged();
  return fromRow(data as ApartmentRow);
}

export async function deleteApartment(id: string): Promise<void> {
  const { error } = await supabase.from("apartments").delete().eq("id", id);

  if (error) {
    throw new Error(`Không xóa được căn hộ trên Supabase: ${error.message}`);
  }

  dispatchApartmentsChanged();
}

export async function getAdminStats(): Promise<AdminStats> {
  const apartments = await getAllApartments();
  return statsFromApartments(apartments);
}

export function createApartmentId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
