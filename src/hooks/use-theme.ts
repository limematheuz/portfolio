import { useCallback, useEffect, useState } from "react";

type ResolvedScheme = "light" | "dark";
type StoredScheme = "light" | "dark" | null;

const STORAGE_KEY = "color-scheme";

function getSystemScheme(): ResolvedScheme {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getStoredScheme(): StoredScheme {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === "light" || val === "dark" ? val : null;
  } catch {
    return null;
  }
}

function syncMetaScheme(stored: StoredScheme) {
  if (typeof document === "undefined") return;
  let meta = document.querySelector<HTMLMetaElement>(
    'meta[name="color-scheme"]'
  );
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "color-scheme";
    document.head.appendChild(meta);
  }
  meta.content = stored ?? "light dark";
  if (stored) {
    document.documentElement.dataset.theme = stored;
  } else {
    delete document.documentElement.dataset.theme;
  }
}

export function useTheme() {
  const [stored, setStored] = useState<StoredScheme>(() => getStoredScheme());
  const [system, setSystem] = useState<ResolvedScheme>(() => getSystemScheme());

  useEffect(() => {
    syncMetaScheme(stored);
  }, [stored]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onMediaChange = (e: MediaQueryListEvent) => {
      setSystem(e.matches ? "dark" : "light");
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        const next =
          e.newValue === "light" || e.newValue === "dark" ? e.newValue : null;
        setStored(next);
      }
    };

    media.addEventListener("change", onMediaChange);
    window.addEventListener("storage", onStorage);
    return () => {
      media.removeEventListener("change", onMediaChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const resolvedTheme: ResolvedScheme = stored ?? system;

  const toggleTheme = useCallback(() => {
    const currentSystem = getSystemScheme();
    const currentRendered = getStoredScheme() ?? currentSystem;
    const target: ResolvedScheme = currentRendered === "dark" ? "light" : "dark";

    if (target === currentSystem) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors in restricted browsing modes
      }
      syncMetaScheme(null);
      setStored(null);
    } else {
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // Still apply visually even if storage is blocked
      }
      syncMetaScheme(target);
      setStored(target);
    }
  }, []);

  return {
    theme: resolvedTheme,
    isSystemDefault: stored === null,
    toggleTheme,
  };
}
