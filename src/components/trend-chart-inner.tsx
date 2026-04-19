"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceArea,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type Point = { date: string; value: number };

export function TrendChartInner({
  data,
  refLow,
  refHigh,
  unit,
}: {
  data: Point[];
  refLow: number;
  refHigh: number;
  unit: string;
}) {
  const values = data.map((d) => d.value);
  const min = Math.min(refLow, ...values);
  const max = Math.max(refHigh, ...values);
  const pad = (max - min) * 0.2 || 1;

  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6A8D7A" stopOpacity={0.55} />
              <stop offset="100%" stopColor="#6A8D7A" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(106,141,122,0.12)" vertical={false} />
          <XAxis
            dataKey="date"
            stroke="rgba(244,247,245,0.48)"
            tick={{ fontSize: 11 }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            domain={[min - pad, max + pad]}
            stroke="rgba(244,247,245,0.48)"
            tick={{ fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            width={40}
          />
          <ReferenceArea
            y1={refLow}
            y2={refHigh}
            fill="#7FC29B"
            fillOpacity={0.06}
            stroke="none"
          />
          <Tooltip
            cursor={{ stroke: "rgba(211,221,220,0.3)", strokeWidth: 1 }}
            contentStyle={{
              background: "#162e2a",
              border: "1px solid rgba(106,141,122,0.45)",
              borderRadius: 12,
              color: "#f4f7f5",
              fontSize: 12,
            }}
            formatter={(v) => [`${v} ${unit}`, "Value"]}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#D3DDDC"
            strokeWidth={2}
            fill="url(#trendFill)"
            dot={{ r: 3, fill: "#D3DDDC", strokeWidth: 0 }}
            activeDot={{ r: 5, fill: "#fff" }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
