import { create } from "zustand";

import { ProductRepository } from "@/src/repositories/productRepository";
import { StoreRepository } from "@/src/repositories/storeRepository";
import { Product, ProductInput, Store, StoreInput } from "@/src/types/entities";

type InventoryState = {
  stores: Store[];
  productsByStore: Record<string, Product[]>;
  isLoading: boolean;
  errorMessage: string | null;
  bootstrap: () => Promise<void>;
  refreshStores: () => Promise<void>;
  refreshProducts: (storeId: string) => Promise<void>;
  createStore: (input: StoreInput) => Promise<void>;
  updateStore: (storeId: string, input: StoreInput) => Promise<void>;
  deleteStore: (storeId: string) => Promise<void>;
  createProduct: (storeId: string, input: ProductInput) => Promise<void>;
  updateProduct: (storeId: string, productId: string, input: ProductInput) => Promise<void>;
  deleteProduct: (storeId: string, productId: string) => Promise<void>;
  clearError: () => void;
};

const storeRepository = new StoreRepository();
const productRepository = new ProductRepository();

async function runWithState<T>(
  set: (partial: Partial<InventoryState>) => void,
  action: () => Promise<T>,
): Promise<T> {
  try {
    set({ isLoading: true, errorMessage: null });
    return await action();
  } catch (error) {
    const message = error instanceof Error ? error.message : "Erro inesperado";
    set({ errorMessage: message });
    throw error;
  } finally {
    set({ isLoading: false });
  }
}

export const useInventoryStore = create<InventoryState>((set, get) => ({
  stores: [],
  productsByStore: {},
  isLoading: false,
  errorMessage: null,

  bootstrap: async () => {
    await runWithState(set, async () => {
      const stores = await storeRepository.list();
      set({ stores });
    });
  },

  refreshStores: async () => {
    await runWithState(set, async () => {
      const stores = await storeRepository.list();
      set({ stores });
    });
  },

  refreshProducts: async (storeId) => {
    await runWithState(set, async () => {
      const products = await productRepository.listByStore(storeId);
      set({
        productsByStore: {
          ...get().productsByStore,
          [storeId]: products,
        },
      });
    });
  },

  createStore: async (input) => {
    await runWithState(set, async () => {
      await storeRepository.create(input);
      const stores = await storeRepository.list();
      set({ stores });
    });
  },

  updateStore: async (storeId, input) => {
    await runWithState(set, async () => {
      await storeRepository.update(storeId, input);
      const stores = await storeRepository.list();
      set({ stores });
    });
  },

  deleteStore: async (storeId) => {
    await runWithState(set, async () => {
      await storeRepository.delete(storeId);
      const stores = await storeRepository.list();
      const productsByStore = { ...get().productsByStore };
      delete productsByStore[storeId];
      set({ stores, productsByStore });
    });
  },

  createProduct: async (storeId, input) => {
    await runWithState(set, async () => {
      await productRepository.create(storeId, input);
      const products = await productRepository.listByStore(storeId);
      const stores = await storeRepository.list();
      set({
        stores,
        productsByStore: {
          ...get().productsByStore,
          [storeId]: products,
        },
      });
    });
  },

  updateProduct: async (storeId, productId, input) => {
    await runWithState(set, async () => {
      await productRepository.update(productId, input);
      const products = await productRepository.listByStore(storeId);
      const stores = await storeRepository.list();
      set({
        stores,
        productsByStore: {
          ...get().productsByStore,
          [storeId]: products,
        },
      });
    });
  },

  deleteProduct: async (storeId, productId) => {
    await runWithState(set, async () => {
      await productRepository.delete(productId);
      const products = await productRepository.listByStore(storeId);
      const stores = await storeRepository.list();
      set({
        stores,
        productsByStore: {
          ...get().productsByStore,
          [storeId]: products,
        },
      });
    });
  },

  clearError: () => {
    set({ errorMessage: null });
  },
}));
