import { Lock, Mail } from "lucide-react";

export default function Login() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-white to-blue-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-2xl w-[430px] p-10">

        <div className="text-center mb-8">

          <img
            src="https://placehold.co/120x120"
            className="mx-auto rounded-full mb-5"
          />

          <h1 className="text-3xl font-bold">
            HOMEOTRADE ERP V2 Login
          </h1>

          <p className="text-gray-500 mt-2">
            One Stop Solution
          </p>

        </div>

        <div className="space-y-5">

          <div className="relative">

            <Mail className="absolute left-3 top-3 text-gray-400" />

            <input
              className="w-full border rounded-lg pl-11 pr-3 py-3"
              placeholder="Email"
            />

          </div>

          <div className="relative">

            <Lock className="absolute left-3 top-3 text-gray-400" />

            <input
              type="password"
              className="w-full border rounded-lg pl-11 pr-3 py-3"
              placeholder="Password"
            />

          </div>

          <button className="w-full bg-blue-700 hover:bg-blue-800 text-white rounded-lg py-3 font-semibold">

            LOGIN

          </button>

        </div>

      </div>
    </div>
  );
}