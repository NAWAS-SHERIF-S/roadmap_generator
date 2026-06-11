import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import projectService from '../services/projectService';
import ProjectForm from '../components/ProjectForm';
import LoadingSpinner from '../components/LoadingSpinner';
import Toast from '../components/Toast';

const CreateProject = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const handleCreate = async (formData, setFieldErrors) => {
    try {
      setLoading(true);
      await projectService.createProject(formData);
      
      sessionStorage.setItem('success_toast', 'Project created successfully!');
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
          setToast({ message: err.response.data.message || 'Failed to create project.', type: 'error' });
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
      {loading && <LoadingSpinner message="Creating project profile..." />}
      
      {toast && (
        <div className="toast-container">
          <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
        </div>
      )}

      <div className="section-header">
        <div>
          <h1 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-display)', fontWeight: 700 }}>Create New Project</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem', fontSize: '0.88rem' }}>Specify technical parameters to automate roadmap creation.</p>
        </div>
      </div>

      <div className="glass-panel" style={{ maxWidth: '800px', margin: '1.5rem auto' }}>
        <ProjectForm onSubmit={handleCreate} submitLabel="Save Project" />
      </div>
    </div>
  );
};

export default CreateProject;
