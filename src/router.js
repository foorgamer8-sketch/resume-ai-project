// ===== Simple Hash-based Router =====

const routes = {};
let currentPath = '';

export function registerRoute(path, handler) {
  routes[path] = handler;
}

export function navigate(path) {
  window.location.hash = path;
}

export function getCurrentPath() {
  return window.location.hash.slice(1) || '/';
}

export function initRouter() {
  const handleRoute = () => {
    const path = getCurrentPath();
    if (path === currentPath) return;
    currentPath = path;
    const handler = routes[path] || routes['/'];
    if (handler) handler();
  };

  window.addEventListener('hashchange', handleRoute);
  handleRoute();
}
