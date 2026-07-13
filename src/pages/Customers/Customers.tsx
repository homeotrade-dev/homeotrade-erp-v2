import { useMemo, useState } from "react";
import CustomerModal from "@/components/customers/CustomerModal";
import { Pencil, Trash2 } from "lucide-react";

type Customer = {
  id: number;
  name: string;
  contact: string;
  mobile: string;
  city: string;
  outstanding: number;
};

export default function Customers() {
  const [openCustomerModal, setOpenCustomerModal] = useState(false);
  const [search, setSearch] = useState("");

  const [customers, setCustomers] = useState<Customer[]>([
    {
      id: 1,
      name: "Sample Medical Store",
      contact: "Ramesh",
      mobile: "9876543210",
      city: "Hyderabad",
      outstanding: 12500,
    },
  ]);

  const handleSaveCustomer = (customer: Omit<Customer, "id">) => {
    const newCustomer: Customer = {
      id: Date.now(),
      ...customer,
    };

    setCustomers((prev) => [...prev, newCustomer]);
  };

  const handleDeleteCustomer = (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this customer?"
    );

    if (!confirmed) return;

    setCustomers((prev) =>
      prev.filter((customer) => customer.id !== id)
    );
  };

  const filteredCustomers = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) return customers;

    return customers.filter((customer) => {
      return (
        customer.name.toLowerCase().includes(keyword) ||
        customer.contact.toLowerCase().includes(keyword) ||
        customer.mobile.includes(search) ||
        customer.city.toLowerCase().includes(keyword)
      );
    });
  }, [customers, search]);

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-3xl font-bold">
            Customers
          </h1>

          <p className="text-gray-500">
            Manage all your customers
          </p>

        </div>

        <button
          onClick={() => setOpenCustomerModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
        >
          + Add Customer
        </button>

      </div>

      <div className="bg-white rounded-xl shadow p-5">

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search Customer..."
          className="border rounded-lg px-4 py-2 w-full md:w-96"
        />

      </div>

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="text-left p-4">
                Customer
              </th>

              <th className="text-left p-4">
                Contact
              </th>

              <th className="text-left p-4">
                Mobile
              </th>

              <th className="text-left p-4">
                City
              </th>

              <th className="text-left p-4">
                Outstanding
              </th>

              <th className="text-center p-4">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>
                        {filteredCustomers.length > 0 ? (
              filteredCustomers.map((customer) => (
                <tr
                  key={customer.id}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="p-4 font-medium">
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

                  <td className="p-4 text-red-600 font-medium">
                    ₹{customer.outstanding.toLocaleString()}
                  </td>

                  <td className="p-4">
                    <div className="flex justify-center gap-3">

                      <button
                        className="text-blue-600 hover:text-blue-800"
                        title="Edit Customer"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        onClick={() =>
                          handleDeleteCustomer(customer.id)
                        }
                        className="text-red-600 hover:text-red-800"
                        title="Delete Customer"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="text-center py-10 text-gray-500"
                >
                  No customers found.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

      <CustomerModal
        open={openCustomerModal}
        onClose={() => setOpenCustomerModal(false)}
        onSave={handleSaveCustomer}
      />

    </div>
  );
}