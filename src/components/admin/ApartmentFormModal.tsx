import { FormEvent, useEffect, useState } from "react";
import {
  Apartment,
  ApartmentStatus,
  ApartmentType,
  apartmentTypes,
  leaseTermOptions,
  placeholderApartmentImage,
} from "../../data/mockApartments";
import { createApartmentId } from "../../utils/apartmentRepository";
import { districtCoordinates, getDistrictCoordinates } from "../../utils/districtCoordinates";
import { statusLabels } from "../../utils/statusLabels";

interface ApartmentFormModalProps {
  apartment?: Apartment | null;
  open: boolean;
  onClose: () => void;
  onSave: (apartment: Apartment) => Promise<Apartment>;
}

interface ApartmentFormState {
  title: string;
  type: ApartmentType;
  city: string;
  district: string;
  address: string;
  priceVnd: string;
  areaM2: string;
  leaseTermMonths: string;
  status: Extract<ApartmentStatus, "draft" | "published">;
  description: string;
  mainImage: string;
  images: string;
  isMine: boolean;
  isManual: boolean;
  isSublease: boolean;
  latitude: string;
  longitude: string;
}

const defaultCoordinates = getDistrictCoordinates("Ngũ Hành Sơn");
const districtSelectOptions = Object.keys(districtCoordinates);

const defaultForm: ApartmentFormState = {
  title: "",
  type: "Căn hộ",
  city: "Đà Nẵng",
  district: "Ngũ Hành Sơn",
  address: "",
  priceVnd: "",
  areaM2: "",
  leaseTermMonths: "6",
  status: "draft",
  description: "",
  mainImage: "",
  images: "",
  isMine: true,
  isManual: true,
  isSublease: false,
  latitude: String(defaultCoordinates.latitude),
  longitude: String(defaultCoordinates.longitude),
};

function apartmentToForm(apartment: Apartment): ApartmentFormState {
  return {
    title: apartment.title,
    type: apartment.type,
    city: apartment.city,
    district: apartment.district,
    address: apartment.address,
    priceVnd: String(apartment.priceVnd),
    areaM2: String(apartment.areaM2),
    leaseTermMonths: String(apartment.leaseTermMonths),
    status: apartment.status === "published" ? "published" : "draft",
    description: apartment.description,
    mainImage: apartment.mainImage,
    images: apartment.images.join("\n"),
    isMine: apartment.isMine,
    isManual: apartment.isManual,
    isSublease: apartment.isSublease,
    latitude: String(apartment.latitude),
    longitude: String(apartment.longitude),
  };
}

