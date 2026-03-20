import { Product, ProductInput, Store, StoreInput } from "@/src/types/entities";

type StoreRecord = Omit<Store, "productCount">;

const now = () => new Date().toISOString();

const createId = () => Math.random().toString(36).slice(2, 11);

const stores: StoreRecord[] = [
  {
    id: "st-1",
    name: "Loja Centro",
    address: "Av. Brasil, 1200",
    createdAt: now(),
  },
  {
    id: "st-2",
    name: "Loja Norte",
    address: "Rua das Palmeiras, 89",
    createdAt: now(),
  },
];

const products: Product[] = [
  {
    id: "pr-1",
    storeId: "st-1",
    name: "Camiseta Basic",
    category: "Vestuário",
    price: 59.9,
    createdAt: now(),
  },
  {
    id: "pr-2",
    storeId: "st-1",
    name: "Tênis Runner",
    category: "Calçados",
    price: 299.9,
    createdAt: now(),
  },
  {
    id: "pr-3",
    storeId: "st-2",
    name: "Mochila Daily",
    category: "Acessórios",
    price: 129.9,
    createdAt: now(),
  },
];

export function listStores(): Store[] {
  return stores.map((store) => ({
    ...store,
    productCount: products.filter((product) => product.storeId === store.id).length,
  }));
}

export function createStore(input: StoreInput): Store {
  const newStore: StoreRecord = {
    id: createId(),
    name: input.name,
    address: input.address,
    createdAt: now(),
  };

  stores.push(newStore);

  return {
    ...newStore,
    productCount: 0,
  };
}

export function updateStore(id: string, input: StoreInput): Store | null {
  const index = stores.findIndex((item) => item.id === id);
  if (index < 0) {
    return null;
  }

  stores[index] = {
    ...stores[index],
    name: input.name,
    address: input.address,
  };

  return {
    ...stores[index],
    productCount: products.filter((product) => product.storeId === id).length,
  };
}

export function deleteStore(id: string): boolean {
  const storeIndex = stores.findIndex((store) => store.id === id);
  if (storeIndex < 0) {
    return false;
  }

  stores.splice(storeIndex, 1);

  for (let index = products.length - 1; index >= 0; index -= 1) {
    if (products[index].storeId === id) {
      products.splice(index, 1);
    }
  }

  return true;
}

export function listProductsByStore(storeId: string): Product[] {
  return products.filter((product) => product.storeId === storeId);
}

export function createProduct(storeId: string, input: ProductInput): Product {
  const newProduct: Product = {
    id: createId(),
    storeId,
    name: input.name,
    category: input.category,
    price: input.price,
    createdAt: now(),
  };

  products.push(newProduct);
  return newProduct;
}

export function updateProduct(id: string, input: ProductInput): Product | null {
  const index = products.findIndex((item) => item.id === id);
  if (index < 0) {
    return null;
  }

  products[index] = {
    ...products[index],
    name: input.name,
    category: input.category,
    price: input.price,
  };

  return products[index];
}

export function deleteProduct(id: string): boolean {
  const index = products.findIndex((item) => item.id === id);
  if (index < 0) {
    return false;
  }

  products.splice(index, 1);
  return true;
}

export function hasStore(storeId: string): boolean {
  return stores.some((store) => store.id === storeId);
}
