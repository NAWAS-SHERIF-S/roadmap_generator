import React from 'react';

const RoadmapCard = ({ step, onStatusUpdate, onDelete }) => {
  const getStatusClass = (status) => {
    switch (status) {
      case 'Completed': return 'completed';
      case 'In Progress': return 'in-progress';
      default: return 'pending';
    }
  };

  return (
    <div className={`timeline-item ${getStatusClass(step.status)}`}>
      <div className="timeline-marker">
        W{step.weekNumber}
      </div>
      <div className="timeline-content">
        <div className="timeline-content-header">
          <div>
            <span className={`badge badge-${getStatusClass(step.status)}`} style={{ marginBottom: '0.5rem' }}>
              {step.status}
            </span>
            <h3>{step.stepTitle}</h3>
          </div>
          <button 
            className="btn btn-danger btn-sm btn-icon" 
            onClick={() => onDelete(step.id)} 
            title="Delete this step"
            style={{ padding: '6px' }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
          </button>
        </div>
        <p>{step.stepDescription}</p>
        
        <div className="timeline-actions">
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: '600' }}>STATUS:</span>
          <div className="status-selector">
            <button
              onClick={() => onStatusUpdate(step.id, 'Pending')}
              className={`status-btn pending ${step.status === 'Pending' ? 'active' : ''}`}
            >
              Pending
            </button>
            <button
              onClick={() => onStatusUpdate(step.id, 'In Progress')}
              className={`status-btn progress ${step.status === 'In Progress' ? 'active' : ''}`}
            >
              In Progress
            </button>
            <button
              onClick={() => onStatusUpdate(step.id, 'Completed')}
              className={`status-btn completed ${step.status === 'Completed' ? 'active' : ''}`}
            >
              Completed
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoadmapCard;
