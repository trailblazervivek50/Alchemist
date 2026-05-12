type StudyInputProps = {
  hours: string;
  setHours: (value: string) => void;
  handleSave: () => void;
};

export default function StudyInput({
  hours,
  setHours,
  handleSave,
}: StudyInputProps) {

  return (

    <div>

      <input
        type="number"
        placeholder="Enter study hours"
        value={hours}
        onChange={(e) => setHours(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSave();
          }
        }}
        className="w-full bg-zinc-800 p-4 rounded-xl outline-none text-lg focus:ring-2 focus:ring-green-500"
      />

      <button
        onClick={handleSave}
        className="w-full mt-5 bg-green-500 hover:bg-green-400 transition-all duration-300 text-black font-bold p-4 rounded-xl"
      >
        Save Hours
      </button>

    </div>

  );
}