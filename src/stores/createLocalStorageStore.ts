interface LocalStorageProps<T> {
  key: string;
  initialValue: T;
  isValid: (value: unknown) => value is T;
}
export function createLocalStorageStore<T>({
  key,
  initialValue,
  isValid,
}: LocalStorageProps<T>) {
  
  const listeners = new Set<()=> void>();

 const getSnapshot = (): T => {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return initialValue;

    const value: unknown = JSON.parse(raw);
    return isValid(value) ? value : initialValue;
  } catch {
    return initialValue;
  }
};

  const setValue = (value :T) => {
    localStorage.setItem(key, JSON.stringify(value));
    listeners.forEach((l) => l());
  };

  const subscribe = (listener:() => void) => {
    listeners.add(listener);

    const onStorage = (e:StorageEvent) => {
      if (e.key === key) listener();
    };

    window.addEventListener("storage", onStorage);

    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  };

  

  return { getSnapshot , subscribe , setValue };
}

