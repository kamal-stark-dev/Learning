import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

// Separate state and action contexts
const ToastStateContext = createContext(undefined);
const ToastActionsContext = createContext(undefined);

export const ToastProvider = ({
  children,
  maxToasts = 5,
  defaultDuration = 5000,
}) => {
  const [toasts, setToasts] = useState([]);

  const toastsRef = useRef([]);
  const timersRef = useRef(new Map());
  const pauseReasonsRef = useRef(new Map());

  const parsedLimit = Number(maxToasts);

  const maxLimit = Number.isFinite(parsedLimit)
    ? Math.max(1, Math.floor(parsedLimit))
    : 5;

  // Synchronize state and ref
  const commitToasts = useCallback((nextToasts) => {
    toastsRef.current = nextToasts;
    setToasts(nextToasts);
  }, []);

  // Dismiss a single toast
  const dismissToast = useCallback(
    (id) => {
      const timer = timersRef.current.get(id);

      if (timer && timer.timeoutId !== null) {
        clearTimeout(timer.timeoutId);
      }

      timersRef.current.delete(id);
      pauseReasonsRef.current.delete(id);

      commitToasts(toastsRef.current.filter((toast) => toast.id !== id));
    },
    [commitToasts],
  );

  // Dismiss all notifications
  const dismissAll = useCallback(() => {
    timersRef.current.forEach((timer) => {
      if (timer.timeoutId !== null) {
        clearTimeout(timer.timeoutId);
      }
    });

    timersRef.current.clear();
    pauseReasonsRef.current.clear();

    commitToasts([]);
  }, [commitToasts]);

  // Add a notification
  const addToast = useCallback(
    (message, options = {}) => {
      const { type = "info", title, duration } = options;

      const id = crypto.randomUUID();

      const requestedDuration =
        duration === undefined ? defaultDuration : duration;

      const safeDuration =
        requestedDuration === null
          ? 0
          : Math.max(0, Number(requestedDuration) || 0);

      const toast = {
        id,
        message,
        title,
        type: ["success", "error", "warning", "info"].includes(type)
          ? type
          : "info",
        duration: safeDuration,
        isPaused: false,
      };

      const currentToasts = toastsRef.current;

      const overflow = Math.max(0, currentToasts.length + 1 - maxLimit);

      const evictedToasts = currentToasts.slice(0, overflow);

      // Clean up evicted notifications
      evictedToasts.forEach((oldToast) => {
        const timer = timersRef.current.get(oldToast.id);

        if (timer && timer.timeoutId !== null) {
          clearTimeout(timer.timeoutId);
        }

        timersRef.current.delete(oldToast.id);
        pauseReasonsRef.current.delete(oldToast.id);
      });

      commitToasts([...currentToasts.slice(overflow), toast]);

      // Persistent notifications have no timer
      if (safeDuration > 0) {
        const timer = {
          timeoutId: null,
          remaining: safeDuration,
          startedAt: Date.now(),
        };

        timer.timeoutId = setTimeout(() => {
          dismissToast(id);
        }, safeDuration);

        timersRef.current.set(id, timer);
      }

      return id;
    },
    [defaultDuration, maxLimit, commitToasts, dismissToast],
  );

  // Pause notification
  const pauseToast = useCallback(
    (id, reason = "manual") => {
      const timer = timersRef.current.get(id);

      if (!timer) return;

      let reasons = pauseReasonsRef.current.get(id);

      if (!reasons) {
        reasons = new Set();
        pauseReasonsRef.current.set(id, reasons);
      }

      if (reasons.has(reason)) return;

      reasons.add(reason);

      // Already paused for another reason
      if (reasons.size > 1) return;

      if (timer.timeoutId !== null) {
        clearTimeout(timer.timeoutId);
        timer.timeoutId = null;

        timer.remaining = Math.max(
          0,
          timer.remaining - (Date.now() - timer.startedAt),
        );
      }

      commitToasts(
        toastsRef.current.map((toast) =>
          toast.id === id ? { ...toast, isPaused: true } : toast,
        ),
      );
    },
    [commitToasts],
  );

  // Resume notification
  const resumeToast = useCallback(
    (id, reason = "manual") => {
      const timer = timersRef.current.get(id);

      if (!timer) return;

      const reasons = pauseReasonsRef.current.get(id);

      if (reasons) {
        reasons.delete(reason);

        if (reasons.size > 0) return;

        pauseReasonsRef.current.delete(id);
      }

      if (timer.timeoutId !== null) return;

      if (timer.remaining <= 0) {
        dismissToast(id);
        return;
      }

      timer.startedAt = Date.now();

      timer.timeoutId = setTimeout(() => {
        dismissToast(id);
      }, timer.remaining);

      commitToasts(
        toastsRef.current.map((toast) =>
          toast.id === id ? { ...toast, isPaused: false } : toast,
        ),
      );
    },
    [commitToasts, dismissToast],
  );

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      timersRef.current.forEach((timer) => {
        if (timer.timeoutId !== null) {
          clearTimeout(timer.timeoutId);
        }
      });

      timersRef.current.clear();
      pauseReasonsRef.current.clear();
    };
  }, []);

  // Stable action context
  const actionsValue = useMemo(
    () => ({
      addToast,
      dismissToast,
      dismissAll,
      pauseToast,
      resumeToast,
    }),
    [addToast, dismissToast, dismissAll, pauseToast, resumeToast],
  );

  return (
    <ToastActionsContext.Provider value={actionsValue}>
      <ToastStateContext.Provider value={toasts}>
        {children}
      </ToastStateContext.Provider>
    </ToastActionsContext.Provider>
  );
};

// Access notification state
export const useToastState = () => {
  const context = useContext(ToastStateContext);

  if (context === undefined) {
    throw new Error("useToastState must be used within ToastProvider");
  }

  return context;
};

// Access notification actions
export const useToastActions = () => {
  const context = useContext(ToastActionsContext);

  if (context === undefined) {
    throw new Error("useToastActions must be used within ToastProvider");
  }

  return context;
};

// Convenience hook
export const useToasts = () => {
  const toasts = useToastState();
  const actions = useToastActions();

  return { toasts, ...actions };
};
