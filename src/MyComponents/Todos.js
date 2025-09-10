import React, { useState } from 'react';
import TodoItem from './TodoItem';

const Todos = ({ todos, onDelete, toggleComplete, togglePin }) => {
  const [filterCategory, setFilterCategory] = useState("All");

  // Sort pinned first
  let sortedTodos = [...todos].sort((a, b) => b.pinned - a.pinned);

  // Filter by category
  if(filterCategory !== "All") {
    sortedTodos = sortedTodos.filter(todo => todo.category === filterCategory);
  }

  const categories = ["All", ...new Set(todos.map(t => t.category).filter(Boolean))];

  return (
    <div className="container my-3">
      <h3>Todos List</h3>

      {/* Filter by Category */}
      <select className="form-select mb-3 w-auto" value={filterCategory} onChange={(e)=>setFilterCategory(e.target.value)}>
        {categories.map(cat => <option key={cat}>{cat}</option>)}
      </select>

      {sortedTodos.length === 0 ? <p className="text-muted">No todos to display</p> :
        sortedTodos.map(todo => (
          <div key={todo.sno}>
            <TodoItem 
              todos={todo} 
              onDelete={onDelete} 
              toggleComplete={toggleComplete} 
              togglePin={togglePin} 
            />
            <hr />
          </div>
        ))
      }
    </div>
  );
};

export default Todos;
