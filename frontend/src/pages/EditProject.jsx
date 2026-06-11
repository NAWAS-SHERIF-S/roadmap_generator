import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import projectService from '../services/projectService';
import ProjectForm from '../components/ProjectForm';
import LoadingSpinner from '../components/LoadingSpinner';
import Toast from '../components/Toast';

const EditProject = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetchProject();
  }, [id]);

  const fetchProject = async () => {
    try {
      setLoading(true);
      const data = await projectService.getProjectById(id);
      setProject(data);
    } catch (err) {
      console.error(err);
      setToast({ message: 'Failed to retrieve project details.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (formData, setFieldErrors) => {
    try {
      setLoading(true);
      await projectService.updateProject(id, formData);
      
      // Store success toast in sessionStorage to show it on the redirected page
      sessionStorage.setItem('success_toast', 'Project updated successfully!');
      navigate('/projects');
    } catch (err) {
      console.error(err);
      if (err.response) {
        if (err.response.status === 409) {
          setFieldErrors({ projectName: 'Project name must be unique' });
          setToast({ message: 'Project name already exists. Please choose a different name.', type: 'error' });
        } else if (err.response.status === 400 && err.response.data.errors) {
          setFieldErrors(err.response.data.errors);
          setToast({ message: 'Validation failed. Please correct the highlighted errors.', type: 'error' });
        } else {
          setToast({ message: err.response.data.message || 'Failed to update project.', type: 'error' });
        }
      } else {
        setToast({ message: 'Network error. Cannot reach backend server.', type: 'error' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {loading && <LoadingSpinner message="Retrieving project profile..." />}
      
      {toast && (
        <div className="toast-container">
          <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
        </div>
      )}

      <div className="section-header">
        <div>
          <h1 style={{ fontSize: '2rem', fontFamily: 'var(--font-display)', fontWeight: 700 }}>Edit Project</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>Modify technical parameters and adjust duration details.</p>
        </div>
      </div>

      <div className="glass-panel" style={{ maxWidth: '800px', margin: '2rem auto' }}>
        {project && (
          <ProjectForm
            initialData={project}
            onSubmit={handleUpdate}
            submitLabel="💾 Update Project Details"
          />
        )}
      </div>
    </div>
  );
};

export default EditProject;
