export type IsString<T> = T extends string ? true : false;

// "If T is an array of something, call that something U."
export type ElementType<T> = T extends readonly (infer U)[] ? U : never;

// Keep unwrapping until it isn't a Promise.
export type MyAwaited<T> = T extends Promise<infer U> ? MyAwaited<U> : T;

export type MyReturnType<F> = F extends (...args: any[]) => infer R ? R : never;

// Match the parameter tuple: a zero-argument function would also match
// `(first: infer A) => …` (fewer parameters are assignable), inferring unknown.
export type FirstArg<F> = F extends (...args: infer P) => any ? (P extends [infer A, ...unknown[]] ? A : never) : never;

// A naked T distributes over unions...
export type ToArray<T> = T extends unknown ? T[] : never;

// ...wrapping it in a tuple stops that.
export type ToArrayTogether<T> = [T] extends [unknown] ? T[] : never;
