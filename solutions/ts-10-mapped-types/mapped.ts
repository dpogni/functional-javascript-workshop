// Each one loops over the keys of T and builds a new object type.

export type MyPartial<T> = { [K in keyof T]?: T[K] };

export type MyReadonly<T> = { readonly [K in keyof T]: T[K] };

export type Mutable<T> = { -readonly [K in keyof T]: T[K] };

export type Nullable<T> = { [K in keyof T]: T[K] | null };

// `as` renames each key; string & K keeps only string keys for Capitalize.
export type Getters<T> = { [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K] };

// Mapping a key to never removes it.
export type PickByValue<T, V> = { [K in keyof T as T[K] extends V ? K : never]: T[K] };
