type Handler<P> = (payload: P) => void;

// [] for void payloads (emit takes no payload), [payload] otherwise.
// The brackets stop the conditional from distributing over unions.
type EmitArgs<P> = [P] extends [void] ? [] : [payload: P];

export function createEmitter<Events extends Record<string, unknown>>() {
  const handlers: { [K in keyof Events]?: Handler<Events[K]>[] } = {};

  const off = <K extends keyof Events>(event: K, handler: Handler<Events[K]>) => {
    handlers[event] = handlers[event]?.filter((h) => h !== handler);
  };

  const on = <K extends keyof Events>(event: K, handler: Handler<Events[K]>): (() => void) => {
    (handlers[event] ??= []).push(handler);
    return () => off(event, handler);
  };

  return {
    on,
    once<K extends keyof Events>(event: K, handler: Handler<Events[K]>): () => void {
      const unsubscribe = on(event, (payload) => {
        unsubscribe();
        handler(payload);
      });
      return unsubscribe;
    },
    emit<K extends keyof Events>(event: K, ...args: EmitArgs<Events[K]>): void {
      // TypeScript can't relate EmitArgs<Events[K]> back to Events[K] for an
      // unresolved K; args is [] only when the payload type is void.
      const payload = args[0] as Events[K];
      // Copy: handlers may unsubscribe during emit (once does).
      for (const handler of [...(handlers[event] ?? [])]) handler(payload);
    },
    listenerCount(event: keyof Events): number {
      return handlers[event]?.length ?? 0;
    },
  };
}

export type Emitter<Events extends Record<string, unknown>> = ReturnType<typeof createEmitter<Events>>;
