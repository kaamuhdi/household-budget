// HomeLedger entry point: one shared state, one router. The sample month is
// loaded fresh on every page load; edits live only in this tab.

import { createState } from './data.js';
import { render } from './views.js';

const state = createState();

window.addEventListener('hashchange', () => render(state));
render(state);
