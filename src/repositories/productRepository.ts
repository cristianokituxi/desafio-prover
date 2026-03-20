import { apiRequest } from "@/src/services/api";
import { Product, ProductInput } from "@/src/types/entities";

export class ProductRepository {
  async listByStore(storeId: string): Promise<Product[]> {
    return apiRequest<Product[]>(`/stores/${storeId}/products`);
  }

  async create(storeId: string, input: ProductInput): Promise<Product> {
    return apiRequest<Product>(`/stores/${storeId}/products`, {
      method: "POST",
      body: input,
    });
  }

  async update(productId: string, input: ProductInput): Promise<Product> {
    return apiRequest<Product>(`/products/${productId}`, {
      method: "PUT",
      body: input,
    });
  }

  async delete(productId: string): Promise<void> {
    await apiRequest<void>(`/products/${productId}`, {
      method: "DELETE",
    });
  }
}
