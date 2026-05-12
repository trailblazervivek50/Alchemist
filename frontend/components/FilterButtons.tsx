type FilterButtonsProps = {
  filter: string;
  setFilter: (value: string) => void;
};

export default function FilterButtons({
  filter,
  setFilter,
}: FilterButtonsProps) {
  return (
    <div className="flex gap-2 justify-center mt-8">
      <button
        onClick={() => setFilter("7D")}
        className={`px-3 py-1 rounded-lg text-sm ${
          filter === "7D" ? "bg-green-500 text-black" : "bg-zinc-700"
        }`}
      >
        7D
      </button>

      <button
        onClick={() => setFilter("28D")}
        className={`px-3 py-1 rounded-lg text-sm ${
          filter === "28D" ? "bg-green-500 text-black" : "bg-zinc-700"
        }`}
      >
        28D
      </button>

      <button
        onClick={() => setFilter("1Y")}
        className={`px-3 py-1 rounded-lg text-sm ${
          filter === "1Y" ? "bg-green-500 text-black" : "bg-zinc-700"
        }`}
      >
        1Y
      </button>
    </div>
  );
}
