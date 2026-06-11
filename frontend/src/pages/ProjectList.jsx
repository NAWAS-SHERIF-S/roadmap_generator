import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import projectService from '../services/projectService';
import roadmapService from '../services/roadmapService';
import ProjectTable from '../components/ProjectTable';
import LoadingSpinner from '../components/LoadingSpinner';
import Toast from '../components/Toast';
import ConfirmationDialog from '../components/ConfirmationDialog';

const ProjectList = () => {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState('');
  const [domain, setDomain] = useState('');
  const [page, setPage] = useState(0);
  const [size] = useState(5);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [sort, setSort] = useState('createdAt,desc');
  
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  
  // Delete Confirmation Modal State
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  useEffect(() => {
    const redirectToast = sessionStorage.getItem('success_toast');
    if (redirectToast) {
      showToast(redirectToast, 'success');
      sessionStorage.removeItem('success_toast');
    }
    fetchProjects();
  }, [search, domain, page, sort]);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const data = await projectService.getAllProjects(search, domain, page, size, sort);
      setProjects(data.content);
      setTotalPages(data.totalPages);
      setTotalElements(data.totalElements);
    } catch (err) {
      console.error(err);
      showToast('Error loading project lists.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateRoadmap = async (projectId) => {
    try {
      setLoading(true);
      await roadmapService.generateRoadmap(projectId);
      showToast('Roadmap generated successfully!', 'success');
      fetchProjects();
    } catch (err) {
      console.error(err);
      showToast('Error generating roadmap.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (id) => {
    setConfirmDeleteId(id);
  };

  const confirmDelete = async () => {
    if (!confirmDeleteId) return;
    try {
      setLoading(true);
      await projectService.deleteProject(confirmDeleteId);
      showToast('Project deleted successfully.', 'success');
      
      if (projects.length === 1 && page > 0) {
        setPage(page - 1);
      } else {
        fetchProjects();
      }
    } catch (err) {
      console.error(err);
      showToast('Error deleting project.', 'error');
    } finally {
      setLoading(false);
      setConfirmDeleteId(null);
    }
  };

  const showToast = (message, type) => {
    setToast({ message, type });
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(0);
  };

  const handleDomainChange = (e) => {
    setDomain(e.target.value);
    setPage(0);
  };

  const handleSortChange = (e) => {
    setSort(e.target.value);
    setPage(0);
  };

  return (
    <div>
      {loading && <LoadingSpinner message="Loading workspace projects..." />}
      
      {toast && (
        <div className="toast-container">
          <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
        </div>
      )}

      <ConfirmationDialog
        isOpen={confirmDeleteId !== null}
        title="Delete Project?"
        message="This will permanently delete the project and all of its associated roadmap steps."
        onConfirm={confirmDelete}
        onCancel={() => setConfirmDeleteId(null)}
      />

      <div className="section-header">
        <div>
          <h1 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-display)', fontWeight: 700 }}>Workspace Projects</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem', fontSize: '0.88rem' }}>View, search, filter, and generate roadmap tracks.</p>
        </div>
        <Link to="/projects/new" className="btn btn-primary" style={{ gap: '6px' }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: 'middle' }}>
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Create Project
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel" style={{ padding: '1.25rem' }}>
        <div className="filter-bar">
          <div style={{ flex: 2, minWidth: '220px' }}>
            <input
              type="text"
              placeholder="Search by project name..."
              className="form-control"
              value={search}
              onChange={handleSearchChange}
            />
          </div>

          <div style={{ flex: 1, minWidth: '160px' }}>
            <input
              type="text"
              placeholder="Filter by domain..."
              className="form-control"
              value={domain}
              onChange={handleDomainChange}
            />
          </div>

          <div style={{ flex: 1, minWidth: '160px' }}>
            <select className="form-control" value={sort} onChange={handleSortChange}>
              <option value="createdAt,desc">Created Date (Newest)</option>
              <option value="createdAt,asc">Created Date (Oldest)</option>
              <option value="projectName,asc">Project Name (A-Z)</option>
              <option value="projectName,desc">Project Name (Z-A)</option>
              <option value="difficulty,asc">Difficulty (A-Z)</option>
              <option value="difficulty,desc">Difficulty (Z-A)</option>
            </select>
          </div>
        </div>

        {projects.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
            <h3>No Projects Found</h3>
            <p>We couldn't find any projects matching your search parameters. Try adjusting your query or create a new project.</p>
            <Link to="/projects/new" className="btn btn-primary" style={{ gap: '6px' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add New Project
            </Link>
          </div>
        ) : (
          <>
            <ProjectTable
              projects={projects}
              onDelete={handleDeleteClick}
              onGenerateRoadmap={handleGenerateRoadmap}
            />

            {/* Pagination Controls */}
            <div className="pagination">
              <div className="pagination-info">
                Showing <strong>{page * size + 1}</strong> to <strong>{Math.min((page + 1) * size, totalElements)}</strong> of <strong>{totalElements}</strong> entries
              </div>
              <div className="pagination-controls">
                <button
                  onClick={() => setPage(page - 1)}
                  disabled={page === 0}
                  className="btn btn-secondary btn-sm"
                  style={{ opacity: page === 0 ? 0.4 : 1, cursor: page === 0 ? 'not-allowed' : 'pointer' }}
                >
                  Previous
                </button>
                <button
                  onClick={() => setPage(page + 1)}
                  disabled={page >= totalPages - 1}
                  className="btn btn-secondary btn-sm"
                  style={{ opacity: page >= totalPages - 1 ? 0.4 : 1, cursor: page >= totalPages - 1 ? 'not-allowed' : 'pointer' }}
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ProjectList;
