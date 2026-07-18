import { LucideIcon } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

interface StatCardProps {
  label: string;
  value: number;
  color: string;
  percent: number;
  icon: LucideIcon;
}

export function StatCard({ label, value, color, percent, icon: Icon }: StatCardProps) {
  return (
    <article className="rounded-md bg-[#1F2A40] p-5 shadow-admin">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="grid h-10 w-10 place-items-center rounded-md bg-[#141b2d] text-[#4cceac]">
            <Icon className="h-5 w-5" />
          </div>
          <div className="mt-4 text-[28px] font-bold leading-none text-white">{value}</div>
          <div className="mt-2 text-sm font-semibold text-[#4cceac]">{label}</div>
        </div>
        <div className="h-16 w-16">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={[{ value: percent }, { value: 100 - percent }]}
                dataKey="value"
                innerRadius={22}
                outerRadius={31}
                startAngle={90}
                endAngle={450}
                stroke="none"
              >
                <Cell fill={color} />
                <Cell fill="#29344f" />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </article>
  );
}
