import Customers from "@/pages/Customers/Customers";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "@/layouts/MainLayout";

import Dashboard from "@/pages/Dashboard/Dashboard";
import Login from "@/pages/auth/Login";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login */}
        <Route path="/login" element={<Login />} />

        {/* Dashboard Layout */}
        <Route path="/" element={<MainLayout />}>
    <Route index element={<Dashboard />} />
    <Route path="customers" element={<Customers />} />
</Route>

      </Routes>
    </BrowserRouter>
  );
}