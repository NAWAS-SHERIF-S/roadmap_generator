# REST API Documentation

This document describes the Spring Boot backend REST endpoints, required payloads, and JSON formats.

All backend endpoints use the base URL: `http://localhost:8080`

---

## 1. Project Management APIs

### 1.1 Create Project
- **Endpoint**: `POST /api/projects`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
```json
{
  "projectName": "Mental Health Chatbot",
  "domain": "HealthTech",
  "techStack": "React + Spring Boot + PostgreSQL",
  "difficulty": "Intermediate",
  "durationWeeks": 8
}
```
- **Response** (`201 Created`):
```json
{
  "id": 1,
  "projectName": "Mental Health Chatbot",
  "domain": "HealthTech",
  "techStack": "React + Spring Boot + PostgreSQL",
  "difficulty": "Intermediate",
  "durationWeeks": 8,
  "createdAt": "2026-06-11T09:12:30.123",
  "updatedAt": "2026-06-11T09:12:30.123",
  "hasRoadmap": false
}
```
- **Error Codes**:
  - `400 Bad Request` (Validation failure):
    ```json
    {
      "timestamp": "2026-06-11T09:12:30.123",
      "status": 400,
      "error": "Bad Request",
      "message": "Validation failed for one or more fields",
      "path": "uri=/api/projects",
      "errors": {
        "durationWeeks": "Duration must be at least 1 week",
        "projectName": "Project name is required"
      }
    }
    ```
  - `409 Conflict` (DuplicateProjectException):
    ```json
    {
      "timestamp": "2026-06-11T09:12:30.123",
      "status": 409,
      "error": "Conflict",
      "message": "Project with name 'Mental Health Chatbot' already exists.",
      "path": "uri=/api/projects"
    }
    ```

### 1.2 Get All Projects (Paginated & Filtered)
- **Endpoint**: `GET /api/projects`
- **Query Parameters**:
  - `search` (optional): Filter by project name (case-insensitive substring)
  - `domain` (optional): Filter by domain (case-insensitive substring)
  - `page` (optional, default: `0`): Page number (0-indexed)
  - `size` (optional, default: `10`): Items per page
  - `sort` (optional, default: `createdAt,desc`): Sorting field and direction (e.g. `projectName,asc`)
- **Response** (`200 OK`):
```json
{
  "content": [
    {
      "id": 1,
      "projectName": "Mental Health Chatbot",
      "domain": "HealthTech",
      "techStack": "React + Spring Boot + PostgreSQL",
      "difficulty": "Intermediate",
      "durationWeeks": 8,
      "createdAt": "2026-06-11T09:05:00",
      "updatedAt": "2026-06-11T09:05:00",
      "hasRoadmap": true
    }
  ],
  "pageable": {
    "pageNumber": 0,
    "pageSize": 10,
    "sort": {
      "empty": false,
      "sorted": true,
      "unsorted": false
    },
    "offset": 0,
    "paged": true,
    "unpaged": false
  },
  "totalPages": 1,
  "totalElements": 1,
  "last": true,
  "size": 10,
  "number": 0,
  "first": true,
  "numberOfElements": 1,
  "empty": false
}
```

### 1.3 Get Project By ID
- **Endpoint**: `GET /api/projects/{id}`
- **Response** (`200 OK`):
```json
{
  "id": 1,
  "projectName": "Mental Health Chatbot",
  "domain": "HealthTech",
  "techStack": "React + Spring Boot + PostgreSQL",
  "difficulty": "Intermediate",
  "durationWeeks": 8,
  "createdAt": "2026-06-11T09:05:00",
  "updatedAt": "2026-06-11T09:05:00",
  "hasRoadmap": true
}
```
- **Error Response** (`404 Not Found`):
```json
{
  "timestamp": "2026-06-11T09:15:00",
  "status": 404,
  "error": "Not Found",
  "message": "Project not found with id: 99",
  "path": "uri=/api/projects/99"
}
```

