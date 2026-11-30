// TODO: implement a typed event emitter (see README.md).

export function createEmitter() {
  const handlers: Record<string, Array<(payload: any) => void>> = {};
  return {
    on(event: string, handler: (payload: any) => void) {
      (handlers[event] ??= []).push(handler);
      return () => {};
    },
    once(event: string, handler: (payload: any) => void) {
      return () => {};
    },
    emit(event: string, payload?: any) {
      for (const handler of handlers[event] ?? []) handler(payload);
    },
    listenerCount(event: string) {
      return 0;
    },
  };
}

export type Emitter = ReturnType<typeof createEmitter>;
