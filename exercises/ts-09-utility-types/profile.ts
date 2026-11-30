// TODO: derive the types below from User with utility types (see README.md).

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'member' | 'guest';
  createdAt: Date;
}

export type PublicUser = unknown;
export type NewUser = unknown;
export type UserPatch = unknown;
export type RoleLabels = unknown;
export type FrozenUser = unknown;
export type Session = unknown;

export function createSession(user: User) {
  return { userId: user.id, role: user.role, expiresAt: Date.now() + 3_600_000 };
}

export const ROLE_LABELS = { admin: 'Administrator', member: 'Member', guest: 'Guest' };

export function toPublic(user: User) {
  return user;
}

export function applyPatch(user: User, patch: object): User {
  return { ...user, ...patch };
}
