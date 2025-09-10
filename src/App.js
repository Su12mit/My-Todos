import './App.css';
import Header from './MyComponents/Header';
import Footer from './MyComponents/Footer';
import Todos from './MyComponents/Todos';
import AddTodo from './MyComponents/AddTodo';
import About from './MyComponents/About';
import Dashboard from './MyComponents/Dashboard';
import Settings from './MyComponents/Settings';
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  // Load todos from localStorage
  const initTodo = localStorage.getItem("todos") 
    ? JSON.parse(localStorage.getItem("todos")) 
    : [];

  const [todos, setTodos] = useState(initTodo);

  // Add new todo
  const addTodo = (title, desc, priority, dueDate, category, notes) => {
    const sno = todos.length === 0 ? 0 : todos[todos.length - 1].sno + 1;
    const createdAt = new Date().toLocaleString();
    const myTodo = {
      sno,
      title,
      desc,
      priority,
      dueDate,
      category,
      notes,
      createdAt,
      completed: false,
      pinned: false
    };
    setTodos([...todos, myTodo]);
  };

  // Delete todo
  const onDelete = (todo) => {
    setTodos(todos.filter((e) => e !== todo));
  };

  // Toggle completed
  const toggleComplete = (sno) => {
    setTodos(todos.map(todo => todo.sno === sno ? { ...todo, completed: !todo.completed } : todo));
  };

  // Toggle pinned
  const togglePin = (sno) => {
    setTodos(todos.map(todo => todo.sno === sno ? { ...todo, pinned: !todo.pinned } : todo));
  };

  // Export todos as JSON
  const exportTodos = () => {
    const dataStr = JSON.stringify(todos, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "todos.json";
    a.click();
  };

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <Router>
      <div className="bg-light text-dark min-vh-100">
        <Header title="Advanced Todo App" />
        <Routes>
          <Route path="/" element={
            <>
              <AddTodo addTodo={addTodo} />
              <div className="container my-2 d-flex gap-2">
                <button className="btn btn-outline-primary" onClick={exportTodos}>Export Todos</button>
              </div>
              <Todos 
                todos={todos} 
                onDelete={onDelete} 
                toggleComplete={toggleComplete} 
                togglePin={togglePin} 
              />
            </>
          }/>
          <Route path="/about" element={<About />} />
          <Route path="/dashboard" element={<Dashboard todos={todos} />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
