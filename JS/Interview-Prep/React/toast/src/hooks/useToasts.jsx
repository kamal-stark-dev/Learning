import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

// Separate contexts
const ToastStateContext = createContext(null);
const ToastActionsContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  // Store active timers
  const timersRef = useRef(new Map());

  // Close a toast
  const handleClose = useCallback((id) => {
    const timer = timersRef.current.get(id);

    if (timer !== undefined) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }

    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  // Add a toast
  const handleAdd = useCallback(
    (message, type = "info", duration = 5000) => {
      const id = crypto.randomUUID();

      setToasts((prev) => [...prev, { id, message, type }]);

      const timer = setTimeout(() => {
        handleClose(id);
      }, duration);

      timersRef.current.set(id, timer);

      return id;
    },
    [handleClose],
  );

  // Clear all pending timeouts on unmount
  useEffect(() => {
    timersRef.current.forEach((timer) => {
      clearTimeout(timer);
    });

    timersRef.current.clear();
  }, []);

  // Memoize actions context
  const actionsValue = useMemo(
    () => ({ handleAdd, handleClose }),
    [handleAdd, handleClose],
  );

  return (
    <ToastActionsContext.Provider value={actionsValue}>
      <ToastStateContext.Provider value={toasts}>
        {children}
      </ToastStateContext.Provider>
    </ToastActionsContext.Provider>
  );
};

// Hook for toast state
export const useToastState = () => {
  const context = useContext(ToastStateContext);

  if (context === null) {
    throw new Error("useToastState must be within a ToastProvider");
  }

  return context;
};

// Hook for toast actions
export const useToastActions = () => {
  const context = useContext(ToastActionsContext);

  if (context === null) {
    throw new Error("useToastActions must be within a ToastProvider");
  }

  return context;
};

// Convenience hook for accessing everything
export const useToasts = () => {
  const toasts = useToastState();
  const actions = useToastActions();

  return { toasts, ...actions };
};
