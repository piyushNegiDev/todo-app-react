import "./ClearCompletedTasks.css";

export function ClearCompletedTasks({ todos, setTodos }) {
  function clearCompleted() {
    const updateTodos = todos.filter((todo) => {
      if (todo.state === "completed") {
        return false;
      }
      return true;
    });

    setTodos(updateTodos);
  }

  return (
    <div className="clear-completed-btn-container">
      <button className="clear-completed-btn" onClick={clearCompleted}>
        Clear Completed
      </button>
    </div>
  );
}
