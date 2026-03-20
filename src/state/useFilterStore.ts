import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type FilterState = {
  storesQuery: string;
  productQueries: Record<string, string>;
  setStoresQuery: (query: string) => void;
  setProductQuery: (storeId: string, query: string) => void;
};

export const useFilterStore = create<FilterState>()(
  persist(
    (set, get) => ({
      storesQuery: "",
      productQueries: {},

      setStoresQuery: (query) => {
        set({ storesQuery: query });
      },

      setProductQuery: (storeId, query) => {
        set({
          productQueries: {
            ...get().productQueries,
            [storeId]: query,
          },
        });
      },
    }),
    {
      name: "filters-store",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
