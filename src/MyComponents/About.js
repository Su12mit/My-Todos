import React from 'react';

export default function About() {
  return (
    <div className="container my-5">
      <h2 className="mb-4">About My-Todos App</h2>

      <p>
        <strong>My-Todos</strong> is a modern and advanced todo management application designed to help you stay organized and productive. 
        With features like pinned todos, categories, priorities, and a clean dashboard, managing your tasks has never been easier.
      </p>

      <h5 className="mt-4">Key Features:</h5>
      <ul>
        <li>✅ Add, edit, and delete todos with descriptions and notes.</li>
        <li>📌 Pin important todos to keep them at the top.</li>
        <li>🕒 Set due dates and track overdue tasks.</li>
        <li>🏷 Organize todos by categories and priorities.</li>
        <li>📊 Dashboard to track completed vs pending tasks.</li>
        <li>💾 Export your todos for backup or sharing.</li>
        <li>🌐 Profile dropdown to access dashboard, settings, and logout.</li>
      </ul>

      <h5 className="mt-4">About the Developer:</h5>
      <p>
        Developed by <strong>SumzDev</strong>, this app is designed to combine productivity with a modern and user-friendly interface. 
        Stay organized, track your tasks, and improve your productivity with My-Todos.
      </p>

      <p className="text-muted mt-5">&copy; 2025 SumzDev. All Rights Reserved.</p>
    </div>
  );
}
