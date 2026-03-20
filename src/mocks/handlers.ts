import { HttpResponse, http } from "msw";

import {
  createProduct,
  createStore,
  deleteProduct,
  deleteStore,
  hasStore,
  listProductsByStore,
  listStores,
  updateProduct,
  updateStore,
} from "@/src/mocks/db";
import { ProductInput, StoreInput } from "@/src/types/entities";

const API_URL = "https://mock.api.local";

function getParam(value: string | readonly string[] | undefined): string | null {
  if (!value) {
    return null;
  }

  if (typeof value === "string") {
    return value;
  }

  return value[0] ?? null;
}

export const handlers = [
  http.get(`${API_URL}/stores`, () => {
    return HttpResponse.json(listStores());
  }),

  http.post(`${API_URL}/stores`, async ({ request }) => {
    const payload = (await request.json()) as Partial<StoreInput>;

    if (!payload.name || !payload.address) {
      return HttpResponse.json(
        { message: "Nome e endereco sao obrigatorios." },
        { status: 400 },
      );
    }

    return HttpResponse.json(createStore(payload as StoreInput), { status: 201 });
  }),

  http.put(`${API_URL}/stores/:id`, async ({ request, params }) => {
    const payload = (await request.json()) as Partial<StoreInput>;

    if (!payload.name || !payload.address) {
      return HttpResponse.json(
        { message: "Nome e endereco sao obrigatorios." },
        { status: 400 },
      );
    }

    const storeId = getParam(params.id);
    if (!storeId) {
      return HttpResponse.json({ message: "Loja nao encontrada." }, { status: 404 });
    }

    const updated = updateStore(storeId, payload as StoreInput);

    if (!updated) {
      return HttpResponse.json({ message: "Loja nao encontrada." }, { status: 404 });
    }

    return HttpResponse.json(updated);
  }),

  http.delete(`${API_URL}/stores/:id`, ({ params }) => {
    const storeId = getParam(params.id);
    if (!storeId) {
      return HttpResponse.json({ message: "Loja nao encontrada." }, { status: 404 });
    }

    const removed = deleteStore(storeId);

    if (!removed) {
      return HttpResponse.json({ message: "Loja nao encontrada." }, { status: 404 });
    }

    return new HttpResponse(null, { status: 204 });
  }),

  http.get(`${API_URL}/stores/:storeId/products`, ({ params }) => {
    const storeId = getParam(params.storeId);
    if (!storeId || !hasStore(storeId)) {
      return HttpResponse.json({ message: "Loja nao encontrada." }, { status: 404 });
    }

    return HttpResponse.json(listProductsByStore(storeId));
  }),

  http.post(`${API_URL}/stores/:storeId/products`, async ({ request, params }) => {
    const storeId = getParam(params.storeId);
    if (!storeId || !hasStore(storeId)) {
      return HttpResponse.json({ message: "Loja nao encontrada." }, { status: 404 });
    }

    const payload = (await request.json()) as Partial<ProductInput>;
    const isValidPrice = typeof payload.price === "number" && Number.isFinite(payload.price);

    if (!payload.name || !payload.category || !isValidPrice) {
      return HttpResponse.json(
        { message: "Nome, categoria e preco valido sao obrigatorios." },
        { status: 400 },
      );
    }

    return HttpResponse.json(createProduct(storeId, payload as ProductInput), {
      status: 201,
    });
  }),

  http.put(`${API_URL}/products/:id`, async ({ request, params }) => {
    const payload = (await request.json()) as Partial<ProductInput>;
    const isValidPrice = typeof payload.price === "number" && Number.isFinite(payload.price);

    if (!payload.name || !payload.category || !isValidPrice) {
      return HttpResponse.json(
        { message: "Nome, categoria e preco valido sao obrigatorios." },
        { status: 400 },
      );
    }

    const productId = getParam(params.id);
    if (!productId) {
      return HttpResponse.json({ message: "Produto nao encontrado." }, { status: 404 });
    }

    const updated = updateProduct(productId, payload as ProductInput);

    if (!updated) {
      return HttpResponse.json({ message: "Produto nao encontrado." }, { status: 404 });
    }

    return HttpResponse.json(updated);
  }),

  http.delete(`${API_URL}/products/:id`, ({ params }) => {
    const productId = getParam(params.id);
    if (!productId) {
      return HttpResponse.json({ message: "Produto nao encontrado." }, { status: 404 });
    }

    const removed = deleteProduct(productId);

    if (!removed) {
      return HttpResponse.json({ message: "Produto nao encontrado." }, { status: 404 });
    }

    return new HttpResponse(null, { status: 204 });
  }),
];
