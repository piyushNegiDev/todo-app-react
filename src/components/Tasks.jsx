import { useState } from "react";
import "./Tasks.css";

export function Tasks({ todo, todos, setTodos }) {
  const [completed, setCompleted] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [updatedValue, setUpdateValue] = useState("");

  function updateTodo() {
    if (isUpdating) {
      const updatedTodos = todos.map((checkTodo) => {
        if (checkTodo.id === todo.id) {
          return { ...todo, task: updatedValue };
        }
        return checkTodo;
      });
      console.log(updatedTodos);
      setTodos(updatedTodos);
    }
  }

  return (
    <div>
      <input
        type="text"
        className="update-input"
        style={{ display: isUpdating ? "inline" : "none" }}
        value={updatedValue}
        onChange={(event) => {
          setUpdateValue(event.target.value);
        }}
      />
      <span
        className={completed ? "completed" : "active"}
        style={{ display: !isUpdating ? "inline" : "none" }}
      >
        {todo.task}
      </span>
      <input
        type="checkbox"
        checked={completed}
        onChange={(event) => {
          setCompleted(event.target.checked);
        }}
      />
      <button
        onClick={() => {
          setIsUpdating((prev) => !prev);
          updateTodo();
        }}
      >
        {isUpdating ? "Save" : "Edit"}
      </button>
    </div>
  );
}
