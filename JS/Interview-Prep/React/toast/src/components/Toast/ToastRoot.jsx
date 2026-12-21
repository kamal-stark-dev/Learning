import { ToastProvider } from "./ToastProvider";
import ToastViewport from "./ToastViewport";

const ToastRoot = ({
  children,
  position = "top-right",
  maxToasts = 5,
  defaultDuration = 5000,
  newestOnTop = true,
  pauseOnHover = true,
  pauseOnFocus = true,
}) => {
  return (
    <ToastProvider maxToasts={maxToasts} defaultDuration={defaultDuration}>
      {children}

      <ToastViewport
        position={position}
        newestOnTop={newestOnTop}
        pauseOnHover={pauseOnHover}
        pauseOnFocus={pauseOnFocus}
      />
    </ToastProvider>
  );
};

export default ToastRoot;