### 1.4 Update Project
- **Endpoint**: `PUT /api/projects/{id}`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
```json
{
  "projectName": "Mental Health Chatbot v2",
  "domain": "HealthTech",
  "techStack": "React + NestJS + PostgreSQL",
  "difficulty": "Intermediate",
  "durationWeeks": 10
}
```
- **Response** (`200 OK`):
```json
{
  "id": 1,
  "projectName": "Mental Health Chatbot v2",
  "domain": "HealthTech",
  "techStack": "React + NestJS + PostgreSQL",
  "difficulty": "Intermediate",
  "durationWeeks": 10,
  "createdAt": "2026-06-11T09:05:00",
  "updatedAt": "2026-06-11T09:20:00",
  "hasRoadmap": true
}
```

### 1.5 Delete Project
- **Endpoint**: `DELETE /api/projects/{id}`
- **Response** (`204 No Content`)

### 1.6 Dashboard Statistics
- **Endpoint**: `GET /api/projects/dashboard/stats`
- **Response** (`200 OK`):
```json
{
  "totalProjects": 3,
  "totalRoadmaps": 2,
  "completedRoadmaps": 1,
  "pendingSteps": 8,
  "inProgressSteps": 2,
  "recentProjects": [
    {
      "id": 3,
      "projectName": "Portfolio Builder",
      "domain": "Web Development",
      "techStack": "React + CSS",
      "difficulty": "Beginner",
      "durationWeeks": 3,
      "createdAt": "2026-06-10T09:08:00",
      "updatedAt": "2026-06-10T09:08:00",
      "hasRoadmap": true
    }
  ]
}
```

---

## 2. Roadmap Management APIs

### 2.1 Auto-Generate Roadmap
- **Endpoint**: `POST /api/roadmaps/generate/{projectId}`
- **Response** (`201 Created`): List of newly generated steps.
```json
[
  {
    "id": 10,
    "projectId": 1,
    "stepTitle": "Requirement Specifications & System Architecture",
    "stepDescription": "Analyze functional requirements for Mental Health Chatbot. Draw initial ER diagrams, define REST endpoint structures, and configure the project workspace for React + Spring Boot + PostgreSQL. (Difficulty: Intermediate)",
    "weekNumber": 1,
    "status": "Pending",
    "createdAt": "2026-06-11T09:30:00"
  }
]
```

### 2.2 Get Roadmap steps by Project
- **Endpoint**: `GET /api/roadmaps/project/{projectId}`
- **Response** (`200 OK`): List of roadmap steps sorted by week number ascending.
```json
[
  {
    "id": 10,
    "projectId": 1,
    "stepTitle": "Requirement Specifications & System Architecture",
    "stepDescription": "Analyze functional requirements for Mental Health Chatbot...",
    "weekNumber": 1,
    "status": "Pending",
    "createdAt": "2026-06-11T09:30:00"
  }
]
```

### 2.3 Add Custom Roadmap Step
- **Endpoint**: `POST /api/roadmaps/project/{projectId}`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
```json
{
  "stepTitle": "Dockerize Backend Services",
  "stepDescription": "Write a multi-stage Dockerfile for the Spring Boot application and create docker-compose scripts.",
  "weekNumber": 9,
  "status": "Pending"
}
```
- **Response** (`201 Created`):
```json
{
  "id": 20,
  "projectId": 1,
  "stepTitle": "Dockerize Backend Services",
  "stepDescription": "Write a multi-stage Dockerfile for the Spring Boot application...",
  "weekNumber": 9,
  "status": "Pending",
  "createdAt": "2026-06-11T09:32:00"
}
```

### 2.4 Update Roadmap Step Status
- **Endpoint**: `PUT /api/roadmaps/{id}`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
```json
{
  "status": "In Progress"
}
```
- **Response** (`200 OK`):
```json
{
  "id": 10,
  "projectId": 1,
  "stepTitle": "Requirement Specifications & System Architecture",
  "stepDescription": "Analyze functional requirements for Mental Health Chatbot...",
  "weekNumber": 1,
  "status": "In Progress",
  "createdAt": "2026-06-11T09:30:00"
}
```

### 2.5 Delete Roadmap Step
- **Endpoint**: `DELETE /api/roadmaps/{id}`
- **Response** (`204 No Content`)
