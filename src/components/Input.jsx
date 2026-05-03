import { useState } from "react";
import "./Input.css";

export function Input({ setTodos }) {
  const [inputValue, setInputValue] = useState("");

  function addToDo() {
    if (!inputValue.trim()) return;
    setTodos((prev) => [
      {
        task: inputValue,
        id: crypto.randomUUID(),
        state: "pending",
      },
      ...prev,
    ]);
    setInputValue("");
  }

  return (
    <div className="input-container">
      <input
        className="input"
        type="text"
        value={inputValue}
        onChange={(event) => {
          setInputValue(event.target.value);
        }}
        placeholder="Enter todo here"
      />
      <button className="add-btn" onClick={addToDo}>
        Add +
      </button>
    </div>
  );
}
