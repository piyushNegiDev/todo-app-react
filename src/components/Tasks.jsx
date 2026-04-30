import { useState } from "react";
import "./Tasks.css";

export function Tasks({ todo }) {
  const [completed, setCompleted] = useState(false);
  return (
    todo && (
      <div>
        <span className={completed ? "completed" : "active"}>{todo.task}</span>
        <input
          type="checkbox"
          checked={completed}
          onChange={(event) => {
            setCompleted(event.target.checked);
          }}
        />
      </div>
    )
  );
}
