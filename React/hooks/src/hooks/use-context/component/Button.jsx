import { useCustomContext } from "../context/CustomContext";

const Button = () => {
  const context = useCustomContext();

  return (
    <button onClick={() => context.setCount((prev) => prev + 1)}>
      Increment
    </button>
  );
};

export default Button;
