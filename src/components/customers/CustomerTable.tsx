import { Pencil, Trash2 } from "lucide-react";
import { Customer } from "@/types/customer";

type Props = {
  customers: Customer[];
  onEdit: (customer: Customer) => void;
  onDelete: (id: number) => void;
};

export default function CustomerTable({
  customers,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">

      <table className="w-full">

        <thead className="bg-slate-100">

          <tr>

            <th className="text-left p-4">Customer</th>

            <th className="text-left p-4">Contact</th>

            <th className="text-left p-4">Mobile</th>

            <th className="text-left p-4">City</th>

            <th className="text-right p-4">Outstanding</th>

            <th className="text-center p-4">Actions</th>

          </tr>

        </thead>

        <tbody>

          {customers.length === 0 ? (

            <tr>

              <td
                colSpan={6}
                className="text-center py-10 text-gray-500"
              >
                No customers found
              </td>

            </tr>

          ) : (

            customers.map((customer) => (

              <tr
                key={customer.id}
                className="border-t hover:bg-slate-50 transition"
              >

                <td className="p-4 font-semibold">
                  {customer.name}
                </td>

                <td className="p-4">
                  {customer.contact}
                </td>

                <td className="p-4">
                  {customer.mobile}
                </td>

                <td className="p-4">
                  {customer.city}
                </td>

                <td className="p-4 text-right text-red-600 font-semibold">
                  ₹ {customer.outstanding.toLocaleString()}
                </td>

                <td className="p-4">

                  <div className="flex justify-center gap-3">

                    <button
                      onClick={() => onEdit(customer)}
                      className="w-9 h-9 rounded-lg bg-blue-100 hover:bg-blue-200 text-blue-700 flex items-center justify-center"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      onClick={() => onDelete(customer.id)}
                      className="w-9 h-9 rounded-lg bg-red-100 hover:bg-red-200 text-red-700 flex items-center justify-center"
                    >
                      <Trash2 size={17} />
                    </button>

                  </div>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>
  );
}