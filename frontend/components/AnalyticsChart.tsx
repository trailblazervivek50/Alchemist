"use client";

import {
  LineChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type StudyDataType = {
  day: string;
  hours: number;
};

type AnalyticsChartProps = {
  data: StudyDataType[];
};

export default function AnalyticsChart({ data }: AnalyticsChartProps) {
  if (data.length === 0) {
    return (
      <div className="mt-10 bg-zinc-800 rounded-2xl p-6 text-center text-zinc-400">
        No study data yet.
      </div>
    );
  }

  return (
    <div className="mt-10 bg-zinc-800 rounded-2xl p-4 h-72">
      <h3 className="text-xl font-bold mb-4">Study Analytics</h3>

      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data}>
          <XAxis dataKey="day" stroke="#888" />

          <YAxis stroke="#888" />

          <Tooltip />

          <Bar dataKey="hours" fill="#14532d" radius={[10, 10, 0, 0]} />

          <Line
            type="monotone"
            dataKey="hours"
            stroke="#00ff88"
            strokeWidth={3}
            dot={{
              r: 6,
              fill: "#00ff88",
            }}
            activeDot={{
              r: 8,
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
