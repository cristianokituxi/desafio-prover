export type Store = {
  id: string;
  name: string;
  address: string;
  productCount: number;
  createdAt: string;
};

export type StoreInput = {
  name: string;
  address: string;
};

export type Product = {
  id: string;
  storeId: string;
  name: string;
  category: string;
  price: number;
  createdAt: string;
};

export type ProductInput = {
  name: string;
  category: string;
  price: number;
};
