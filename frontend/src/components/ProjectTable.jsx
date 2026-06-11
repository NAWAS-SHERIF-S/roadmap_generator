import React from 'react';
import { Link } from 'react-router-dom';

const ProjectTable = ({ projects, onDelete, onGenerateRoadmap }) => {
  return (
    <div className="table-container">
      <table className="table">
        <thead>
          <tr>
            <th>Project Name</th>
            <th>Domain</th>
            <th>Stack</th>
            <th>Difficulty</th>
            <th>Duration</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <tr key={project.id}>
              <td style={{ fontWeight: '600' }}>{project.projectName}</td>
              <td>{project.domain}</td>
              <td style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={project.techStack}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  {project.techStack}
                </span>
              </td>
              <td>
                <span className={`badge badge-${project.difficulty.toLowerCase()}`}>
                  {project.difficulty}
                </span>
              </td>
              <td>{project.durationWeeks} {project.durationWeeks === 1 ? 'Week' : 'Weeks'}</td>
              <td>
                <div className="actions-cell">
                  {project.hasRoadmap ? (
                    <Link to={`/roadmaps/project/${project.id}`} className="btn btn-secondary btn-sm" style={{ gap: '4px' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: 'middle' }}>
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                      View Roadmap
                    </Link>
                  ) : (
                    <button
                      onClick={() => onGenerateRoadmap(project.id)}
                      className="btn btn-primary btn-sm"
                      style={{ gap: '4px' }}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: 'middle' }}>
                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                      </svg>
                      Generate
                    </button>
                  )}
                  <Link to={`/projects/edit/${project.id}`} className="btn btn-secondary btn-sm btn-icon" title="Edit Project">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                      <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4z" />
                    </svg>
                  </Link>
                  <button
                    onClick={() => onDelete(project.id)}
                    className="btn btn-danger btn-sm btn-icon"
                    title="Delete Project"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      <line x1="10" y1="11" x2="10" y2="17" />
                      <line x1="14" y1="11" x2="14" y2="17" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProjectTable;
