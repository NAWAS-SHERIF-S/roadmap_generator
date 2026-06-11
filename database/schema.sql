-- PostgreSQL database schema for Project Roadmap Generator

DROP TABLE IF EXISTS roadmap CASCADE;
DROP TABLE IF EXISTS project CASCADE;

-- Create Project table
CREATE TABLE project (
    id SERIAL PRIMARY KEY,
    project_name VARCHAR(255) UNIQUE NOT NULL,
    domain VARCHAR(100) NOT NULL,
    tech_stack VARCHAR(255) NOT NULL,
    difficulty VARCHAR(50) NOT NULL CHECK (difficulty IN ('Beginner', 'Intermediate', 'Advanced')),
    duration_weeks INT NOT NULL CHECK (duration_weeks > 0),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Roadmap table
CREATE TABLE roadmap (
    id SERIAL PRIMARY KEY,
    project_id INT NOT NULL REFERENCES project(id) ON DELETE CASCADE,
    step_title VARCHAR(255) NOT NULL,
    step_description TEXT,
    week_number INT NOT NULL CHECK (week_number > 0),
    status VARCHAR(50) NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'In Progress', 'Completed')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
