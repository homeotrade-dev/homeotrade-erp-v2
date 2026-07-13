import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jan", sales: 12 },
  { month: "Feb", sales: 18 },
  { month: "Mar", sales: 16 },
  { month: "Apr", sales: 28 },
  { month: "May", sales: 24 },
  { month: "Jun", sales: 35 },
  { month: "Jul", sales: 40 },
];

export default function SalesChart() {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 h-[380px]">
      <h2 className="text-xl font-bold mb-5">
        Sales Analytics
      </h2>

      <ResponsiveContainer width="100%" height="90%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="sales"
            stroke="#2563eb"
            strokeWidth={4}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}