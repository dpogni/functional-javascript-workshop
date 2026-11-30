// Entry point for scripts/browser-check.js: lets the terminal CLI run an
// exercise's tests through the same sandbox the browser workshop uses.
import { runTests } from './sandbox.js';

window.runExercise = (job) => runTests(job);
window.headlessReady = true;
