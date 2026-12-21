import { useToastActions } from "./components/Toast";
import "./App.css";

const App = () => {
  const { addToast, dismissAll } = useToastActions();

  return (
    <main className="app">
      <h1>Toast Notification System</h1>

      <p>Test different notification types.</p>

      <div className="demo-buttons">
        <button
          onClick={() =>
            addToast("Your changes have been saved.", {
              type: "success",
              title: "Success",
            })
          }
        >
          Success Toast
        </button>

        <button
          onClick={() =>
            addToast("Something went wrong.", {
              type: "error",
              title: "Error",
            })
          }
        >
          Error Toast
        </button>

        <button
          onClick={() =>
            addToast("Your storage is almost full.", {
              type: "warning",
              title: "Warning",
            })
          }
        >
          Warning Toast
        </button>

        <button
          onClick={() =>
            addToast("A new update is available.", {
              type: "info",
              title: "Information",
            })
          }
        >
          Info Toast
        </button>

        <button
          onClick={() =>
            addToast("This toast stays until dismissed.", {
              type: "info",
              title: "Persistent notification",
              duration: 0,
            })
          }
        >
          Persistent Toast
        </button>

        <button
          onClick={() =>
            addToast("This notification disappears quickly.", {
              type: "success",
              duration: 2000,
            })
          }
        >
          Short Duration
        </button>

        <button onClick={dismissAll}>Dismiss All</button>
      </div>
    </main>
  );
};

export default App;
