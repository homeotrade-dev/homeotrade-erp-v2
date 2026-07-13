import { Bell, Search } from "lucide-react";

export default function Header() {
  return (
    <div className="h-20 bg-white shadow flex justify-between items-center px-8">

      <h2 className="text-2xl font-bold">
        Dashboard
      </h2>

      <div className="flex items-center gap-5">

        <div className="relative">

          <Search
            size={18}
            className="absolute left-3 top-3 text-gray-400"
          />

          <input
            placeholder="Search..."
            className="border rounded-lg pl-10 py-2 pr-4"
          />

        </div>

        <Bell />

        <img
          src="https://placehold.co/45"
          className="rounded-full"
        />

      </div>

    </div>
  );
}