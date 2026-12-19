// useRed hook
// allows us to access DOM elements, used for creating mutable variables which will not re-render the component.

import { useEffect, useRef, useState } from "react";

function getRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

const colors = [
  "red",
  "green",
  "blue",
  "orange",
  "teal",
  "magenta",
  "tomato",
  "purple",
  "grey",
  "pink",
];

const fontSizes = ["1rem", "1.5rem", "2rem"];

const fontWeights = ["lighter", "normal", "bold", "bolder"];

const fonts = [
  "Arial",
  "Helvetica",
  "Courier",
  "sans-serif",
  "monospace",
  "cursive",
  "Verdana",
  "Tahoma",
  "Consolas",
  "Times New Roman",
  "Segoe UI",
];

const borderRadiuses = ["0", "0.5rem", "1rem", "1.5rem", "2rem", "50%"];

const RefExample = () => {
  const [input, setInput] = useState("");
  const renderCount = useRef(0);

  useEffect(() => {
    renderCount.current++;
  });

  const boxElem = useRef();

  function styleBoxElem() {
    const elem = boxElem.current;

    elem.style.fontFamily = getRandom(fonts);
    elem.style.backgroundColor = getRandom(colors);
    elem.style.color = "white";
    elem.style.fontSize = getRandom(fontSizes);
    elem.style.fontWeight = getRandom(fontWeights);
    elem.style.borderRadius = getRandom(borderRadiuses);
    elem.style.border = "none";
  }

  return (
    <div className="container">
      <h1>
        <code>useRef</code>
      </h1>
      <div className="box" style={{ minWidth: "400px" }}>
        <p>1. Creating mutable variables that won't re-render the component.</p>
        <input
          type="text"
          placeholder="type something"
          onChange={(e) => setInput(e.target.value)}
        />
        <p>You Typed: {input}</p>
        <p>Renders: {renderCount.current}</p>
      </div>

      <div className="box">
        <p>2. Accessing DOM elements.</p>
        <div
          ref={boxElem}
          style={{
            height: "100px",
            aspectRatio: "1/1",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid black",
            width: "max-content",
            margin: "0 auto",
          }}
        >
          BOX
        </div>
        <button onClick={styleBoxElem}>Style BOX</button>
      </div>
    </div>
  );
};

export default RefExample;
