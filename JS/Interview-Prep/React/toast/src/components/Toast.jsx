import { useToasts } from "../hooks/useToasts";
import "./Toast.css";

const Toast = () => {
  const { toasts, handleClose } = useToasts();

  return (
    <div className="toast-container">
      {toasts.map(({ id, message, type }) => {
        return (
          <div key={id} className={`toast ${type}`}>
            {message}
            <button
              className="toast-close"
              aria-label="Close notification"
              onClick={() => handleClose(id)}
            >
              <i className="ri-close-line"></i>
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default Toast;
