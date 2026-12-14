"use client";

import { Dispatch, SetStateAction, useEffect, useState } from "react";

export function useConsentDraft<T>(
  key: string,
  initialValue: T
): [T, Dispatch<SetStateAction<T>>] {
  const storageKey = `naijasleep-consent-draft:${key}`;
  const [value, setValue] = useState<T>(() => {
    if (typeof window === "undefined") return initialValue;

    try {
      const saved = window.sessionStorage.getItem(storageKey);
      return saved ? (JSON.parse(saved) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.sessionStorage.setItem(storageKey, JSON.stringify(value));
    } catch {
      // The form remains usable if browser storage is unavailable.
    }
  }, [storageKey, value]);

  return [value, setValue];
}
