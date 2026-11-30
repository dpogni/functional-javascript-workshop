// TODO: type this module and make fetchJson return a Result (see README.md).

export type Result = any;

export type Todo = { id: number; title: string; completed: boolean };

export function ok(value: any) {
  return { ok: true, value };
}

export function err(error: any) {
  return { ok: false, error };
}

export function isTodo(value: any) {
  return typeof value.id === 'number';
}

export function arrayOf(guard: (value: any) => boolean) {
  return (value: any) => value.every(guard);
}

export async function fetchJson(url: string, validate: (data: any) => boolean, fetcher = fetch): Promise<any> {
  const response = await fetcher(url);
  return response.json();
}
