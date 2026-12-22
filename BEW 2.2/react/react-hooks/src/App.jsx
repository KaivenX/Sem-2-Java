import { useState, useEffect } from "react";

const App = () => {
  const [count, setCount] = useState(0);
  const [secondCount, setSecondCount] = useState(0);

  //useEffect Dependency Array Behaviours
  /*No Dependancy Array - Effect will run on every re-render, 
  that means no matter what useState variable is being updated, it willl run.*/
  //Empty Dependancy Array - Effect will run ONLY on the first load of the component.
  /*Dependancy Array with useState variable - Effect will run when useState value changes,
  or respective setter function of the useState variable is called*/

  useEffect(() => {
    // setCount(count + 1)//Do Not Do This (it well be an endless loop)
    ((document.title = `You clicked ${count} times`),
      `You clicked ${secondCount} times`);
  }, [count, secondCount]);

  return (
    <div className="d-flex justify-content-center">
      <p>You clicked {count} times</p>
      <button
        className="btn btn-primary ml-3"
        onClick={() => setCount(count + 1)}
      >
        Click me
      </button>

      <p>You clicked {secondCount} times</p>
      <button
        className="btn btn-primary ml-3"
        onClick={() => setSecondCount(secondCount + 1)}
      >
        Click me
      </button>
    </div>
  );
};

export default App;
