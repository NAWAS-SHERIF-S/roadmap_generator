import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import projectService from '../services/projectService';
import roadmapService from '../services/roadmapService';
import LoadingSpinner from '../components/LoadingSpinner';
import Toast from '../components/Toast';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalRoadmaps: 0,
    completedRoadmaps: 0,
    pendingSteps: 0,
    inProgressSteps: 0,
    recentProjects: []
  });
  
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      const data = await projectService.getDashboardStats();
      setStats(data);
    } catch (err) {
      console.error(err);
      showToast('Failed to load dashboard metrics. Ensure backend server is running.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateRoadmap = async (projectId) => {
    try {
      setLoading(true);
      await roadmapService.generateRoadmap(projectId);
      showToast('Roadmap generated successfully!', 'success');
      fetchDashboardStats();
    } catch (err) {
      console.error(err);
      showToast('Error generating roadmap. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showToast = (message, type) => {
    setToast({ message, type });
  };

  return (
    <div>
      {loading && <LoadingSpinner message="Fetching statistics..." />}
      
      {toast && (
        <div className="toast-container">
          <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
        </div>
      )}

      <div className="section-header">
        <div>
          <h1 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-display)', fontWeight: 700 }}>Workspace Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem', fontSize: '0.88rem' }}>Track projects metrics and automate your development roadmap.</p>
        </div>
        <Link to="/projects/new" className="btn btn-primary" style={{ gap: '6px' }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: 'middle' }}>
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Create Project
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="dashboard-grid">
        <div className="stat-card">
          <div className="stat-info">
            <p>Total Projects</p>
            <h3>{stats.totalProjects}</h3>
          </div>
          <div className="stat-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
            </svg>
          </div>
        </div>

        <div className="stat-card blue">
          <div className="stat-info">
            <p>Completed Roadmaps</p>
            <h3>{stats.completedRoadmaps}</h3>
          </div>
          <div className="stat-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
        </div>

        <div className="stat-card orange">
          <div className="stat-info">
            <p>Pending Steps</p>
            <h3>{stats.pendingSteps}</h3>
          </div>
          <div className="stat-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
        </div>

        <div className="stat-card green">
          <div className="stat-info">
            <p>In Progress Steps</p>
            <h3>{stats.inProgressSteps}</h3>
          </div>
          <div className="stat-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
          </div>
        </div>
      </div>

      <div className="glass-panel">
        <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Quick Shortcuts</h2>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link to="/projects" className="btn btn-secondary" style={{ gap: '6px' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
            </svg>
            View Projects List
          </Link>
          <Link to="/projects/new" className="btn btn-secondary" style={{ gap: '6px' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Initialize New Stack
          </Link>
        </div>
      </div>

      {/* Recent Projects Table */}
      <div className="glass-panel">
        <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Recently Created Projects</h2>
        {stats.recentProjects.length === 0 ? (
          <div className="empty-state" style={{ padding: '2rem' }}>
            <p style={{ margin: 0, fontSize: '0.85rem' }}>No projects found. Create your first project to get started!</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Project Name</th>
                  <th>Domain</th>
                  <th>Stack</th>
                  <th>Difficulty</th>
                  <th>Duration</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentProjects.map((project) => (
                  <tr key={project.id}>
                    <td style={{ fontWeight: '600' }}>{project.projectName}</td>
                    <td>{project.domain}</td>
                    <td>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                        {project.techStack}
                      </span>
                    </td>
                    <td>
                      <span className={`badge badge-${project.difficulty.toLowerCase()}`}>
                        {project.difficulty}
                      </span>
                    </td>
                    <td>{project.durationWeeks} Weeks</td>
                    <td>
                      {project.hasRoadmap ? (
                        <Link to={`/roadmaps/project/${project.id}`} className="btn btn-secondary btn-sm" style={{ gap: '4px' }}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: 'middle' }}>
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                          View
                        </Link>
                      ) : (
                        <button
                          onClick={() => handleGenerateRoadmap(project.id)}
                          className="btn btn-primary btn-sm"
                          style={{ gap: '4px' }}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: 'middle' }}>
                            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                          </svg>
                          Generate
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
