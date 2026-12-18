import { useCounter } from "../context/CounterContext";

const Counter = () => {
  const counter = useCounter();

  return (
    <div>
      <button onClick={() => counter.setCount((prev) => prev + 1)}>
        Increment
      </button>
      <button onClick={() => counter.setCount((prev) => prev - 1)}>
        Decrement
      </button>
    </div>
  );
};

export default Counter;
