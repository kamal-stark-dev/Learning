import { createContext, useContext, useState } from "react";

export const CounterContext = createContext(null);

export const useCounter = () => {
  return useContext(CounterContext);
};

export const CounterProvider = (props) => {
  const [count, setCount] = useState(0);

  return (
    <CounterContext.Provider value={{ count, setCount }}>
      {props.children}
    </CounterContext.Provider>
  );
};
