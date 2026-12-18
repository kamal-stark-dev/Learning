import { createContext, useContext, useState } from "react";

export const CustomContext = createContext(null);

export const useCustomContext = () => {
  return useContext(CustomContext);
};

export const CustomContextProvider = (props) => {
  const [count, setCount] = useState(0);

  return (
    <CustomContext.Provider value={{ count, setCount }}>
      {props.children}
    </CustomContext.Provider>
  );
};
