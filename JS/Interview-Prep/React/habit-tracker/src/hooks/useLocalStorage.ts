import { parseISO } from "date-fns";
import { useEffect, useState } from "react";

export default function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = localStorage.getItem(key);
      if (item === null) return initialValue;

      return JSON.parse(item, dateReviver);
    } catch {
      return initialValue;
    }
  });

  // Note that the function passed in useState is only called once in initialization and never afterwards (use this for better performance)

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(storedValue));
  }, [storedValue, key]);

  return [storedValue, setStoredValue] as const;
}

function dateReviver(_key: string, value: unknown) {
  // checking for ISO formatted date
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}T/.test(value)) {
    return parseISO(value);
  }

  return value;
}
