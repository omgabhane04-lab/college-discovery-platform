"use client";

import { useState, useCallback, useEffect } from "react";

const MAX = 3;
const KEY = "ciq_compare";

function readIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function useCompare() {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    setIds(readIds());
  }, []);

  const save = (next: string[]) => {
    setIds(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };

  const toggle = useCallback(
    (id: string) => {
      const current = readIds();
      if (current.includes(id)) {
        save(current.filter((x) => x !== id));
      } else if (current.length < MAX) {
        save([...current, id]);
      }
    },
    []
  );

  const remove = useCallback((id: string) => {
    save(readIds().filter((x) => x !== id));
  }, []);

  const clear = useCallback(() => save([]), []);

  const isIn = useCallback((id: string) => ids.includes(id), [ids]);

  return {
    compareIds: ids,
    toggle,
    remove,
    clear,
    isIn,
    canAdd: ids.length < MAX,
    count: ids.length,
  };
}
