import "./App.css";
import Toast from "./components/Toast";
import { useToastActions } from "./hooks/useToasts";

function App() {
  const { handleAdd } = useToastActions();

  return (
    <div className="App">
      <div className="container">
        <Toast />

        <div className="btn-container">
          <button onClick={() => handleAdd("Success!!", "success", 3000)}>
            Success Toast
          </button>
          <button onClick={() => handleAdd("Info!!", "info")}>
            Info Toast
          </button>
          <button onClick={() => handleAdd("Warning!!", "warning")}>
            Warning Toast
          </button>
          <button onClick={() => handleAdd("Error!!", "error", 7000)}>
            Error Toast
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
