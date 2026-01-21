import { useState } from "react";
import "./Counter.css";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);

  return (
    <div className="counter">
      <div className="counterRow">
        <span className="label">Count</span>
        <span className="badge">{count}</span>
      </div>
      {/* ❌ BUG: function is executed immediately */}
      {/* <button onClick={increment()}>Increment</button> */}
      <button className="btn" onClick={increment}>Increment</button>
    </div>
  );
}

export default Counter;
