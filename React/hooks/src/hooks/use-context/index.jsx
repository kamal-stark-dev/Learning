// useContext hook
// lets you share data across components without passing props down manually through every level of the component tree (known as 'prop drilling')

import Button from "./component/Button";
import { useCustomContext } from "./context/CustomContext";

// Step 1: Creating the context
// Step 2: Providing the context
// Step 3: Consuming the context

const ContextExample = () => {
  const context = useCustomContext();

  return (
    <div className="container">
      <div className="box">
        <p>Count: {context.count}</p>
        <Button />
      </div>
    </div>
  );
};

export default ContextExample;
