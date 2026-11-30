export type HandlerName<E extends string> = `on${Capitalize<E>}`;

export type CssLength = `${number}${'px' | 'rem' | '%'}`;

// Split on the first "-", capitalize what follows, and repeat.
export type CamelCase<S extends string> = S extends `${infer Head}-${infer Tail}`
  ? `${Head}${CamelCase<Capitalize<Tail>>}`
  : S;

// '/users/:id/posts/:postId' → 'id' | 'postId'
type ParamNames<P extends string> = P extends `${string}:${infer Param}/${infer Rest}`
  ? Param | ParamNames<`/${Rest}`>
  : P extends `${string}:${infer Param}`
    ? Param
    : never;

export type RouteParams<P extends string> = { [K in ParamNames<P>]: string };

export function buildPath<P extends string>(path: P, params: RouteParams<P>): string {
  // Inside the helper TypeScript can't tie `name` to P's params, so look it up as a plain record.
  const values: Record<string, string> = params;
  return path.replace(/:(\w+)/g, (_, name: string) => encodeURIComponent(values[name]));
}
