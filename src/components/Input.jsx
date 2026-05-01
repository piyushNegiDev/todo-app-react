import { useState } from "react";
import "./Input.css";

export function Input({ todos, setTodos }) {
  const [inputValue, setInputValue] = useState("");

  function addToDo() {
    setTodos([
      {
        task: inputValue,
        id: crypto.randomUUID(),
        state: "pending",
      },
      ...todos,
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
      <button className="add-btn" onClick={addToDo}>Add +</button>
    </div>
  );
}
