const brokers = [
  { name: "Minh Nguyen", role: "Quản lý", apartments: 152 },
  { name: "An Tran", role: "Môi giới", apartments: 84 },
  { name: "Linh Pham", role: "Môi giới", apartments: 61 },
];

export function AdminBrokersPage() {
  return (
    <div className="px-4 py-6 sm:px-6 lg:px-8">
      <h1 className="text-[32px] font-bold text-white">Môi giới</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {brokers.map((broker) => (
          <article key={broker.name} className="rounded-md bg-[#1F2A40] p-5 shadow-admin">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-[#4cceac] font-bold text-[#141b2d]">{broker.name[0]}</div>
            <h2 className="mt-4 font-semibold text-white">{broker.name}</h2>
            <p className="mt-1 text-sm text-slate-400">{broker.role}</p>
            <p className="mt-4 text-sm text-slate-300">{broker.apartments} căn hộ đang quản lý</p>
          </article>
        ))}
      </div>
    </div>
  );
}
