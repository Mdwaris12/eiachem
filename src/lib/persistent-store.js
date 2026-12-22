/**
 * A tiny store that keeps a value in localStorage and notifies React.
 * Designed for useSyncExternalStore, so the server render and hydration
 * always use the fallback and the saved value appears right after.
 * Changes made in another browser tab are picked up through the
 * "storage" event.
 */
export function createPersistentStore(storageKey, fallback, isValid = () => true) {
  let value = fallback;
  let isLoaded = false;
  const listeners = new Set();

  function load() {
    if (isLoaded) return value;
    isLoaded = true;

    try {
      const raw = window.localStorage.getItem(storageKey);
      const parsed = raw ? JSON.parse(raw) : fallback;
      value = isValid(parsed) ? parsed : fallback;
    } catch {
      value = fallback;
    }

    return value;
  }

  function emit() {
    listeners.forEach((listener) => listener());
  }

  function handleStorage(event) {
    if (event.key === storageKey) {
      isLoaded = false;
      emit();
    }
  }

  return {
    subscribe(listener) {
      listeners.add(listener);
      if (listeners.size === 1) window.addEventListener("storage", handleStorage);

      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) window.removeEventListener("storage", handleStorage);
      };
    },

    getSnapshot() {
      return load();
    },

    getServerSnapshot() {
      return fallback;
    },

    set(next) {
      value = typeof next === "function" ? next(load()) : next;
      isLoaded = true;

      try {
        window.localStorage.setItem(storageKey, JSON.stringify(value));
      } catch {
        // Storage can be full or blocked (private mode). Keep the value in memory.
      }

      emit();
    },
  };
}