import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

export interface TypeDonutChartItem {
  name: string;
  value: number;
  color: string;
}

interface TypeDonutChartProps {
  data: TypeDonutChartItem[];
}

export function TypeDonutChart({ data }: TypeDonutChartProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-[210px_1fr] sm:items-center">
      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={58} outerRadius={88} paddingAngle={2} stroke="none">
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ background: "#1F2A40", border: "1px solid rgba(255,255,255,.08)", color: "#fff" }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="space-y-3">
        {data.map((item) => (
          <div key={item.name} className="flex items-center justify-between rounded-md bg-[#141b2d] px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-slate-200">{item.name}</span>
            </div>
            <span className="font-semibold text-white">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
