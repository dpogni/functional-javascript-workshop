export type User = { id: number; name: string; email?: string };

// A type guard: when it returns true, TypeScript treats `value` as a User.
export function isUser(value: unknown): value is User {
  if (typeof value !== 'object' || value === null) return false;
  if (!('id' in value) || typeof value.id !== 'number') return false;
  if (!('name' in value) || typeof value.name !== 'string') return false;
  if ('email' in value && typeof value.email !== 'string') return false;
  return true;
}

export function parseUsers(json: string): User[] {
  const data: unknown = JSON.parse(json);
  // every(isUser) narrows unknown[] to User[] when it returns true.
  if (!Array.isArray(data) || !data.every(isUser)) {
    throw new Error('Invalid user data');
  }
  return data;
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === 'string') return error;
  return 'Unknown error';
}
