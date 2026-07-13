import CustomerForm from "./CustomerForm";
import { Customer } from "@/types/customer";

type Props = {
  open: boolean;
  onClose: () => void;
  onSubmit: (customer: Omit<Customer, "id">) => void;
  editCustomer?: Customer | null;
};

export default function CustomerModal({
  open,
  onClose,
  onSubmit,
  editCustomer,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white rounded-xl shadow-2xl w-[650px]">

        <div className="flex justify-between items-center border-b p-6">

          <h2 className="text-2xl font-bold">
            {editCustomer ? "Edit Customer" : "Add Customer"}
          </h2>

          <button
            onClick={onClose}
            className="text-2xl font-bold"
          >
            ×
          </button>

        </div>

        <div className="p-6">

          <CustomerForm
            initialData={editCustomer}
            onSubmit={(customer) => {
              onSubmit(customer);
              onClose();
            }}
          />

        </div>

      </div>

    </div>
  );
}