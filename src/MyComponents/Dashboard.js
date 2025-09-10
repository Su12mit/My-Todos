import React from 'react';
import { Pie } from 'react-chartjs-2';
import 'chart.js/auto';

const Dashboard = ({ todos }) => {
  const completed = todos.filter(t => t.completed).length;
  const pending = todos.filter(t => !t.completed).length;
  const overdue = todos.filter(t => t.dueDate && new Date(t.dueDate) < new Date() && !t.completed).length;

  // Count by category
  const categoryCounts = {};
  todos.forEach(t => {
    const cat = t.category || "Uncategorized";
    categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
  });

  const pieData = {
    labels: ['Completed', 'Pending'],
    datasets: [{
      data: [completed, pending],
      backgroundColor: ['#4caf50', '#ff9800']
    }]
  };

  return (
    <div className="container my-4">
      <h3>Dashboard</h3>

      <div className="row">
        {/* Stats Cards */}
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm p-3">
            <h5>Completed Todos</h5>
            <p className="fs-4">{completed}</p>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm p-3">
            <h5>Pending Todos</h5>
            <p className="fs-4">{pending}</p>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm p-3">
            <h5>Overdue Todos</h5>
            <p className="fs-4">{overdue}</p>
          </div>
        </div>
      </div>

      {/* Pie Chart */}
      <div className="card shadow-sm p-3 mb-4">
        <h5>Completed vs Pending</h5>
        <Pie data={pieData} />
      </div>

      {/* Todos by Category */}
      <div className="card shadow-sm p-3">
        <h5>Tasks by Category</h5>
        <ul className="list-group">
          {Object.entries(categoryCounts).map(([cat, count]) => (
            <li key={cat} className="list-group-item d-flex justify-content-between align-items-center">
              {cat}
              <span className="badge bg-primary rounded-pill">{count}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
