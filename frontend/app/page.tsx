"use client";

import { useState } from "react";

import AnalyticsChart from "../components/AnalyticsChart";
import StudyInput from "../components/StudyInput";
import FilterButtons from "../components/FilterButtons";
import StatsCard from "../components/StatsCard";

export default function Home() {
  const [hours, setHours] = useState("");

  const [filter, setFilter] = useState("7D");

  const [studyData, setStudyData] = useState<{ day: string; hours: number }[]>([
    { day: "Day 1", hours: 5 },
    { day: "Day 2", hours: 6 },
    { day: "Day 3", hours: 6 },
    { day: "Day 4", hours: 7 },
    { day: "Day 5", hours: 7 },
    { day: "Day 6", hours: 8 },
    { day: "Day 7", hours: 8 },
  ]);

  const handleSave = () => {
    if (!hours) return;

    const newEntry = {
      day: `Day ${studyData.length + 1}`,
      hours: Number(hours),
    };

    setStudyData([...studyData, newEntry]);

    setHours("");
  };

  const filteredData =
    filter === "7D"
      ? studyData.slice(-7)
      : filter === "28D"
        ? studyData.slice(-28)
        : studyData;

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl">
        <h1 className="text-4xl font-bold text-center mb-2">Alchemist</h1>
        <p className="text-zinc-400 text-center mb-8">
          Track your daily study consistency
        </p>
        <StudyInput hours={hours} setHours={setHours} handleSave={handleSave} />

        <StatsCard title="Today's Study Hours" value={`${hours || 0} hrs`} />

        <FilterButtons filter={filter} setFilter={setFilter} />

        <AnalyticsChart data={filteredData} />

      </div>
    </main>
  );
}
