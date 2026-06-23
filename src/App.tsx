import { useState } from "react";

const App = () => {
  const [display, setDisplay] = useState("");
//handle button click
const handleClick = (value: string) => {
  setIput((prevInput) => prevInput + value);
};
//handle clear
const handleClear = () => {
  setInput("");
}
//handle delete
const handleDelete = () => {
  setInput((prevInput) => prevInput.slice(0, -1));
}
//handle equal
const handleEqual = () => {
  try {
    const result = eval(display);
    setDisplay(result.toString());
  } catch (error) {
    setDisplay("Error");
  }
} 

  return (
    <div className="calculator-container">
      <div className="calculator">
        <div className="display">0</div>

        <div className="buttons">
          <button className="button control">C</button>
          <button className="button control">DEL</button>
          <button className="button operator">%</button>
          <button className="button operator">/</button>
          <button className="button">7</button>
          <button className="button">8</button>
          <button className="button">9</button>
          <button className="button operator">*</button>

          <button className="button">4</button>
          <button className="button">5</button>
          <button className="button">6</button>
          <button className="button operator">-</button>

          <button className="button">1</button>
          <button className="button">2</button>
          <button className="button">3</button>
          <button className="button operator">+</button>
          <button className="button zero">0</button>
          <button className="button">.</button>
          <button className="button equal">=</button>
          
        </div>
      </div>
    </div>
  )
}

export default App
