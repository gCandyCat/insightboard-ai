export type DatasetFieldType = "date" | "category" | "number";

export type EcommerceOrder = {
  order_date: string;
  category: string;
  region: string;
  sales: number;
  quantity: number;
  profit: number;
  customer_type: string;
};

export type DatasetField = {
  name: keyof EcommerceOrder;
  label: string;
  type: DatasetFieldType;
  description: string;
};

export type DatasetSummary = {
  id: string;
  name: string;
  rowCount: number;
  fields: readonly DatasetField[];
};
