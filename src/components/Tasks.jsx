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
      setTodos(updatedTodos);
    }
  }

  function updateTaskState(checked) {
    const updatedTodos = todos.map((checkTodo) => {
      if (checkTodo.id === todo.id) {
        if (checked) {
          return { ...todo, state: "completed" };
        } else {
          return { ...todo, state: "pending" };
        }
      }
      return checkTodo;
    });
    setTodos(updatedTodos);
  }

  function deleteTask() {
    const updatedTodos = todos.filter((checkTodo) => {
      if (checkTodo.id === todo.id) {
        return false;
      }
      return true;
    });
    setTodos(updatedTodos);
  }

  return (
    <div className="todo">
      <input
        type="text"
        className="update-input"
        style={{ display: isUpdating ? "inline" : "none" }}
        value={updatedValue}
        onChange={(event) => {
          setUpdateValue(event.target.value);
        }}
      />

      <input
        type="checkbox"
        checked={completed}
        onChange={() => {}}
        onClick={(event) => {
          setCompleted(event.target.checked);
          updateTaskState(event.target.checked);
        }}
      />

      <span
        className={completed ? "completed" : "active"}
        style={{ display: !isUpdating ? "inline" : "none" }}
      >
        {todo.task}
      </span>

      <button
        onClick={() => {
          setIsUpdating((prev) => !prev);
          updateTodo();
        }}
      >
        {isUpdating ? "Save" : "Edit"}
      </button>

      <button onClick={deleteTask}>Delete</button>
    </div>
  );
}
