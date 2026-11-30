# 20 · Capstone: a typed event emitter

**Stage:** 5 · Real-world TypeScript · **Level:** Advanced · **Topic:** Generic maps of events, conditional rest parameters · **File:** `emitter.ts` · ★ Interview problem

**Builds on:** generics & `keyof` (5–6), conditional types (11).  
**New here:** a library-quality generic API where one type parameter (a map of event names to payloads) types every method, including events that take **no** payload.

A classic interview and library-design task. Callers describe their events
once:

```ts
type AppEvents = {
  login: { userId: string };
  logout: void;               // no payload
  cartChanged: { count: number };
};
const bus = createEmitter<AppEvents>();

bus.on('login', (payload) => payload.userId);   // payload: { userId: string }
bus.emit('cartChanged', { count: 3 });
bus.emit('logout');                              // no payload needed
bus.emit('login');                               // ✗ payload required
bus.emit('logon', { userId: '1' });              // ✗ unknown event
```

## Your task

Implement **`createEmitter<Events>()`** in `emitter.ts`, where `Events` is an
object type mapping event names to payload types (`void` for none). It
returns an object with:

- **`on(event, handler)`**: `handler` receives that event's payload. Returns an
  **unsubscribe** function.
- **`once(event, handler)`**: like `on`, but the handler runs at most once.
- **`emit(event, payload)`**: calls that event's handlers in the order they
  were added. For events whose payload is `void`, `emit(event)` takes **no**
  second argument; for all others the payload is **required**.
- **`listenerCount(event)`** → `number`.

Rules: unknown event names and wrong payloads are compile errors. A handler
that unsubscribes itself (or another handler) during `emit` must not break
the current emit. Copy the handler list before calling.

Also export the type **`Emitter<Events>`** (the return type of `createEmitter`).

## Check it

Press **▶ Run tests**, or `npm run check ts-20`.

<details><summary>Hint</summary>

```ts
type Handler<P> = (payload: P) => void;
type EmitArgs<P> = [P] extends [void] ? [] : [payload: P];

export function createEmitter<Events extends Record<string, unknown>>() {
  const handlers: { [K in keyof Events]?: Handler<Events[K]>[] } = {};
  return {
    on<K extends keyof Events>(event: K, handler: Handler<Events[K]>): () => void { … },
    emit<K extends keyof Events>(event: K, ...args: EmitArgs<Events[K]>): void { … },
    …
  };
}
export type Emitter<Events extends Record<string, unknown>> = ReturnType<typeof createEmitter<Events>>;
```
Inside `emit`, the payload is `args[0]`. TypeScript can't relate
`EmitArgs<Events[K]>` back to `Events[K]` generically, so one assertion in
that single spot is acceptable. Say why in a comment.
</details>

<details><summary>Topics to read (official TypeScript docs)</summary>

- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Rest parameters and tuple types](https://www.typescriptlang.org/docs/handbook/2/functions.html#rest-parameters-and-arguments)
- [Instantiation expressions (`typeof f<T>`)](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-4-7.html#instantiation-expressions)
</details>

<details><summary>Full explainer (spoilers)</summary>

**One solution**

```ts
type Handler<P> = (payload: P) => void;
type EmitArgs<P> = [P] extends [void] ? [] : [payload: P];

export function createEmitter<Events extends Record<string, unknown>>() {
  const handlers: { [K in keyof Events]?: Handler<Events[K]>[] } = {};
  const off = <K extends keyof Events>(event: K, handler: Handler<Events[K]>) => {
    handlers[event] = handlers[event]?.filter((h) => h !== handler);
  };
  const on = <K extends keyof Events>(event: K, handler: Handler<Events[K]>) => {
    (handlers[event] ??= []).push(handler);
    return () => off(event, handler);
  };
  return {
    on,
    once<K extends keyof Events>(event: K, handler: Handler<Events[K]>) {
      const unsubscribe = on(event, (payload) => { unsubscribe(); handler(payload); });
      return unsubscribe;
    },
    emit<K extends keyof Events>(event: K, ...args: EmitArgs<Events[K]>) {
      const payload = args[0] as Events[K];   // EmitArgs is [] only when the payload is void
      for (const h of [...(handlers[event] ?? [])]) h(payload);
    },
    listenerCount: (event: keyof Events) => handlers[event]?.length ?? 0,
  };
}
```

**The two type-level ideas**

1. **One map types everything.** `K extends keyof Events` captures which event
   you named, and `Events[K]` is its payload. `on`, `emit` and `once` stay in
   sync without repeating anything.
2. **Optional-or-required arguments via a tuple.** `...args: EmitArgs<P>` is a
   rest parameter whose *tuple type* is `[]` (no arguments) for `void`
   payloads and `[payload: P]` otherwise. Wrapping in `[P] extends [void]`
   prevents distribution over unions (exercise 11).

**Copying handlers before emitting**

`once` removes itself while `emit` is iterating. Iterating the live array
would skip the next handler (the array shifts under the loop). Copying
(`[...list]`) is how Node's `EventEmitter` and the DOM avoid it.

**The one assertion**

`args[0]` has type `EmitArgs<Events[K]>[0]`, which TypeScript can't simplify
for an unresolved `K`. A cast confined to one line, with a comment, inside a
well-typed API is a reasonable trade, unlike the casts in exercise 19, which
sat at call sites and hid real bugs.

**Where you'll see this**

Typed event buses, analytics `track('event', props)` APIs, WebSocket message
handlers, `mitt` and `nanoevents`, and the `on${Capitalize<E>}` props of
component libraries.
</details>
