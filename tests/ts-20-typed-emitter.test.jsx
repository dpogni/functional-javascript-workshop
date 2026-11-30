import { createEmitter } from '@ex/ts-20-typed-emitter/emitter.ts';
import { typeChecker } from './ts.js';

const { fileCompiles, compiles, code, rawCode } = typeChecker('ts-20-typed-emitter', 'emitter.ts');

describe('20 · Capstone: a typed event emitter', () => {
  test('your file compiles under strict mode', () => fileCompiles());
  const events = `type AppEvents = { login: { userId: string }; logout: void; cartChanged: { count: number } };`;

  test('handlers receive the right payload type', () =>
    compiles(`
      import { createEmitter } from './emitter';
      ${events}
      const bus = createEmitter<AppEvents>();
      bus.on('login', (p) => { type _1 = Expect<Equal<typeof p, { userId: string }>>; });
      bus.once('cartChanged', (p) => { type _2 = Expect<Equal<typeof p, { count: number }>>; });
      const off = bus.on('logout', () => {});
      type _3 = Expect<Equal<typeof off, () => void>>;
      // @ts-expect-error unknown event
      bus.on('logon', () => {});
    `)
  );

  test('emit requires the right payload, and none for void events', () =>
    compiles(`
      import { createEmitter } from './emitter';
      ${events}
      const bus = createEmitter<AppEvents>();
      bus.emit('login', { userId: '1' });
      bus.emit('logout');
      // @ts-expect-error payload required
      bus.emit('login');
      // @ts-expect-error wrong payload
      bus.emit('cartChanged', { count: '3' });
      // @ts-expect-error logout takes no payload
      bus.emit('logout', { userId: '1' });
      // @ts-expect-error unknown event
      bus.emit('logon', { userId: '1' });
    `)
  );

  test('Emitter<Events> is exported and listenerCount takes event names', () =>
    compiles(`
      import { createEmitter, type Emitter } from './emitter';
      ${events}
      const bus: Emitter<AppEvents> = createEmitter<AppEvents>();
      const n: number = bus.listenerCount('login');
      // @ts-expect-error unknown event
      bus.listenerCount('nope');
    `)
  );

  test('no any', async () => {
    expect(await code()).not.toMatch(/\bany\b/);
  });

  test('on / emit / unsubscribe', () => {
    const bus = createEmitter();
    const calls = [];
    const off = bus.on('login', (p) => calls.push(['a', p.userId]));
    bus.on('login', (p) => calls.push(['b', p.userId]));
    expect(bus.listenerCount('login')).toBe(2);
    bus.emit('login', { userId: '1' });
    off();
    bus.emit('login', { userId: '2' });
    expect(calls).toEqual([['a', '1'], ['b', '1'], ['b', '2']]);
    expect(bus.listenerCount('login')).toBe(1);
    expect(bus.listenerCount('logout')).toBe(0);
  });

  test('once runs a single time, and unsubscribing during emit is safe', () => {
    const bus = createEmitter();
    const calls = [];
    bus.once('logout', () => calls.push('once'));
    bus.on('logout', () => calls.push('always'));
    bus.emit('logout');
    bus.emit('logout');
    expect(calls).toEqual(['once', 'always', 'always']);
    const cancel = bus.once('logout', () => calls.push('never'));
    cancel();
    bus.emit('logout');
    expect(calls).toEqual(['once', 'always', 'always', 'always']);
  });
});
