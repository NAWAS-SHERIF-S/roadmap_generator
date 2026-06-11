# Database Entity-Relationship (ER) Diagram

The database uses a PostgreSQL relational schema with a One-to-Many relationship between the `project` and `roadmap` tables.

```mermaid
erDiagram
    PROJECT {
        int id PK "SERIAL"
        string project_name UK "VARCHAR(255)"
        string domain "VARCHAR(100)"
        string tech_stack "VARCHAR(255)"
        string difficulty "VARCHAR(50)"
        int duration_weeks "INTEGER"
        timestamp created_at "TIMESTAMP"
        timestamp updated_at "TIMESTAMP"
    }

    ROADMAP {
        int id PK "SERIAL"
        int project_id FK "REFERENCES project(id) ON DELETE CASCADE"
        string step_title "VARCHAR(255)"
        string step_description "TEXT"
        int week_number "INTEGER"
        string status "VARCHAR(50)"
        timestamp created_at "TIMESTAMP"
    }

    PROJECT ||--o{ ROADMAP : "has (One-to-Many)"
```

## Table Definitions

### 1. `project` Table
- Represents the parent metadata entry for a developer project.
- **Constraints**:
  - `project_name` is UNIQUE.
  - `difficulty` check constraint ensures value is one of `Beginner`, `Intermediate`, or `Advanced`.
  - `duration_weeks` check constraint ensures value is `> 0`.

### 2. `roadmap` Table
- Represents individual weekly steps/tasks dynamically generated for the project.
- **Constraints**:
  - `project_id` references `project(id)` with `ON DELETE CASCADE`. If the parent project is deleted, all its roadmap steps are removed automatically.
  - `status` check constraint ensures value is one of `Pending`, `In Progress`, or `Completed`.
