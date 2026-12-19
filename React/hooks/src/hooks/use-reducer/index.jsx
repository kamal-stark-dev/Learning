// useReducer
// used to manage complex state logic in functional components, it works
// as an alternative to 'useState', organizing state updates into a single,
// predictable function - similar to Redux.

import { useReducer, useState } from "react";

const reducer = (state, action) => {
  switch (action.type) {
    case "increase":
      return { count: state.count + 1 };
    case "decrease":
      return { count: state.count - 1 };
    default:
      return state;
  }
};

const ReducerExample = () => {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  const increaseCount = () => {
    dispatch({ type: "increase" });
  };

  const decreaseCount = () => {
    dispatch({ type: "decrease" });
  };

  return (
    <div className="container">
      <h1>
        <code>useReducer</code>
      </h1>

      <div className="box">
        <h2>Count: {state.count}</h2>
        <button onClick={increaseCount}>Increase</button>
        <button onClick={decreaseCount}>Decrease</button>
      </div>

      <div className="box">
        <h2>Todo List</h2>
        {/* https://react.dev/reference/react/useReducer */}
      </div>
    </div>
  );
};

export default ReducerExample;
