import { useState } from "react";

const StateExample = () => {
  const [count, setCount] = useState(0); // 0 -> initial value
  const [name, setName] = useState("");

  // you can create a state for any type of data (number, string, boolean, object etc.)

  return (
    <div className="container">
      <h1>
        <code>useState</code>
      </h1>
      <div className="box">
        <p>Count: {count}</p>
        <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
      </div>

      <div className="box">
        <p>Enter your name:</p>
        <input type="text" onChange={(e) => setName(e.target.value)} />
        <p>👋 Hello {name.trim() ? name : "User"}</p>
      </div>
    </div>
  );
};

export default StateExample;
