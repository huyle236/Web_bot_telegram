import L from "leaflet";
import { Marker, Popup } from "react-leaflet";
import { Apartment } from "../../data/mockApartments";
import { formatVndPerMonth, formatVndShort } from "../../utils/formatCurrency";

interface PriceMarkerProps {
  apartment: Apartment;
  active: boolean;
  onSelect: (apartment: Apartment) => void;
}

export function PriceMarker({ apartment, active, onSelect }: PriceMarkerProps) {
  const icon = L.divIcon({
    className: "",
    html: `<div class=\"price-marker ${active ? "price-marker-active" : ""}\">${formatVndShort(apartment.priceVnd)}</div>`,
    iconSize: [72, 32],
    iconAnchor: [36, 16],
    popupAnchor: [0, -18],
  });

  return (
    <Marker position={[apartment.latitude, apartment.longitude]} icon={icon} eventHandlers={{ click: () => onSelect(apartment) }}>
      <Popup>
        <div className="w-52">
          <img src={apartment.mainImage} alt="" className="mb-2 h-24 w-full rounded-md object-cover" />
          <div className="font-semibold text-slate-950">{apartment.title}</div>
          <div className="mt-1 text-sm text-slate-600">{apartment.district}</div>
          <div className="mt-2 font-bold text-blue-700">{formatVndPerMonth(apartment.priceVnd)}</div>
          <a className="mt-3 inline-flex rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white" href="/apartments">
            Xem căn hộ
          </a>
        </div>
      </Popup>
    </Marker>
  );
}