export function ApartmentFormModal({ apartment, open, onClose, onSave }: ApartmentFormModalProps) {
  const [form, setForm] = useState<ApartmentFormState>(defaultForm);
  const [coordinatesTouched, setCoordinatesTouched] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }

    setError("");
    setSaving(false);
    setCoordinatesTouched(Boolean(apartment));
    setForm(apartment ? apartmentToForm(apartment) : defaultForm);
  }, [apartment, open]);

  if (!open) {
    return null;
  }

  function patchForm(patch: Partial<ApartmentFormState>) {
    setForm((currentForm) => ({ ...currentForm, ...patch }));
  }

  function handleDistrictChange(district: string) {
    const coordinates = getDistrictCoordinates(district);
    setForm((currentForm) => ({
      ...currentForm,
      district,
      ...(coordinatesTouched
        ? {}
        : {
            latitude: String(coordinates.latitude),
            longitude: String(coordinates.longitude),
          }),
    }));
  }

  async function submit(status: Extract<ApartmentStatus, "draft" | "published">) {
    const priceVnd = Number(form.priceVnd);
    const areaM2 = Number(form.areaM2);
    const latitude = Number(form.latitude);
    const longitude = Number(form.longitude);

    if (!form.title.trim()) {
      setError("Tiêu đề không được rỗng.");
      return;
    }

    if (!Number.isFinite(priceVnd) || priceVnd <= 0) {
      setError("Giá phải là số lớn hơn 0.");
      return;
    }

    if (!Number.isFinite(areaM2) || areaM2 <= 0) {
      setError("Diện tích phải là số lớn hơn 0.");
      return;
    }

    if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) {
      setError("Vĩ độ phải là số từ -90 đến 90.");
      return;
    }

    if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
      setError("Kinh độ phải là số từ -180 đến 180.");
      return;
    }

    const imageList = form.images
      .split(/\r?\n|,/)
      .map((imageUrl) => imageUrl.trim())
      .filter(Boolean);
    const mainImage = form.mainImage.trim() || imageList[0] || placeholderApartmentImage;
    const nextApartment: Apartment = {
      id: apartment?.id ?? createApartmentId(),
      code: apartment?.code ?? `#${Math.floor(100 + Math.random() * 900)}`,
      title: form.title.trim(),
      type: form.type,
      city: form.city.trim() || "Đà Nẵng",
      district: form.district.trim(),
      address: form.address.trim(),
      priceVnd,
      areaM2,
      leaseTermMonths: Number(form.leaseTermMonths),
      status,
      images: imageList.length > 0 ? imageList : [mainImage],
      mainImage,
      views: apartment?.views ?? 0,
      isMine: form.isMine,
      isManual: form.isManual,
      isSublease: form.isSublease,
      createdAt: apartment?.createdAt ?? new Date().toISOString(),
      description: form.description.trim(),
      latitude,
      longitude,
    };

    setSaving(true);
    setError("");

    try {
      await onSave(nextApartment);
      onClose();
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Không lưu được căn hộ.");
    } finally {
      setSaving(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submit(form.status);
  }

  const textInputClass = "mt-1 h-10 w-full rounded-md border border-white/10 bg-[#141b2d] px-3 text-sm text-white outline-none focus:border-[#4cceac]";
  const labelClass = "text-sm text-slate-300";

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4">
      <form className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-md bg-[#1F2A40] p-5 shadow-2xl" onSubmit={handleSubmit}>
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">Thêm căn hộ</h2>
            <p className="mt-1 text-sm text-slate-400">Nhập dữ liệu căn hộ để lưu vào Supabase.</p>
          </div>
          <button className="rounded-md px-3 py-2 text-sm font-semibold text-slate-300 hover:bg-white/5" type="button" onClick={onClose}>
            Hủy
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className={`${labelClass} md:col-span-2`}>
            Tiêu đề
            <input className={textInputClass} value={form.title} onChange={(event) => patchForm({ title: event.target.value })} />
          </label>
          <label className={labelClass}>
            Loại
            <select className={textInputClass} value={form.type} onChange={(event) => patchForm({ type: event.target.value as ApartmentType })}>
              {apartmentTypes.filter((type) => type !== "Bất kỳ").map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </label>
          <label className={labelClass}>
            Thành phố
            <input className={textInputClass} value={form.city} onChange={(event) => patchForm({ city: event.target.value })} />
          </label>
          <label className={labelClass}>
            Quận
            <select className={textInputClass} value={form.district} onChange={(event) => handleDistrictChange(event.target.value)}>
              {districtSelectOptions.map((district) => (
                <option key={district}>{district}</option>
              ))}
            </select>
          </label>
          <label className={labelClass}>
            Địa chỉ
            <input className={textInputClass} value={form.address} onChange={(event) => patchForm({ address: event.target.value })} />
          </label>
          <label className={labelClass}>
            Giá VND mỗi tháng
            <input className={textInputClass} inputMode="numeric" value={form.priceVnd} onChange={(event) => patchForm({ priceVnd: event.target.value })} />
          </label>
          <label className={labelClass}>
            Diện tích m²
            <input className={textInputClass} inputMode="numeric" value={form.areaM2} onChange={(event) => patchForm({ areaM2: event.target.value })} />
          </label>
          <label className={labelClass}>
            Kỳ hạn thuê
            <select className={textInputClass} value={`${form.leaseTermMonths} tháng`} onChange={(event) => patchForm({ leaseTermMonths: event.target.value.replace(/\D/g, "") })}>
              {leaseTermOptions.filter((term) => term !== "Bất kỳ").map((term) => (
                <option key={term}>{term}</option>
              ))}
            </select>
          </label>
          <label className={labelClass}>
            Trạng thái
            <select className={textInputClass} value={form.status} onChange={(event) => patchForm({ status: event.target.value as ApartmentFormState["status"] })}>
              <option value="draft">{statusLabels.draft}</option>
              <option value="published">{statusLabels.published}</option>
            </select>
          </label>
          <label className={labelClass}>
            Vĩ độ
            <input
              className={textInputClass}
              inputMode="decimal"
              value={form.latitude}
              onChange={(event) => {
                setCoordinatesTouched(true);
                patchForm({ latitude: event.target.value });
              }}
            />
          </label>
          <label className={labelClass}>
            Kinh độ
            <input
              className={textInputClass}
              inputMode="decimal"
              value={form.longitude}
              onChange={(event) => {
                setCoordinatesTouched(true);
                patchForm({ longitude: event.target.value });
              }}
            />
          </label>
          <label className={`${labelClass} md:col-span-2`}>
            Mô tả
            <textarea className="mt-1 min-h-24 w-full rounded-md border border-white/10 bg-[#141b2d] px-3 py-2 text-sm text-white outline-none focus:border-[#4cceac]" value={form.description} onChange={(event) => patchForm({ description: event.target.value })} />
          </label>
          <label className={labelClass}>
            URL ảnh chính
            <input className={textInputClass} value={form.mainImage} onChange={(event) => patchForm({ mainImage: event.target.value })} placeholder={placeholderApartmentImage} />
          </label>
          <label className={labelClass}>
            Số ảnh hoặc danh sách URL ảnh phụ
            <textarea className="mt-1 min-h-20 w-full rounded-md border border-white/10 bg-[#141b2d] px-3 py-2 text-sm text-white outline-none focus:border-[#4cceac]" value={form.images} onChange={(event) => patchForm({ images: event.target.value })} />
          </label>
        </div>

        <div className="mt-4 flex flex-wrap gap-3">
          {[
            { key: "isMine", label: "Của tôi" },
            { key: "isManual", label: "Tạo thủ công" },
            { key: "isSublease", label: "Cho thuê lại" },
          ].map((item) => (
            <label key={item.key} className="flex items-center gap-2 text-sm text-slate-200">
              <input
                type="checkbox"
                className="h-4 w-4 accent-[#4cceac]"
                checked={Boolean(form[item.key as keyof Pick<ApartmentFormState, "isMine" | "isManual" | "isSublease">])}
                onChange={(event) => patchForm({ [item.key]: event.target.checked })}
              />
              {item.label}
            </label>
          ))}
        </div>

        {error && <div className="mt-4 rounded-md bg-red-500/10 px-3 py-2 text-sm text-red-200">{error}</div>}

        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button className="rounded-md px-4 py-2 font-semibold text-slate-300 hover:bg-white/5 disabled:opacity-50" type="button" onClick={onClose} disabled={saving}>
            Hủy
          </button>
          <button className="rounded-md border border-[#4cceac]/40 px-4 py-2 font-semibold text-[#4cceac] disabled:opacity-50" type="button" onClick={() => void submit("draft")} disabled={saving}>
            {saving ? "Đang lưu..." : "Lưu nháp"}
          </button>
          <button className="rounded-md bg-[#4cceac] px-4 py-2 font-bold text-[#141b2d] disabled:opacity-50" type="button" onClick={() => void submit("published")} disabled={saving}>
            {saving ? "Đang lưu..." : "Đăng tin"}
          </button>
        </div>
      </form>
    </div>
  );
}
