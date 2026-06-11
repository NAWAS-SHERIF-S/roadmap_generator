import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = ({ isOpen, closeSidebar }) => {
  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={closeSidebar}></div>}
      <aside className={`sidebar ${isOpen ? 'active' : ''}`}>
        <ul className="sidebar-menu">
          <li>
            <NavLink to="/" className="sidebar-link" onClick={closeSidebar} end>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="9" />
                <rect x="14" y="3" width="7" height="5" />
                <rect x="14" y="12" width="7" height="9" />
                <rect x="3" y="16" width="7" height="5" />
              </svg>
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink to="/projects" className="sidebar-link" onClick={closeSidebar} end>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
              </svg>
              Projects
            </NavLink>
          </li>
          <li>
            <NavLink to="/projects/new" className="sidebar-link" onClick={closeSidebar}>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Create Project
            </NavLink>
          </li>
        </ul>
        <div className="sidebar-footer">
          <p>© 2026 Roadmap.AI</p>
          <p style={{ marginTop: '0.25rem', opacity: 0.5 }}>Production v1.0.0</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
