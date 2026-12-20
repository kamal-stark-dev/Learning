import "./App.css";
import Toast from "./components/Toast";
import { useToasts } from "./hooks/useToasts";

function App() {
  const { handleAdd } = useToasts();

  return (
    <div className="App">
      <div className="container">
        <Toast />

        <div className="btn-container">
          <button onClick={() => handleAdd("Success!!", "success")}>
            Success Toast
          </button>
          <button onClick={() => handleAdd("Info!!", "info")}>
            Info Toast
          </button>
          <button onClick={() => handleAdd("Warning!!", "warning")}>
            Warning Toast
          </button>
          <button onClick={() => handleAdd("Error!!", "error")}>
            Error Toast
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
