"use client";

const SAVE_KEY = "spellbook-saved-learning-paths";
export const EMPTY_SAVED: readonly string[] = Object.freeze([]);
let savedRaw: string | null = null;
let savedSnapshot: readonly string[] = EMPTY_SAVED;
const savedListeners = new Set<() => void>();

export function getSavedSnapshot(): readonly string[] {
  if (typeof window === "undefined") return EMPTY_SAVED;

  try {
    const raw = window.localStorage.getItem(SAVE_KEY) ?? "[]";
    if (raw !== savedRaw) {
      savedRaw = raw;
      const parsed: unknown = JSON.parse(raw);
      savedSnapshot = Array.isArray(parsed)
        ? parsed.filter((item): item is string => typeof item === "string")
        : EMPTY_SAVED;
    }
  } catch {
    savedSnapshot = EMPTY_SAVED;
  }

  return savedSnapshot;
}

export function subscribeToSaved(listener: () => void) {
  savedListeners.add(listener);
  const handleStorage = () => listener();
  window.addEventListener("storage", handleStorage);

  return () => {
    savedListeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

export function toggleSavedPath(pathId: string): boolean {
  const current = [...getSavedSnapshot()];
  const wasSaved = current.includes(pathId);
  const next = wasSaved
    ? current.filter((id) => id !== pathId)
    : [...current, pathId];
  const raw = JSON.stringify(next);

  try {
    window.localStorage.setItem(SAVE_KEY, raw);
  } catch {
    // Keep the save action usable for the current session if storage is blocked.
  }

  savedRaw = raw;
  savedSnapshot = next;
  savedListeners.forEach((listener) => listener());
  return !wasSaved;
}
