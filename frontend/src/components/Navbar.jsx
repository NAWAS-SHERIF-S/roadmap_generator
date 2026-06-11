import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ toggleSidebar }) => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <button className="sidebar-toggle-btn" onClick={toggleSidebar} aria-label="Toggle Sidebar">
          ☰
        </button>
        <Link to="/" className="navbar-logo">
          <span className="logo-glow">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="6" cy="6" r="3" />
              <circle cx="18" cy="18" r="3" />
              <path d="M6 9a9 9 0 0 1 9 9h3" />
            </svg>
          </span>
          Roadmap.AI
        </Link>
      </div>
      <div className="navbar-user">
        <div className="user-avatar">DV</div>
        <div className="user-info">
          <span className="user-name">Developer Workspace</span>
          <span className="user-role">Administrator</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
