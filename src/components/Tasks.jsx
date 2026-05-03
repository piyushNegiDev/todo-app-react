import { useState } from "react";
import "./Tasks.css";

export function Tasks({ todo, todos, setTodos }) {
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

      <span
        className={todo.state === "completed" ? "completed task" : "task"}
        style={{ display: !isUpdating ? "inline-block" : "none" }}
      >
        {todo.task}
      </span>

      <input
        className="checkbox"
        type="checkbox"
        checked={todo.state === "completed"}
        onChange={(event) => {
          updateTaskState(event.target.checked);
        }}
      />

      <button
        className="edit-btn"
        onClick={() => {
          if (isUpdating) {
            updateTodo();
          }
          setIsUpdating((prev) => !prev);
        }}
      >
        {isUpdating ? "Save" : "Edit"}
      </button>

      <button className="delete-btn" onClick={deleteTask}>
        Delete
      </button>
    </div>
  );
}
