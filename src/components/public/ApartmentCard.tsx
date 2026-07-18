import { Heart } from "lucide-react";
import { Apartment, formatVnd } from "../../data/mockApartments";

interface ApartmentCardProps {
  apartment: Apartment;
}

const defaultTint = "rgba(37, 99, 235, 0.08)";

export function ApartmentCard({ apartment }: ApartmentCardProps) {
  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:border-blue-300 hover:shadow-soft">
      <div
        className="apartment-image-tint relative aspect-[16/10]"
        style={{ "--tint": defaultTint, backgroundImage: `linear-gradient(${defaultTint}, ${defaultTint}), url(${apartment.mainImage})` } as React.CSSProperties}
      >
        <button className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-slate-700 shadow">
          <Heart className="h-5 w-5" />
        </button>
        <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white">
          1/{Math.max(apartment.images.length, 1)}
        </span>
        <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
          {Array.from({ length: Math.min(Math.max(apartment.images.length, 1), 6) }).map((_, index) => (
            <span key={index} className={`h-1.5 w-1.5 rounded-full ${index === 0 ? "bg-white" : "bg-white/55"}`} />
          ))}
        </div>
      </div>
      <div className="p-4">
        <h2 className="text-lg font-semibold text-slate-950">{apartment.title}</h2>
        <p className="mt-1 text-sm text-slate-500">
          {apartment.district} · {apartment.areaM2} m2
        </p>
        <div className="mt-3 text-xl font-bold text-slate-950">{formatVnd(apartment.priceVnd)} / tháng</div>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-800">{apartment.type}</span>
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-800">{apartment.leaseTermMonths} tháng</span>
        </div>
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">{apartment.description}</p>
      </div>
    </article>
  );
}
