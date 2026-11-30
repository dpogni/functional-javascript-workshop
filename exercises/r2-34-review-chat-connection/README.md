# 34 · Code review: chat room connection

**Stage:** 9 · Code review · **Level:** Intermediate · **Topic:** Object dependencies, missing cleanup · **File:** `ChatRoom.jsx` · ★ Interview problem

**Builds on:** effects and cleanup (11), dependencies (Set A 34). **Set A twin:** #34 Code review: search results.  
**New here:** the same object-dependency trap with a **connection** instead of a fetch, where the missing cleanup leaks open sockets.

## The pull request

> **PR #879 · Chat room**
>
> Connects to the chat server for the current `roomId`, and lets the user
> draft a message. `createConnection({ serverUrl, roomId })` returns an object
> with `connect()` and `disconnect()`.

## Your task

`ChatRoom.jsx` has **2 problems**, and both leak connections.

1. **Review first.** Read the code without running it. Above each problem,
   add `// REVIEW: <what's wrong>. <Why it matters>. <What to do instead>.`
2. **Then fix it.** The grader checks the PR's promises; compare your comments
   with the model review in the Full explainer.

## What the PR promises (checked by the grader)

- Exactly **one** open connection while mounted, to the current room.
- Typing in the message box doesn't reconnect.
- A new `roomId` disconnects from the old room and connects to the new one,
  once.
- Unmounting disconnects.

## Check it

Press **▶ Run tests**, or `npm run check r2-34`.

<details><summary>Hint</summary>

Is `options` the same object on every render? And what does the effect
return?
</details>

<details><summary>Topics to read (official React docs)</summary>

- [Lifecycle of reactive effects](https://react.dev/learn/lifecycle-of-reactive-effects)
- [Removing effect dependencies (object dependencies)](https://react.dev/learn/removing-effect-dependencies#does-some-reactive-value-change-unintentionally)
- [Synchronizing with effects (cleanup)](https://react.dev/learn/synchronizing-with-effects#step-3-add-cleanup-if-needed)
</details>

<details><summary>Full explainer (spoilers)</summary>

**Model review**

**1. `options` is a new object every render.** *Bug.*

> `// REVIEW: The effect depends on an object created during render, so it
> re-runs on every render: each keystroke in the message box reconnects.
> Create options inside the effect and depend on [serverUrl, roomId].`

**2. No cleanup.** *Bug (leak).*

> `// REVIEW: Connections are never closed. Every re-run and the unmount
> leave a socket open. Return () => connection.disconnect().`

Together they're worse than either: every keystroke opens a *new* connection
and closes none. This exact example is the centrepiece of React's own docs
on effects, and a very common interview question.

**Strict Mode shows it immediately**

In development, React mounts components twice. With a missing cleanup you'd
see two connections in the server logs on first load, which is the hint
Strict Mode is designed to give.
</details>
