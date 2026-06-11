import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import roadmapService from '../services/roadmapService';
import projectService from '../services/projectService';
import RoadmapCard from '../components/RoadmapCard';
import LoadingSpinner from '../components/LoadingSpinner';
import Toast from '../components/Toast';

const RoadmapPage = () => {
  const { projectId } = useParams();
  const [project, setProject] = useState(null);
  const [steps, setSteps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  
  // Custom step form state
  const [showAddForm, setShowAddForm] = useState(false);
  const [customStep, setCustomStep] = useState({
    stepTitle: '',
    stepDescription: '',
    weekNumber: 1,
    status: 'Pending'
  });
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    fetchProjectAndRoadmap();
  }, [projectId]);

  const fetchProjectAndRoadmap = async () => {
    try {
      setLoading(true);
      const projectData = await projectService.getProjectById(projectId);
      setProject(projectData);
      
      const roadmapData = await roadmapService.getRoadmapByProject(projectId);
      setSteps(roadmapData);
      
      const defaultWeek = roadmapData.length > 0 
        ? Math.max(...roadmapData.map(s => s.weekNumber)) + 1 
        : (projectData.durationWeeks + 1);
      
      setCustomStep(prev => ({ ...prev, weekNumber: defaultWeek }));
    } catch (err) {
      console.error(err);
      showToast('Error retrieving project and roadmap data.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      setLoading(true);
      await roadmapService.updateRoadmapStatus(id, newStatus);
      showToast('Step status updated!', 'success');
      
      setSteps(prev => prev.map(s => s.id === id ? { ...s, status: newStatus } : s));
    } catch (err) {
      console.error(err);
      showToast('Failed to update status.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteStep = async (id) => {
    try {
      setLoading(true);
      await roadmapService.deleteRoadmapStep(id);
      showToast('Roadmap step deleted.', 'success');
      setSteps(prev => prev.filter(s => s.id !== id));
    } catch (err) {
      console.error(err);
      showToast('Failed to delete roadmap step.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async () => {
    try {
      setLoading(true);
      const roadmapData = await roadmapService.generateRoadmap(projectId);
      setSteps(roadmapData);
      showToast('Roadmap steps generated successfully!', 'success');
      
      const defaultWeek = roadmapData.length > 0 
        ? Math.max(...roadmapData.map(s => s.weekNumber)) + 1 
        : (project ? project.durationWeeks + 1 : 1);
      setCustomStep(prev => ({ ...prev, weekNumber: defaultWeek }));
    } catch (err) {
      console.error(err);
      showToast('Failed to generate roadmap steps.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomStep(prev => ({
      ...prev,
      [name]: name === 'weekNumber' ? (value === '' ? '' : parseInt(value, 10)) : value
    }));
  };

  const handleAddCustomStep = async (e) => {
    e.preventDefault();
    
    const errors = {};
    if (!customStep.stepTitle.trim()) errors.stepTitle = 'Step title is required';
    if (!customStep.weekNumber || customStep.weekNumber <= 0) errors.weekNumber = 'Week number must be greater than 0';
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    try {
      setLoading(true);
      await roadmapService.addCustomStep(projectId, customStep);
      showToast('Custom step added successfully!', 'success');
      
      setShowAddForm(false);
      
      const roadmapData = await roadmapService.getRoadmapByProject(projectId);
      setSteps(roadmapData);

      const defaultWeek = roadmapData.length > 0 
        ? Math.max(...roadmapData.map(s => s.weekNumber)) + 1 
        : 1;
      
      setCustomStep({
        stepTitle: '',
        stepDescription: '',
        weekNumber: defaultWeek,
        status: 'Pending'
      });
      setFormErrors({});
    } catch (err) {
      console.error(err);
      showToast('Failed to add custom step.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showToast = (message, type) => {
    setToast({ message, type });
  };

  return (
    <div>
      {loading && <LoadingSpinner message="Synchronizing roadmap tracker..." />}
      
      {toast && (
        <div className="toast-container">
          <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
        </div>
      )}

      <div className="section-header" style={{ flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <Link to="/projects" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back to Projects
          </Link>
          <h1 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-display)', fontWeight: 700 }}>
            {project?.projectName || 'Project Roadmap'}
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem', fontSize: '0.85rem' }}>
            Domain: <strong style={{ color: 'var(--text-primary)' }}>{project?.domain}</strong> | 
            Stack: <strong style={{ color: 'var(--text-primary)' }}> {project?.techStack}</strong> | 
            Difficulty: <strong style={{ color: 'var(--text-primary)' }}>{project?.difficulty}</strong>
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {steps.length > 0 && (
            <button className="btn btn-secondary" onClick={handleGenerate} style={{ gap: '6px' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
              </svg>
              Regenerate Base
            </button>
          )}
          <button className="btn btn-primary" onClick={() => setShowAddForm(!showAddForm)} style={{ gap: '6px' }}>
            {showAddForm ? (
              <>Cancel Add</>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                Add Custom Step
              </>
            )}
          </button>
        </div>
      </div>

      {/* Inline add custom step form */}
      {showAddForm && (
        <div className="glass-panel" style={{ marginTop: '1rem', animation: 'zoomIn 0.15s ease' }}>
          <h2 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Add Custom Roadmap Step</h2>
          <form onSubmit={handleAddCustomStep}>
            <div className="form-group">
              <label>Step Title</label>
              <input
                type="text"
                name="stepTitle"
                className="form-control"
                placeholder="e.g., JWT Authentication Setup or Integration Tests"
                value={customStep.stepTitle}
                onChange={handleInputChange}
              />
              {formErrors.stepTitle && <span className="error-text">{formErrors.stepTitle}</span>}
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>Week Number</label>
                <input
                  type="number"
                  name="weekNumber"
                  className="form-control"
                  min="1"
                  value={customStep.weekNumber}
                  onChange={handleInputChange}
                />
                {formErrors.weekNumber && <span className="error-text">{formErrors.weekNumber}</span>}
              </div>

              <div className="form-group">
                <label>Initial Status</label>
                <select
                  name="status"
                  className="form-control"
                  value={customStep.status}
                  onChange={handleInputChange}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                name="stepDescription"
                className="form-control"
                placeholder="Describe the tasks and objectives of this weekly roadmap step..."
                rows="3"
                value={customStep.stepDescription}
                onChange={handleInputChange}
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', gap: '6px' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                <polyline points="17 21 17 13 7 13 7 21" />
                <polyline points="7 3 7 8 15 8" />
              </svg>
              Save Custom Step
            </button>
          </form>
        </div>
      )}

      {/* Roadmap Timeline */}
      <div className="glass-panel" style={{ marginTop: '1.5rem' }}>
        {steps.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
                <line x1="9" y1="3" x2="9" y2="18" />
                <line x1="15" y1="6" x2="15" y2="21" />
              </svg>
            </div>
            <h3>No Roadmap Steps Found</h3>
            <p>This project currently has no roadmap steps. Let's auto-generate standard weekly milestones based on duration and tech stack!</p>
            <button
              onClick={handleGenerate}
              className="btn btn-primary"
              style={{ padding: '0.75rem 2rem', gap: '6px' }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
              Auto-Generate Roadmap
            </button>
          </div>
        ) : (
          <div className="roadmap-timeline">
            {steps.map((step) => (
              <RoadmapCard
                key={step.id}
                step={step}
                onStatusUpdate={handleStatusUpdate}
                onDelete={handleDeleteStep}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RoadmapPage;
