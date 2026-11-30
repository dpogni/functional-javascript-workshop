// TODO: define and export the Address and User types, then type these
// functions with them (see README.md).

let nextId = 1;

export function fullName(user) {
  return `${user.firstName} ${user.lastName}`;
}

export function displayCity(user) {
  return user.address?.city ?? 'Unknown';
}

export function withNickname(user, nickname) {
  return { ...user, nickname };
}

export function createUser(firstName, lastName) {
  return { id: nextId++, firstName, lastName, createdAt: new Date() };
}
