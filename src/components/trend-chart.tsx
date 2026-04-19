"use client";

import dynamic from "next/dynamic";

type Point = { date: string; value: number };

type Props = {
  data: Point[];
  refLow: number;
  refHigh: number;
  unit: string;
};

const Inner = dynamic(() => import("./trend-chart-inner").then((m) => m.TrendChartInner), {
  ssr: false,
  loading: () => <div className="h-[260px] w-full animate-pulse rounded-xl bg-white/[0.03]" />,
});

export function TrendChart(props: Props) {
  return <Inner {...props} />;
}
