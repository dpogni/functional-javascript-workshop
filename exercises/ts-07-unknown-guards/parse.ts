// TODO: stop trusting the input: no `any`, no `as` (see README.md).

export type User = { id: number; name: string; email?: string };

export function isUser(value: any): boolean {
  return value && value.id !== undefined && value.name !== undefined;
}

export function parseUsers(json: string): User[] {
  return JSON.parse(json) as User[];
}

export function getErrorMessage(error: any): string {
  return error.message;
}
