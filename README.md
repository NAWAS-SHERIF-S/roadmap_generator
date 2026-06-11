# Project Roadmap Generator Application

A modern, full-stack Project Roadmap Generator application that enables students and developers to initialize project configurations and automatically generate structured, week-by-week learning and implementation pathways based on difficulty levels and technology stacks.

## 🚀 Key Features
- **Interactive Dashboard**: Track KPIs (Total Projects, Roadmaps generated, Steps pending/in-progress) and access quick shortcuts.
- **Full Project CRUD**: Create, edit, and delete project configurations.
- **Search & Filters**: Search projects by name, filter by domain, sort by creation date or difficulty, and use pagination.
- **Automated Roadmap Generation**: Analyze duration, technologies, and difficulty to dynamically map out a custom timeline.
- **Roadmap Step Management**: Update step progress status (`Pending`, `In Progress`, `Completed`), delete steps, or append custom milestones.
- **Responsive Layout**: Works on mobile, tablet, and desktop screens with a dark glassmorphic design theme.

---

## 🛠️ Technology Stack
- **Backend**: Spring Boot 3, Java 21, Maven, Spring Data JPA, Hibernate, PostgreSQL, Lombok, Validation API, REST Controllers.
- **Frontend**: React.js (Vite), React Router DOM, Axios, Hooks, Vanilla CSS (Premium Glassmorphic Design).
- **Database**: PostgreSQL 15+.

---

## 📁 Project Directory Structure

```text
roadmap_gen/
├── backend/                  # Spring Boot Maven Project
│   ├── src/main/java/...     # Java Controllers, Services, Entities, DTOs, Exceptions
│   ├── src/main/resources/   # Application properties and configurations
│   └── pom.xml               # Maven configuration
│
├── frontend/                 # Vite + React Web Application
│   ├── src/components/       # Reusable components (Navbar, Sidebar, Tables, Timelines, Toasts)
│   ├── src/pages/            # View pages (Dashboard, ProjectList, Forms, Timelines)
│   ├── src/services/         # Axios API clients for Projects and Roadmaps
│   ├── src/routes/           # Route registry
│   ├── src/index.css         # Custom premium CSS variables and animation tokens
│   ├── package.json          # Node dependencies
│   └── vite.config.js        # Vite build properties
│
├── database/                 # PostgreSQL Database DDL & Seed scripts
│   ├── schema.sql            # Table definitions, constraints, and sequences
│   └── insert_sample_data.sql# Sample seed records
│
├── docs/                     # Documentation files
│   ├── api_documentation.md  # Detailed API endpoint references
│   ├── er_diagram.md         # Database ER relationship diagram description
│   └── postman_collection.json # Exported Postman collection for manual testing
│
└── README.md                 # Project README and setup guide (this file)
```

---

## ⚙️ Local Setup Instructions

### 1. Database Setup
1. Open your PostgreSQL terminal/GUI (e.g. pgAdmin or `psql`).
2. Create a database named `roadmap_db`:
   ```sql
   CREATE DATABASE roadmap_db;
   ```
3. Execute the schema script `database/schema.sql` to build the tables:
   ```bash
   psql -U postgres -d roadmap_db -f database/schema.sql
   ```
4. (Optional) Inject the sample seed data using `database/insert_sample_data.sql`:
   ```bash
   psql -U postgres -d roadmap_db -f database/insert_sample_data.sql
   ```

### 2. Backend Setup
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Verify the configuration credentials in `src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/roadmap_db
   spring.datasource.username=postgres
   spring.datasource.password=postgres
   ```
3. Run the Spring Boot application using Maven:
   ```bash
   mvn spring-boot:run
   ```
4. The server runs at `http://localhost:8080`.

### 3. Frontend Setup
1. Open a new terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Start the local development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to the local React address (typically `http://localhost:5173`).

---

## 📖 API Documentation Summary

The API endpoints are grouped under `/api/projects` and `/api/roadmaps`:

| Method | Endpoint | Description |
|---|---|---|
| **POST** | `/api/projects` | Register a new project configuration |
| **GET** | `/api/projects` | Get paginated, searched, and sorted projects list |
| **GET** | `/api/projects/{id}` | Get details of a specific project |
| **PUT** | `/api/projects/{id}` | Modify parameters of an existing project |
| **DELETE** | `/api/projects/{id}` | Remove a project profile (cascade delete roadmap steps) |
| **GET** | `/api/projects/dashboard/stats` | Retrieve aggregated dashboard counts and recent items |
| **POST** | `/api/roadmaps/generate/{projectId}` | Auto-generate weekly roadmap timeline milestones |
| **GET** | `/api/roadmaps/project/{projectId}` | Fetch timeline steps for a specific project sorted by week |
| **POST** | `/api/roadmaps/project/{projectId}` | Append a custom step to a project's timeline |
| **PUT** | `/api/roadmaps/{id}` | Update progress status of a roadmap step |
| **DELETE** | `/api/roadmaps/{id}` | Delete a specific step from the timeline |

For detailed payloads, JSON request schemas, and sample mock server responses, please refer to [docs/api_documentation.md](file:///d:/College/SECE/SEM5/JAVA_FS/roadmap_gen/docs/api_documentation.md).
