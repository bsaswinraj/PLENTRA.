
"use client";

import { useEffect, useState } from "react";
import type { Dispatch, SetStateAction } from "react";

export function usePersistentState<T>(
  storageKey: string,
  initialValue: T
): [T, Dispatch<SetStateAction<T>>, boolean] {
  const [value, setValue] = useState<T>(initialValue);
  const [hydrated, setHydrated] = useState(false);

  // Load saved data once the component mounts in the browser.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);

      if (saved !== null) {
        setValue(JSON.parse(saved) as T);
      }
    } catch (error) {
      console.error("PLENTRA: Could not load saved data.", error);
    }

    setHydrated(true);
  }, [storageKey]);

  // Save only after the initial browser data has been loaded.
  useEffect(() => {
    if (!hydrated) return;

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(value));
    } catch (error) {
      console.error("PLENTRA: Could not save data.", error);
    }
  }, [storageKey, value, hydrated]);

  return [value, setValue, hydrated];
}
