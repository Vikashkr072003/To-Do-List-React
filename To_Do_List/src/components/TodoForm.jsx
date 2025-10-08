import React, { useState, useEffect } from "react";

function TodoForm({ addTodo, editTodo, updateTodo }) {
  const [text, setText] = useState("");

  useEffect(() => {
    if (editTodo) {
      setText(editTodo.text);
    } else {
      setText("");
    }
  }, [editTodo]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editTodo) {
      updateTodo(text);
    } else {
      addTodo(text);
    }
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter your task..."
      />
      <button type="submit">{editTodo ? "Update" : "Add"}</button>
    </form>
  );
}

export default TodoForm;
