-- Insert sample data for Project Roadmap Generator

-- Insert projects
INSERT INTO project (project_name, domain, tech_stack, difficulty, duration_weeks, created_at, updated_at) VALUES
('Mental Health Chatbot', 'HealthTech', 'React + Spring Boot + PostgreSQL', 'Intermediate', 8, CURRENT_TIMESTAMP - INTERVAL '5 days', CURRENT_TIMESTAMP - INTERVAL '5 days'),
('E-Commerce Microservices', 'E-Commerce', 'Spring Boot + PostgreSQL + React', 'Advanced', 4, CURRENT_TIMESTAMP - INTERVAL '3 days', CURRENT_TIMESTAMP - INTERVAL '3 days'),
('Portfolio Builder', 'Web Development', 'React + CSS', 'Beginner', 3, CURRENT_TIMESTAMP - INTERVAL '1 days', CURRENT_TIMESTAMP - INTERVAL '1 days');

-- Insert roadmap steps for Mental Health Chatbot (Project ID 1)
INSERT INTO roadmap (project_id, step_title, step_description, week_number, status) VALUES
(1, 'Requirement Analysis', 'Define the chatbot features, design initial user conversational flows, and wireframe key UI views.', 1, 'Completed'),
(1, 'System Design', 'Determine database entities, REST endpoint paths, and configure Spring Boot security guidelines.', 2, 'Completed'),
(1, 'Database Design & Integration', 'Set up PostgreSQL tables, relationships, indexes, and connect with Spring Data JPA.', 3, 'In Progress'),
(1, 'Backend REST APIs', 'Implement chatbot message endpoints and project metadata management service controllers.', 4, 'Pending'),
(1, 'Chat Logic & Integrations', 'Integrate NLP engine or standard rule-based triggers for conversational responses.', 5, 'Pending'),
(1, 'Frontend Development', 'Create interactive chat interfaces, styling, animations, and dark-mode capabilities using CSS.', 6, 'Pending'),
(1, 'Axios Integration & State', 'Integrate frontend with Spring Boot endpoints and manage conversational state via React Hooks.', 7, 'Pending'),
(1, 'Testing & Cloud Deployment', 'Perform end-to-end user testing, debug issues, and deploy to staging environments.', 8, 'Pending');

-- Insert roadmap steps for E-Commerce Microservices (Project ID 2)
INSERT INTO roadmap (project_id, step_title, step_description, week_number, status) VALUES
(2, 'Microservices Architecture Setup', 'Setup Spring Boot projects for Discovery Server (Eureka), API Gateway, and individual microservices.', 1, 'In Progress'),
(2, 'Database Schemas & Entities', 'Create PostgreSQL schemas for Catalog, Order, and Customer services using individual databases.', 2, 'Pending'),
(2, 'Service Integration & Communication', 'Use OpenFeign for synchronous communication between order and inventory services, configure Spring WebClient.', 3, 'Pending'),
(2, 'React UI Gateway & Deployment', 'Build a React dashboard displaying order state and catalog items. Deploy microservices using Docker Compose.', 4, 'Pending');

-- Insert roadmap steps for Portfolio Builder (Project ID 3)
INSERT INTO roadmap (project_id, step_title, step_description, week_number, status) VALUES
(3, 'HTML/CSS Layout Setup', 'Structure personal information, experience list, project gallery, and contact forms.', 1, 'Completed'),
(3, 'React Dynamic Components', 'Convert static elements to reusable React functional components and load project data dynamically from state.', 2, 'In Progress'),
(3, 'Responsive Design & Hosting', 'Ensure full mobile and tablet responsiveness and deploy the website using GitHub Pages or Vercel.', 3, 'Pending');
