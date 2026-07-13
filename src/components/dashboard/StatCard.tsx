interface StatCardProps {
  title: string;
  value: string;
  icon: React.ElementType;
  color: string;
}

export default function StatCard({
  title,
  value,
  icon: Icon,
  color,
}: StatCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 flex justify-between items-center">

      <div>
        <p className="text-gray-500 text-sm">
          {title}
        </p>

        <h2 className="text-3xl font-bold mt-2">
          {value}
        </h2>
      </div>

      <div
        className={`${color} w-16 h-16 rounded-2xl flex items-center justify-center text-white`}
      >
        <Icon size={32} />
      </div>

    </div>
  );
}