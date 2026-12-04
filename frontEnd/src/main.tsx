import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import { App } from "./App";
import { ErrorBoundary } from "./components/ErrorBoundary";
import "./index.css";

// Best-effort cleanup helper: browser storage/SW restrictions (e.g. private browsing) must not block app boot.
const ignoreLegacyCleanupError =
  (scope: string) =>
  (error: unknown): void => {
    if (import.meta.env.DEV) {
      console.warn(`[raildesk] ${scope} cleanup skipped`, error);
    }
  };

// Purge legacy cache-first service worker ('newrl-cache-v1') that served stale index.html
if (typeof window !== "undefined") {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .getRegistrations()
      .then((registrations) => {
        for (const registration of registrations) {
          registration.unregister().catch(ignoreLegacyCleanupError("service-worker unregister"));
        }
      })
      .catch(ignoreLegacyCleanupError("service-worker registrations lookup"));
  }

  if ("caches" in window) {
    caches
      .keys()
      .then((keys) => {
        for (const key of keys) {
          if (key.startsWith("newrl-")) {
            caches.delete(key).catch(ignoreLegacyCleanupError(`cache delete (${key})`));
          }
        }
      })
      .catch(ignoreLegacyCleanupError("cache keys lookup"));
  }

  // Auto-recover if a newly deployed hashed Vite chunk fails to preload
  window.addEventListener("vite:preloadError", () => {
    const reloadKey = "raildesk-preload-reloaded";
    try {
      if (!sessionStorage.getItem(reloadKey)) {
        sessionStorage.setItem(reloadKey, "1");
        window.location.reload();
      }
    } catch (error) {
      // sessionStorage unavailable (e.g. private browsing / blocked storage): skip auto-reload to avoid a reload loop
      if (import.meta.env.DEV) {
        console.warn("[raildesk] preloadError auto-reload skipped (sessionStorage unavailable)", error);
      }
    }
  });
}

const rootElement = document.getElementById("root");
if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <ErrorBoundary>
        <MotionConfig reducedMotion="user">
          <App />
        </MotionConfig>
      </ErrorBoundary>
    </StrictMode>
  );
}
