import { useState } from "react";
import "./App.css";
import { Tasks } from "./components/Tasks";
import { ClearCompletedTasks } from "./components/ClearCompletedTasks";

function App() {
  const [todos, setTodos] = useState([
    {
      task: "Task 1",
      id: "pop",
      state: "pending",
    },
    {
      task: "Task 2",
      id: "pop2",
      state: "pending",
    },
  ]);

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
    <>
      <div className="app-container">
        <p>Todo</p>
        <div className="input-container">
          <input
            type="text"
            value={inputValue}
            onChange={(event) => {
              setInputValue(event.target.value);
            }}
            placeholder="Enter todo here"
          />
          <button onClick={addToDo}>Add +</button>
        </div>

        <div className="todo-container">
          {todos.map((todo) => {
            return (
              <Tasks
                todo={todo}
                todos={todos}
                setTodos={setTodos}
                key={todo.id}
              />
            );
          })}

          {todos.length === 0 && "Your Task Apper here"}
        </div>

        {todos.length !== 0 && (
          <ClearCompletedTasks todos={todos} setTodos={setTodos} />
        )}
      </div>
    </>
  );
}

export default App;
