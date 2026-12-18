import "./App.css";
import ContextExample from "./hooks/use-context";
import { CustomContextProvider } from "./hooks/use-context/context/CustomContext";

function App() {
  return (
    <>
      <CustomContextProvider>
        <ContextExample />
      </CustomContextProvider>
    </>
  );
}

export default App;
