import { useToastState, useToastActions } from "./ToastProvider";
import ToastItem from "./ToastItem.jsx";

const ToastViewport = ({
  position,
  newestOnTop,
  pauseOnHover,
  pauseOnFocus,
}) => {
  const toasts = useToastState();

  const { pauseToast, resumeToast } = useToastActions();

  const displayedToasts = newestOnTop ? [...toasts].reverse() : toasts;

  return (
    <section
      className={`toast-viewport toast-${position}`}
      aria-label="Notifications"
      aria-relevant="additions removals"
    >
      {displayedToasts.map((toast) => (
        <ToastItem
          key={toast.id}
          toast={toast}
          pauseOnHover={pauseOnHover}
          pauseOnFocus={pauseOnFocus}
          onPause={(reason) => pauseToast(toast.id, reason)}
          onResume={(reason) => resumeToast(toast.id, reason)}
        />
      ))}
    </section>
  );
};

export default ToastViewport;
