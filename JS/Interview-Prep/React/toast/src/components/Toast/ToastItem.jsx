import { useToastActions } from "./ToastProvider";
import "./Toast.css";

const icons = {
  success: <i class="ri-check-line"></i>,
  error: <i class="ri-close-line"></i>,
  warning: <i class="ri-alarm-warning-line"></i>,
  info: <i class="ri-info-i"></i>,
};

const ToastItem = ({
  toast,
  pauseOnHover,
  pauseOnFocus,
  onPause,
  onResume,
}) => {
  const { dismissToast } = useToastActions();

  const { id, type, title, message, duration, isPaused } = toast;

  const isPersistent = duration === 0;

  const handleMouseEnter = () => {
    if (pauseOnHover) {
      onPause("hover");
    }
  };

  const handleMouseLeave = () => {
    if (pauseOnHover) {
      onResume("hover");
    }
  };

  const handleFocus = () => {
    if (pauseOnFocus) {
      onPause("focus");
    }
  };

  const handleBlur = (event) => {
    if (!pauseOnFocus) return;

    // Only resume when focus leaves the entire toast
    if (!event.currentTarget.contains(event.relatedTarget)) {
      onResume("focus");
    }
  };

  return (
    <article
      className={`toast toast-${type}`}
      role={type === "error" ? "alert" : "status"}
      aria-live={type === "error" ? "assertive" : "polite"}
      aria-atomic="true"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocusCapture={handleFocus}
      onBlurCapture={handleBlur}
    >
      <div className="toast-icon" aria-hidden="true">
        {icons[type]}
      </div>

      <div className="toast-content">
        {title && <strong className="toast-title">{title}</strong>}
      </div>

      <div className="toast-message">{message}</div>

      <button
        type="button"
        className="toast-close"
        aria-label={`Dismiss notification${title ? `: ${title}` : ""}`}
        onClick={() => dismissToast(id)}
      >
        <span aria-hidden="true">
          <i class="ri-close-line"></i>
        </span>
      </button>

      {!isPersistent && (
        <div className="toast-progress-track" aria-hidden="true">
          <div
            className="toast-progress"
            style={{
              animationDuration: `${duration}ms`,
              animationPlayState: isPaused ? "paused" : "running",
            }}
          ></div>
        </div>
      )}
    </article>
  );
};

export default ToastItem;
