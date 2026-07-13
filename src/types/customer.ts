export interface Customer {
  id: number;
  name: string;
  contact: string;
  mobile: string;
  city: string;
  outstanding: number;
}

export const emptyCustomer: Omit<Customer, "id"> = {
  name: "",
  contact: "",
  mobile: "",
  city: "",
  outstanding: 0,
};