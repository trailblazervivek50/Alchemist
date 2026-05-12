type StatsCardProps = {
  title: string;
  value: string;
};

export default function StatsCard({ title, value }: StatsCardProps) {
  return (
    <div className="mt-6 text-center bg-zinc-800 rounded-2xl p-5">
      <p className="text-zinc-400">{title}</p>

      <h2 className="text-4xl font-bold mt-2">{value}</h2>
    </div>
  );
}
