import { useState } from "react";
import "./App.css";
import { Tasks } from "./components/Tasks";

function App() {
  const [todos, setTodos] = useState([
    {
      task: "Task 1",
      id: "pop",
      state: "active",
    },
  ]);
  const [inputValue, setInputValue] = useState("");

  function addToDo() {
    setTodos([
      {
        task: inputValue,
        id: crypto.randomUUID(),
        state: "active",
      },
      ...todos,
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

        {todos.map((todo) => {
          return <Tasks todo={todo} key={todo.id} />;
        })}
      </div>
    </>
  );
}

export default App;
