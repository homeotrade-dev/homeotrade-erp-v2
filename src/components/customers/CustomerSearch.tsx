import { Search, X } from "lucide-react";

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function CustomerSearch({
  value,
  onChange,
}: Props) {
  return (
    <div className="bg-white rounded-xl shadow p-5">

      <div className="relative max-w-md">

        <Search
          size={18}
          className="absolute left-3 top-3.5 text-gray-400"
        />

        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search by Name, Contact, Mobile or City..."
          className="w-full border rounded-lg pl-10 pr-10 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute right-3 top-3 text-gray-400 hover:text-red-500"
          >
            <X size={18} />
          </button>
        )}

      </div>

    </div>
  );
}