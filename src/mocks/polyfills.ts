// Polyfills required by MSW (msw/native) in the React Native environment.
// MessageEvent is a browser global that React Native does not ship by default.
if (typeof global.MessageEvent === "undefined") {
  class MessageEventPolyfill extends Event {
    data: unknown;
    lastEventId: string;
    origin: string;
    readonly source: null;
    readonly ports: ReadonlyArray<never>;

    constructor(type: string, init?: MessageEventInit) {
      super(type, init);
      this.data = init?.data ?? null;
      this.lastEventId = init?.lastEventId ?? "";
      this.origin = init?.origin ?? "";
      this.source = null;
      this.ports = [];
    }
  }

  (global as unknown as Record<string, unknown>).MessageEvent =
    MessageEventPolyfill;
}
