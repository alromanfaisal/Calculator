import { useState } from "react";

const App = () => {
  const [display, setDisplay] = useState("");

  // handle button click
  const handleClick = (value: string) => {
    setDisplay((prevDisplay) => prevDisplay + value);
  };

  // handle clear
  const handleClear = () => {
    setDisplay("");
  };

  // handle delete
  const handleDelete = () => {
    setDisplay((prevDisplay) => prevDisplay.slice(0, -1));
  };

  // handle equal
  const handleEqual = () => {
    try {
      const result = eval(display); // ⚠️ eval is risky, but fine for a simple calculator
      setDisplay(result.toString());
    } catch (error) {
      setDisplay("Error");
    }
  };

  return (
    <div className="calculator-container">
      <div className="calculator">
        {/* Show display state, fallback to "0" if empty */}
        <div className="display">{display || "0"}</div>

        <div className="buttons">
          <button className="button control" onClick={handleClear}>C</button>
          <button className="button control" onClick={handleDelete}>DEL</button>
          <button className="button operator" onClick={() => handleClick("%")}>%</button>
          <button className="button operator" onClick={() => handleClick("/")}>/</button>

          <button className="button" onClick={() => handleClick("7")}>7</button>
          <button className="button" onClick={() => handleClick("8")}>8</button>
          <button className="button" onClick={() => handleClick("9")}>9</button>
          <button className="button operator" onClick={() => handleClick("*")}>*</button>

          <button className="button" onClick={() => handleClick("4")}>4</button>
          <button className="button" onClick={() => handleClick("5")}>5</button>
          <button className="button" onClick={() => handleClick("6")}>6</button>
          <button className="button operator" onClick={() => handleClick("-")}>-</button>

          <button className="button" onClick={() => handleClick("1")}>1</button>
          <button className="button" onClick={() => handleClick("2")}>2</button>
          <button className="button" onClick={() => handleClick("3")}>3</button>
          <button className="button operator" onClick={() => handleClick("+")}>+</button>

          <button className="button zero" onClick={() => handleClick("0")}>0</button>
          <button className="button" onClick={() => handleClick(".")}>.</button>
          <button className="button equal" onClick={handleEqual}>=</button>
        </div>
      </div>
    </div>
  );
};

export default App;
