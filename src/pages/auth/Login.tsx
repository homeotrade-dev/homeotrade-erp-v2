import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Mail } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-white to-blue-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-2xl w-[430px] p-10">

        <div className="text-center mb-8">

          <img
            src="https://placehold.co/120x120"
            className="mx-auto rounded-full mb-5"
            alt="Logo"
          />

          <h1 className="text-3xl font-bold">
            HOMEOTRADE OS V2
          </h1>

          <p className="text-gray-500 mt-2">
            One Stop Solution
          </p>

        </div>

        <div className="space-y-5">

          <div className="relative">

            <Mail className="absolute left-3 top-3 text-gray-400" />

            <input
  type="text"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  className="w-full border rounded-lg pl-11 pr-3 py-3"
  placeholder="Username"
/>

          </div>

          <div className="relative">

            <Lock className="absolute left-3 top-3 text-gray-400" />

            <input
  type="password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  className="w-full border rounded-lg pl-11 pr-3 py-3"
  placeholder="Password"
/>

          </div>

          <button
  onClick={() => {
    if (email === "admin" && password === "admin") {
      login();
      navigate("/");
    } else {
      alert("Invalid Username or Password");
    }
  }}
  className="w-full bg-blue-700 hover:bg-blue-800 text-white rounded-lg py-3 font-semibold"
>
  LOGIN
</button>

        </div>

      </div>
    </div>
  );
}