import { useEffect, useState } from "react";

// used to perform side effects in our component
// side effects are functions which are performed with the "outside world"
// ex: fecthing data from an API, updating the DOM, timer functions etc.

// Syntax -> useEffect(callback, dependencies);
// callback -> side effect logic
// dependencies -> array of variables telling when to run the logic (optional)

const EffectExample = () => {
  const [count, setCount] = useState(0);

  // without passing any dependencies (will run on every change in component)
  // useEffect(() => {
  //   document.title = `${count} new messages!`;
  // });

  // if we pass an [] in dependencies then it'll only run when the component mounts (usecase: fetching data from an API)
  // useEffect(() => {
  //   document.title = `${count} new messages!`;
  // }, []);

  // in this case useEffect will run whenever the dependency variables changes
  useEffect(() => {
    document.title = `${count} new messages!`;
  }, [count]);

  // clean-up function -> runs before the component re-renders
  // or when the component unmounts. It is used to clean up the side effects
  // such as timers, event listeners, and subscriptions.
  const [time, setTime] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setTime((time) => time + 1);
    }, 1000);

    // try commenting out the return statement and then click on "Add message" a few times
    return () => {
      clearInterval(timer);
    };
  });

  return (
    <div className="container">
      <h1>
        <code>useEffect</code>
      </h1>
      <div className="box">
        <h3>{count} new messages!</h3>
        <span>Check out the title of the webpage.</span>
        <button onClick={() => setCount((prev) => prev + 1)}>
          Add message
        </button>
      </div>

      <div className="box" style={{ textAlign: "center" }}>
        <h3>{time} in seconds</h3>
      </div>
    </div>
  );
};

export default EffectExample;
