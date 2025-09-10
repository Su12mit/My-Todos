  import React from 'react';
  import { Link } from 'react-router-dom';

  const Header = () => {
    return (
      <nav className="navbar navbar-expand-lg navbar-dark" style={{ background: "linear-gradient(to right, #6a11cb, #2575fc)", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}>
        <div className="container-fluid">
          <Link className="navbar-brand fw-bold" to="/">My-Todos</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent"
            aria-controls="navbarContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link active" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li>
            </ul>

            <div className="d-flex align-items-center gap-2">
            

              {/* Profile Dropdown */}
              <div className="dropdown">
                <span
                  className="dropdown-toggle text-light fs-4"
                  id="profileDropdown"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{ cursor: "pointer" }}
                >
                  &#128100; {/* Unicode human profile icon */}
                </span>
                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="profileDropdown">
                  <li><Link className="dropdown-item" to="/dashboard">Dashboard</Link></li>
                  <li><Link className="dropdown-item" to="/settings">Settings</Link></li>
                  <li><hr className="dropdown-divider" /></li>
                
                </ul>
              </div>
            </div>

          </div>
        </div>
      </nav>
    );
  };

  export default Header;
