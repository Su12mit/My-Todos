import React, { useState } from 'react';

const TodoItem = ({ todos, onDelete, toggleComplete, togglePin }) => {
  const [showDetails, setShowDetails] = useState(false);

  // Priority colors
  const priorityColors = { High: "danger", Medium: "warning", Low: "success" };
  
  // Overdue check
  const isOverdue = todos.dueDate && new Date(todos.dueDate) < new Date() && !todos.completed;
  const isDueToday = todos.dueDate && new Date(todos.dueDate).toDateString() === new Date().toDateString() && !todos.completed;

  return (
    <div className={`card mb-2 border-${priorityColors[todos.priority] || "secondary"}`}>
      <div className="card-body d-flex align-items-center">
        {/* Checkbox */}
        <input type="checkbox" className="form-check-input me-2"
          checked={todos.completed} onChange={()=>toggleComplete(todos.sno)} />

        {/* Content */}
        <div style={{ flex: 1 }}>
          <h5 style={{ cursor: "pointer", textDecoration: todos.completed ? "line-through" : "" }}
              onClick={()=>setShowDetails(!showDetails)}>
            {todos.title} 
            {todos.pinned && <span className="badge bg-info ms-2">Pinned</span>}
          </h5>
          <p style={{ textDecoration: todos.completed ? "line-through" : "" }}>{todos.desc}</p>
          <small className={`text-muted ${isOverdue ? "text-danger" : isDueToday ? "text-warning" : ""}`}>
            Category: {todos.category || "None"} | Due: {todos.dueDate || "Not set"}
          </small>

          {showDetails && todos.notes && (
            <div className="mt-2">
              <strong>Notes:</strong>
              <p>{todos.notes}</p>
            </div>
          )}

          {showDetails && !todos.completed && (
            <div className="mt-1">
              <input type="text" value={window.location.origin + "/?todo=" + todos.sno} readOnly className="form-control" />
              <small className="text-muted">Shareable Link</small>
            </div>
          )}
        </div>

        {/* Actions */}
        <button className="btn btn-sm btn-outline-danger me-2" onClick={()=>onDelete(todos)}>Delete</button>
        <button className="btn btn-sm btn-outline-secondary" onClick={()=>togglePin(todos.sno)}>
          {todos.pinned ? "Unpin" : "Pin"}
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
