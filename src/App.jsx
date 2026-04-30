import { useState } from "react";
import "./App.css";

function App() {
  const [todo, setTodo] = useState([]);
  const [inputValue, setInputValue] = useState("");

  function addToDo() {
    setTodo([
      {
        task: inputValue,
        id: crypto.randomUUID(),
        state: "active",
      },
      ...todo,
    ]);
    setInputValue("");
  }

  return (
    <>
      <div className="app-container">
        <div className="input-container">
          <input
            type="text"
            value={inputValue}
            onChange={(event) => {
              setInputValue(event.target.value);
              console.log(inputValue);
            }}
            placeholder="Enter todo here"
          />
          <button onClick={addToDo}>Add +</button>
        </div>

        {todo.map((todoTask) => {
          return (
            <div key={todoTask.id}>
              <p>{todoTask.task}</p>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default App;
