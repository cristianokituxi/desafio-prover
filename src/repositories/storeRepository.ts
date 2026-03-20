import { apiRequest } from "@/src/services/api";
import { Store, StoreInput } from "@/src/types/entities";

export class StoreRepository {
  async list(): Promise<Store[]> {
    return apiRequest<Store[]>("/stores");
  }

  async create(input: StoreInput): Promise<Store> {
    return apiRequest<Store>("/stores", {
      method: "POST",
      body: input,
    });
  }

  async update(id: string, input: StoreInput): Promise<Store> {
    return apiRequest<Store>(`/stores/${id}`, {
      method: "PUT",
      body: input,
    });
  }

  async delete(id: string): Promise<void> {
    await apiRequest<void>(`/stores/${id}`, {
      method: "DELETE",
    });
  }
}
