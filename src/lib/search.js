// Open the global search palette from anywhere without statically importing it
export const openSearch = (query = '') =>
  window.dispatchEvent(new CustomEvent('search:open', { detail: query }));
