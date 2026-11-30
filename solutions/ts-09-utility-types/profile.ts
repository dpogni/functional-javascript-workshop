export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'member' | 'guest';
  createdAt: Date;
}

export type PublicUser = Omit<User, 'password'>;
export type NewUser = Omit<User, 'id' | 'createdAt'>;
export type UserPatch = Partial<NewUser>;
export type RoleLabels = Record<User['role'], string>;
export type FrozenUser = Readonly<User>;
export type Session = ReturnType<typeof createSession>;

export function createSession(user: User) {
  return { userId: user.id, role: user.role, expiresAt: Date.now() + 3_600_000 };
}

export const ROLE_LABELS: RoleLabels = { admin: 'Administrator', member: 'Member', guest: 'Guest' };

export function toPublic(user: User): PublicUser {
  // The type alone wouldn't remove it: the runtime value must not include it.
  const { password: _password, ...rest } = user;
  return rest;
}

export function applyPatch(user: User, patch: UserPatch): User {
  return { ...user, ...patch };
}
