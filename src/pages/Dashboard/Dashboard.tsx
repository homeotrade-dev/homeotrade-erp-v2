import StatCard from "@/components/dashboard/StatCard";
import { dashboardCards } from "@/data/dashboard";
import SalesChart from "@/components/dashboard/SalesChart";

export default function Dashboard() {
  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-4xl font-bold">
          Welcome Admin 👋
        </h1>

        <p className="text-gray-500 mt-2">
          HOMEOTRADE ERP Dashboard
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

        {dashboardCards.map((card) => (
  <StatCard
    key={card.title}
    title={card.title}
    value={card.value}
    icon={card.icon}
    color={card.color}
  />
))}
<SalesChart />

      </div>

    </div>
  );
}