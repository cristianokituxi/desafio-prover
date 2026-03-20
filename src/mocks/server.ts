import "@/src/mocks/polyfills";

import { setupServer } from "msw/native";

import { handlers } from "@/src/mocks/handlers";

const server = setupServer(...handlers);

let isStarted = false;

export function startMockServer() {
  if (isStarted) {
    return;
  }

  server.listen({ onUnhandledRequest: "bypass" });
  isStarted = true;
}

export function stopMockServer() {
  server.close();
  isStarted = false;
}
