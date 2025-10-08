import React from "react";

function TodoList({ todos, deleteTodo, startEdit }) {
  return (
    <ul className="todo-list">
      {todos.length === 0 ? (
        <p className="empty">No tasks added yet!</p>
      ) : (
        todos.map((todo) => (
          <li key={todo.id} className="todo-item">
            <span>{todo.text}</span>
            <div>
              <button className="edit-btn" onClick={() => startEdit(todo)}>
                Edit
              </button>
              <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
                Delete
              </button>
            </div>
          </li>
        ))
      )}
    </ul>
  );
}

export default TodoList;
