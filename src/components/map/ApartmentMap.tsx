import { useEffect } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import { Apartment } from "../../data/mockApartments";
import { DA_NANG_CENTER } from "../../utils/districtCoordinates";
import { PriceMarker } from "./PriceMarker";

interface ApartmentMapProps {
  apartments: Apartment[];
  selectedApartmentId: string | null;
  onSelectApartment: (apartment: Apartment) => void;
}

function MapFocus({ apartment }: { apartment?: Apartment }) {
  const map = useMap();

  useEffect(() => {
    if (apartment) {
      map.flyTo([apartment.latitude, apartment.longitude], 15, { duration: 0.7 });
    }
  }, [apartment, map]);

  return null;
}

export function ApartmentMap({ apartments, selectedApartmentId, onSelectApartment }: ApartmentMapProps) {
  const selectedApartment = apartments.find((apartment) => apartment.id === selectedApartmentId);

  return (
    <MapContainer
      center={[DA_NANG_CENTER.latitude, DA_NANG_CENTER.longitude]}
      zoom={12}
      scrollWheelZoom
      className="h-[52vh] min-h-[360px] w-full md:h-[calc(100vh-64px)]"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapFocus apartment={selectedApartment} />
      {apartments.map((apartment) => (
        <PriceMarker
          key={apartment.id}
          apartment={apartment}
          active={apartment.id === selectedApartmentId}
          onSelect={onSelectApartment}
        />
      ))}
    </MapContainer>
  );
}
