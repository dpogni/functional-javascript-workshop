export interface Address {
  street: string;
  city: string;
  postcode: string;
}

export type User = {
  readonly id: number;
  firstName: string;
  lastName: string;
  nickname?: string;
  address?: Address;
  createdAt: Date;
};

let nextId = 1;

export function fullName(user: User): string {
  return `${user.firstName} ${user.lastName}`;
}

export function displayCity(user: User): string {
  return user.address?.city ?? 'Unknown';
}

export function withNickname(user: User, nickname: string): User {
  return { ...user, nickname };
}

export function createUser(firstName: string, lastName: string): User {
  return { id: nextId++, firstName, lastName, createdAt: new Date() };
}
