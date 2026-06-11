import React, { useState, useEffect } from 'react';

const ProjectForm = ({ initialData, onSubmit, submitLabel }) => {
  const [formData, setFormData] = useState({
    projectName: '',
    domain: '',
    techStack: '',
    difficulty: 'Beginner',
    durationWeeks: 1
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        projectName: initialData.projectName || '',
        domain: initialData.domain || '',
        techStack: initialData.techStack || '',
        difficulty: initialData.difficulty || 'Beginner',
        durationWeeks: initialData.durationWeeks || 1
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'durationWeeks' ? (value === '' ? '' : parseInt(value, 10)) : value
    }));
    
    // Clear validation error as user types
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.projectName?.trim()) {
      newErrors.projectName = 'Project name is required';
    }
    if (!formData.domain?.trim()) {
      newErrors.domain = 'Domain is required';
    }
    if (!formData.techStack?.trim()) {
      newErrors.techStack = 'Technology stack is required';
    }
    if (!formData.difficulty) {
      newErrors.difficulty = 'Difficulty level is required';
    }
    if (formData.durationWeeks === '' || isNaN(formData.durationWeeks)) {
      newErrors.durationWeeks = 'Duration is required';
    } else if (formData.durationWeeks <= 0) {
      newErrors.durationWeeks = 'Duration must be greater than 0';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData, setErrors);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="project-form">
      <div className="form-group">
        <label htmlFor="projectName">Project Name</label>
        <input
          type="text"
          id="projectName"
          name="projectName"
          className="form-control"
          placeholder="e.g., Mental Health Chatbot"
          value={formData.projectName}
          onChange={handleChange}
        />
        {errors.projectName && <span className="error-text">{errors.projectName}</span>}
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="domain">Domain</label>
          <input
            type="text"
            id="domain"
            name="domain"
            className="form-control"
            placeholder="e.g., HealthTech"
            value={formData.domain}
            onChange={handleChange}
          />
          {errors.domain && <span className="error-text">{errors.domain}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="durationWeeks">Duration (Weeks)</label>
          <input
            type="number"
            id="durationWeeks"
            name="durationWeeks"
            className="form-control"
            min="1"
            value={formData.durationWeeks}
            onChange={handleChange}
          />
          {errors.durationWeeks && <span className="error-text">{errors.durationWeeks}</span>}
        </div>
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="difficulty">Difficulty Level</label>
          <select
            id="difficulty"
            name="difficulty"
            className="form-control"
            value={formData.difficulty}
            onChange={handleChange}
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
          {errors.difficulty && <span className="error-text">{errors.difficulty}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="techStack">Technology Stack</label>
          <input
            type="text"
            id="techStack"
            name="techStack"
            className="form-control"
            placeholder="e.g., React + Spring Boot + PostgreSQL"
            value={formData.techStack}
            onChange={handleChange}
          />
          {errors.techStack && <span className="error-text">{errors.techStack}</span>}
        </div>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
          {submitLabel || 'Save Project'}
        </button>
      </div>
    </form>
  );
};

export default ProjectForm;
