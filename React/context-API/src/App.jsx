import Counter from "./components/Counter";
import { useCounter } from "./context/CounterContext";
import "./App.css";

const App = () => {
  const counter = useCounter();

  return (
    <>
      <h1>Count is {counter.count}</h1>
      <Counter />
      <Counter />
      <Counter />
      <Counter />
    </>
  );
};

export default App;
