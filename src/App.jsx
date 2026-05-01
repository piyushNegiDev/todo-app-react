import { useState } from "react";
import "./App.css";
import { Tasks } from "./components/Tasks";
import { ClearCompletedTasks } from "./components/ClearCompletedTasks";
import { Input } from "./components/Input";

function App() {
  const [todos, setTodos] = useState([
    // {
    //   task: "Task 1",
    //   id: "pop",
    //   state: "pending",
    // },
    // {
    //   task: "Task 2",
    //   id: "pop2",
    //   state: "pending",
    // },
  ]);

  return (
    <div className="app-container">
      <p className="todo-heading">Todolist-App</p>

      <Input todos={todos} setTodos={setTodos}></Input>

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

        {todos.length === 0 && (
          <p className="appear-msg">Your task appear here</p>
        )}
      </div>

      {todos.length !== 0 && (
        <ClearCompletedTasks todos={todos} setTodos={setTodos} />
      )}
    </div>
  );
}

export default App;
