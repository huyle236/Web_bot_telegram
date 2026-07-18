import { Apartment } from "../data/mockApartments";
import { createApartmentId } from "./apartmentRepository";

const APARTMENTS_STORAGE_KEY = "dudos.admin.apartments";
const DELETED_APARTMENT_IDS_STORAGE_KEY = "dudos.admin.deletedApartmentIds";

export { createApartmentId };

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function readJsonArray<T>(key: string): T[] {
  if (!canUseStorage()) {
    return [];
  }

  const rawValue = window.localStorage.getItem(key);
  if (!rawValue) {
    return [];
  }

  try {
    const parsed = JSON.parse(rawValue);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function writeJsonArray<T>(key: string, value: T[]) {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(key, JSON.stringify(value));
}

export function loadStoredAdminApartments(): Apartment[] {
  return readJsonArray<Apartment>(APARTMENTS_STORAGE_KEY);
}

export function saveStoredAdminApartments(apartments: Apartment[]) {
  writeJsonArray(APARTMENTS_STORAGE_KEY, apartments);
}

export function loadDeletedAdminApartmentIds(): string[] {
  return readJsonArray<unknown>(DELETED_APARTMENT_IDS_STORAGE_KEY).filter((item): item is string => typeof item === "string");
}

export function saveDeletedAdminApartmentIds(apartmentIds: string[]) {
  writeJsonArray(DELETED_APARTMENT_IDS_STORAGE_KEY, apartmentIds);
}

export function loadAllAdminApartments() {
  return loadStoredAdminApartments();
}
