export type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };

// never on the "other side" makes each helper fit any Result.
export function ok<T>(value: T): Result<T, never> {
  return { ok: true, value };
}

export function err<E>(error: E): Result<never, E> {
  return { ok: false, error };
}

export type Todo = { id: number; title: string; completed: boolean };

export function isTodo(value: unknown): value is Todo {
  if (typeof value !== 'object' || value === null) return false;
  return (
    'id' in value &&
    typeof value.id === 'number' &&
    'title' in value &&
    typeof value.title === 'string' &&
    'completed' in value &&
    typeof value.completed === 'boolean'
  );
}

export function arrayOf<T>(guard: (value: unknown) => value is T) {
  return (value: unknown): value is T[] => Array.isArray(value) && value.every(guard);
}

export async function fetchJson<T>(
  url: string,
  validate: (data: unknown) => data is T,
  fetcher: typeof fetch = fetch
): Promise<Result<T>> {
  let response: Response;
  try {
    response = await fetcher(url);
  } catch {
    return err('Network error');
  }
  if (!response.ok) return err(`HTTP ${response.status}`);

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    return err('Invalid JSON');
  }
  return validate(data) ? ok(data) : err('Unexpected response shape');
}
