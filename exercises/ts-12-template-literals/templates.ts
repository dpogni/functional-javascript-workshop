// TODO: implement the template literal types and type buildPath (see README.md).

export type HandlerName<E extends string> = unknown;

export type CssLength = string;

export type CamelCase<S extends string> = unknown;

export type RouteParams<P extends string> = Record<string, string>;

export function buildPath(path: string, params: Record<string, string>): string {
  return path.replace(/:(\w+)/g, (_, name: string) => encodeURIComponent(params[name]));
}
