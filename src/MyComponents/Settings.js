import React, { useState } from 'react';

export default function Settings() {
  const [username, setUsername] = useState("Sumit");
  const [themeColor, setThemeColor] = useState("#6a11cb");

  const handleSave = (e) => {
    e.preventDefault();
    alert(`Settings saved!\nUsername: ${username}\nTheme Color: ${themeColor}`);
  };

  return (
    <div className="container my-5">
      <h2 className="mb-4">Settings</h2>
      <p>Update your preferences and profile information here.</p>

      <form onSubmit={handleSave}>
        <div className="mb-3">
          <label htmlFor="username" className="form-label">Username</label>
          <input 
            type="text" 
            id="username" 
            className="form-control" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
          />
        </div>

        <div className="mb-3">
          <label htmlFor="themeColor" className="form-label">Theme Color</label>
          <input 
            type="color" 
            id="themeColor" 
            className="form-control form-control-color" 
            value={themeColor} 
            onChange={(e) => setThemeColor(e.target.value)} 
            title="Choose your theme color"
          />
        </div>

        <button type="submit" className="btn btn-primary">Save Settings</button>
      </form>
    </div>
  );
}
