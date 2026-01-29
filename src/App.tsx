import React, { useState } from "react";

const App: React.FC = () => {
  const [count, setCount] = useState<number>(0);

  const increment = (): void => setCount((prev) => prev + 1);
  const decrement = (): void => setCount((prev) => prev - 1);
  const reset = (): void => setCount(0);

  return (
    <div className="container">
      <div className="card">
        <h2 className="title">Hisoblagich</h2>

        <div
          className={`display ${count < 0 ? "neg" : ""} ${count > 0 ? "pos" : ""}`}
        >
          {count}
        </div>

        <div className="controls">
          <button
            onClick={decrement}
            className="btn btn-red"
            aria-label="Kamaytirish"
          >
            −
          </button>

          <button onClick={reset} className="btn btn-gray" aria-label="Nollash">
            R
          </button>

          <button
            onClick={increment}
            className="btn btn-green"
            aria-label="Ko'paytirish"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
