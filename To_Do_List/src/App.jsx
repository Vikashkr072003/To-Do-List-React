import React, { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [editTodo, setEditTodo] = useState(null);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), text }]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const startEdit = (todo) => {
    setEditTodo(todo);
  };

  const updateTodo = (updatedText) => {
    setTodos(
      todos.map((todo) =>
        todo.id === editTodo.id ? { ...todo, text: updatedText } : todo
      )
    );
    setEditTodo(null);
  };

  return (
    <div className="app">
      <h1>📝 React To-Do List</h1>
      <TodoForm addTodo={addTodo} editTodo={editTodo} updateTodo={updateTodo} />
      <TodoList todos={todos} deleteTodo={deleteTodo} startEdit={startEdit} />
    </div>
  );
}

export default App;
