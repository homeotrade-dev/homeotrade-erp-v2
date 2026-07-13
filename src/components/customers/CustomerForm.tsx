import { Customer, emptyCustomer } from "@/types/customer";
import { useEffect, useState } from "react";

type Props = {
  initialData?: Customer | null;
  onSubmit: (customer: Omit<Customer, "id">) => void;
};

export default function CustomerForm({
  initialData,
  onSubmit,
}: Props) {
  const [form, setForm] =
    useState<Omit<Customer, "id">>(emptyCustomer);

  useEffect(() => {
    if (initialData) {
      setForm({
        name: initialData.name,
        contact: initialData.contact,
        mobile: initialData.mobile,
        city: initialData.city,
        outstanding: initialData.outstanding,
      });
    } else {
      setForm(emptyCustomer);
    }
  }, [initialData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        name === "outstanding"
          ? Number(value)
          : value,
    }));
  };

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (
      form.name.trim() === "" ||
      form.mobile.trim() === ""
    ) {
      alert("Customer Name and Mobile are required.");
      return;
    }

    onSubmit(form);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Customer Name"
        className="w-full border rounded-lg p-3"
      />

      <input
        name="contact"
        value={form.contact}
        onChange={handleChange}
        placeholder="Contact Person"
        className="w-full border rounded-lg p-3"
      />

      <input
        name="mobile"
        value={form.mobile}
        onChange={handleChange}
        placeholder="Mobile Number"
        className="w-full border rounded-lg p-3"
      />

      <input
        name="city"
        value={form.city}
        onChange={handleChange}
        placeholder="City"
        className="w-full border rounded-lg p-3"
      />

      <input
        name="outstanding"
        type="number"
        value={form.outstanding}
        onChange={handleChange}
        placeholder="Outstanding"
        className="w-full border rounded-lg p-3"
      />

      <div className="flex justify-end gap-3 pt-4">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
        >
          {initialData
            ? "Update Customer"
            : "Save Customer"}
        </button>
      </div>
    </form>
  );
}