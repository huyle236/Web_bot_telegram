export const DA_NANG_CENTER = {
  latitude: 16.047079,
  longitude: 108.20623,
};

export const districtCoordinates: Record<string, { latitude: number; longitude: number }> = {
  "Hải Châu": { latitude: 16.0678, longitude: 108.2208 },
  "Sơn Trà": { latitude: 16.1065, longitude: 108.2524 },
  "Ngũ Hành Sơn": { latitude: 16.0036, longitude: 108.2634 },
  "Thanh Khê": { latitude: 16.0718, longitude: 108.1907 },
  "Liên Chiểu": { latitude: 16.074, longitude: 108.15 },
  "Cẩm Lệ": { latitude: 16.0154, longitude: 108.1896 },
};

export const districtOptions = ["Bất kỳ", ...Object.keys(districtCoordinates)] as const;

export function getDistrictCoordinates(district: string) {
  return districtCoordinates[district] ?? DA_NANG_CENTER;
}
