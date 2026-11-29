import { useCallback, useState } from "react";

export function useModal<T = undefined>(initialOpen = false) {
  const [isOpen, setIsOpen] = useState(initialOpen);
  const [payload, setPayload] = useState<T | null>(null);

  const open = useCallback((nextPayload?: T) => {
    if (nextPayload !== undefined) {
      setPayload(nextPayload);
    }
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setPayload(null);
  }, []);

  return { isOpen, payload, open, close };
}