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

let isStarted = false;
let originalFetch: typeof global.fetch | null = null;

type JsonBody = Record<string, unknown> | Array<unknown> | null;

function jsonResponse(body: JsonBody, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function emptyResponse(status = 204): Response {
  return new Response(null, { status });
}

function parsePath(url: string): string {
  try {
    const parsed = new URL(url);
    return parsed.pathname;
  } catch {
    return "";
  }
}

function parseBody(body?: BodyInit | null): unknown {
  if (typeof body !== "string") {
    return null;
  }

  try {
    return JSON.parse(body);
  } catch {
    return null;
  }
}

function isValidPrice(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function handleMockRequest(url: string, method: string, body?: BodyInit | null): Response {
  const path = parsePath(url);

  if (path === "/stores" && method === "GET") {
    return jsonResponse(listStores());
  }

  if (path === "/stores" && method === "POST") {
    const payload = parseBody(body) as Partial<StoreInput> | null;
    if (!payload?.name || !payload?.address) {
      return jsonResponse({ message: "Nome e endereco sao obrigatorios." }, 400);
    }

    return jsonResponse(createStore(payload as StoreInput), 201);
  }

  const updateStoreMatch = path.match(/^\/stores\/([^/]+)$/);
  if (updateStoreMatch && method === "PUT") {
    const payload = parseBody(body) as Partial<StoreInput> | null;
    if (!payload?.name || !payload?.address) {
      return jsonResponse({ message: "Nome e endereco sao obrigatorios." }, 400);
    }

    const updated = updateStore(updateStoreMatch[1], payload as StoreInput);
    if (!updated) {
      return jsonResponse({ message: "Loja nao encontrada." }, 404);
    }

    return jsonResponse(updated);
  }

  const deleteStoreMatch = path.match(/^\/stores\/([^/]+)$/);
  if (deleteStoreMatch && method === "DELETE") {
    const removed = deleteStore(deleteStoreMatch[1]);
    if (!removed) {
      return jsonResponse({ message: "Loja nao encontrada." }, 404);
    }

    return emptyResponse(204);
  }

  const storeProductsMatch = path.match(/^\/stores\/([^/]+)\/products$/);
  if (storeProductsMatch && method === "GET") {
    const storeId = storeProductsMatch[1];
    if (!hasStore(storeId)) {
      return jsonResponse({ message: "Loja nao encontrada." }, 404);
    }

    return jsonResponse(listProductsByStore(storeId));
  }

  if (storeProductsMatch && method === "POST") {
    const storeId = storeProductsMatch[1];
    if (!hasStore(storeId)) {
      return jsonResponse({ message: "Loja nao encontrada." }, 404);
    }

    const payload = parseBody(body) as Partial<ProductInput> | null;
    if (!payload?.name || !payload?.category || !isValidPrice(payload?.price)) {
      return jsonResponse({ message: "Nome, categoria e preco valido sao obrigatorios." }, 400);
    }

    return jsonResponse(createProduct(storeId, payload as ProductInput), 201);
  }

  const productMatch = path.match(/^\/products\/([^/]+)$/);
  if (productMatch && method === "PUT") {
    const payload = parseBody(body) as Partial<ProductInput> | null;
    if (!payload?.name || !payload?.category || !isValidPrice(payload?.price)) {
      return jsonResponse({ message: "Nome, categoria e preco valido sao obrigatorios." }, 400);
    }

    const updated = updateProduct(productMatch[1], payload as ProductInput);
    if (!updated) {
      return jsonResponse({ message: "Produto nao encontrado." }, 404);
    }

    return jsonResponse(updated);
  }

  if (productMatch && method === "DELETE") {
    const removed = deleteProduct(productMatch[1]);
    if (!removed) {
      return jsonResponse({ message: "Produto nao encontrado." }, 404);
    }

    return emptyResponse(204);
  }

  return jsonResponse({ message: "Endpoint nao encontrado." }, 404);
}

export function startMockServer() {
  if (isStarted) {
    return;
  }

  originalFetch = global.fetch;

  global.fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const url = typeof input === "string" ? input : input.toString();

    if (url.startsWith(API_URL)) {
      const method = (init?.method ?? "GET").toUpperCase();
      return handleMockRequest(url, method, init?.body);
    }

    if (!originalFetch) {
      throw new Error("Fetch original nao disponivel.");
    }

    return originalFetch(input, init);
  };

  isStarted = true;
}

export function stopMockServer() {
  if (originalFetch) {
    global.fetch = originalFetch;
  }
  originalFetch = null;
  isStarted = false;
}
