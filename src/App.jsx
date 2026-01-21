import { useState } from "react";
import "./App.css";

export default function App() {
  const [count, setCount] = useState(0);
  const [dynamicCount, setDynamicCount] = useState(0);
  return (
    <>
      <h1>Counter: {count}</h1>
      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <button onClick={() => setCount(Math.max(count - 1, 0))}>
          Decrement
        </button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
      <div className="dynamic-count">
        <input
          type="text"
          value={dynamicCount}
          onChange={(e) => setDynamicCount(Number(e.target.value))}
        />
        <button
          onClick={() => {
            setCount(dynamicCount);
            setDynamicCount(0);
          }}
        >
          Set to {dynamicCount}
        </button>
      </div>
    </>
  );
}
