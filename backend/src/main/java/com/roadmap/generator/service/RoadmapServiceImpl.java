package com.roadmap.generator.service;

import com.roadmap.generator.dto.RoadmapRequestDTO;
import com.roadmap.generator.dto.RoadmapResponseDTO;
import com.roadmap.generator.entity.Project;
import com.roadmap.generator.entity.Roadmap;
import com.roadmap.generator.exception.ResourceNotFoundException;
import com.roadmap.generator.repository.ProjectRepository;
import com.roadmap.generator.repository.RoadmapRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class RoadmapServiceImpl implements RoadmapService {

    @Autowired
    private ProjectRepository projectRepository;

    @Autowired
    private RoadmapRepository roadmapRepository;

    @Override
    public List<RoadmapResponseDTO> generateRoadmap(Long projectId) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + projectId));

        // Clear existing roadmap steps for this project
        List<Roadmap> existing = roadmapRepository.findByProjectIdOrderByWeekNumberAsc(projectId);
        if (!existing.isEmpty()) {
            roadmapRepository.deleteAll(existing);
            project.getRoadmaps().clear();
        }

        int duration = project.getDurationWeeks();
        String techStack = project.getTechStack();
        String difficulty = project.getDifficulty();
        String projectName = project.getProjectName();

        List<Roadmap> generatedSteps = new ArrayList<>();

        if (duration == 1) {
            generatedSteps.add(Roadmap.builder()
                    .project(project)
                    .weekNumber(1)
                    .stepTitle("Full-Cycle Rapid Prototyping")
                    .stepDescription("Begin by defining the requirement scope for " + projectName + ". Quickly set up the local environment with " + techStack + ", build a functional MVP backend, design core database models, connect the frontend, and verify end-to-end functionality before deployment. (Level: " + difficulty + ")")
                    .status("Pending")
                    .build());
        } else if (duration == 2) {
            generatedSteps.add(Roadmap.builder()
                    .project(project)
                    .weekNumber(1)
                    .stepTitle("Architecture Design & Core Setup")
                    .stepDescription("Establish system design, draft PostgreSQL database schema schemas, set up local folders, and start building initial REST APIs with " + techStack + ".")
                    .status("Pending")
                    .build());
            generatedSteps.add(Roadmap.builder()
                    .project(project)
                    .weekNumber(2)
                    .stepTitle("UI Setup, API Integration & Deployment")
                    .stepDescription("Design key frontend pages and components, integrate with backend REST services using Axios, perform user validation, and deploy the application to a cloud host.")
                    .status("Pending")
                    .build());
        } else if (duration == 3) {
            generatedSteps.add(Roadmap.builder()
                    .project(project)
                    .weekNumber(1)
                    .stepTitle("Requirement Specs, Architecture & DB Setup")
                    .stepDescription("Define scope, create entity diagrams, and setup your database connection. Initialize the repository structure for both frontend and backend using " + techStack + ".")
                    .status("Pending")
                    .build());
            generatedSteps.add(Roadmap.builder()
                    .project(project)
                    .weekNumber(2)
                    .stepTitle("Backend REST APIs & State Management")
                    .stepDescription("Implement CRUD API controllers, business services, and database validation logic. Start UI component layout on the frontend.")
                    .status("Pending")
                    .build());
            generatedSteps.add(Roadmap.builder()
                    .project(project)
                    .weekNumber(3)
                    .stepTitle("Frontend Integration, Testing & Hosting")
                    .stepDescription("Connect frontend modules to the backend server. Perform unit and integration testing, fix bugs, and host the database and application.")
                    .status("Pending")
                    .build());
        } else if (duration == 4) {
            generatedSteps.add(Roadmap.builder()
                    .project(project)
                    .weekNumber(1)
                    .stepTitle("Requirements Gathering & Workspace Architecture")
                    .stepDescription("Review requirements for " + projectName + ". Initialize Git, and construct the basic directory layout for " + techStack + ".")
                    .status("Pending")
                    .build());
            generatedSteps.add(Roadmap.builder()
                    .project(project)
                    .weekNumber(2)
                    .stepTitle("Database Schema Modeling & Backend Core DTOs")
                    .stepDescription("Create the PostgreSQL tables, define indexes, and build JPA entities along with exception handler structures in the backend.")
                    .status("Pending")
                    .build());
            generatedSteps.add(Roadmap.builder()
                    .project(project)
                    .weekNumber(3)
                    .stepTitle("Frontend Integration & Component Styling")
                    .stepDescription("Develop responsive pages and forms. Connect components to API layers via Axios, handling validation messages dynamically.")
                    .status("Pending")
                    .build());
            generatedSteps.add(Roadmap.builder()
                    .project(project)
                    .weekNumber(4)
                    .stepTitle("Integration Testing, Code Review & Deployment")
                    .stepDescription("Run end-to-end user tests, optimize slow DB queries, write documentation, and deploy the production-ready code.")
                    .status("Pending")
                    .build());
        } else {
            // General algorithm for W >= 5 weeks
            int backendEndWeek = 2 + (int) Math.ceil((duration - 4) / 2.0);
            int frontendEndWeek = duration - 2;

            // Week 1
            generatedSteps.add(Roadmap.builder()
                    .project(project)
                    .weekNumber(1)
                    .stepTitle("Requirement Specifications & System Architecture")
                    .stepDescription("Analyze functional requirements for " + projectName + ". Draw initial ER diagrams, define REST endpoint structures, and configure the project workspace for " + techStack + ". (Difficulty: " + difficulty + ")")
                    .status("Pending")
                    .build());

            // Week 2
            generatedSteps.add(Roadmap.builder()
                    .project(project)
                    .weekNumber(2)
                    .stepTitle("Environment Setup & Database Schema Mapping")
                    .stepDescription("Setup the database server, define tables, keys, and indexes. Initialize backend folders, configure JPA datasource properties, and create entity mapping models.")
                    .status("Pending")
                    .build());

            // Backend Development Weeks
            for (int w = 3; w <= backendEndWeek; w++) {
                int part = w - 2;
                generatedSteps.add(Roadmap.builder()
                        .project(project)
                        .weekNumber(w)
                        .stepTitle("Backend API & Business Logic - Part " + part)
                        .stepDescription("Develop backend controller logic, data repositories, validation guidelines, and global error handling filters. Write unit tests for APIs. (Focus: " + techStack + ")")
                        .status("Pending")
                        .build());
            }

            // Frontend Development Weeks
            for (int w = backendEndWeek + 1; w <= frontendEndWeek; w++) {
                int part = w - backendEndWeek;
                generatedSteps.add(Roadmap.builder()
                        .project(project)
                        .weekNumber(w)
                        .stepTitle("Frontend Views & Component Engineering - Part " + part)
                        .stepDescription("Code dynamic page templates, tables, navigation nodes, and modals using vanilla CSS for premium design and hooks for state control.")
                        .status("Pending")
                        .build());
            }

            // Week W-1 (Integration & Validation)
            generatedSteps.add(Roadmap.builder()
                    .project(project)
                    .weekNumber(duration - 1)
                    .stepTitle("API Client Binding & State Integration")
                    .stepDescription("Bind frontend view elements to live backend REST endpoints using Axios. Handle asynchronous actions, loading states, and exception toast messages.")
                    .status("Pending")
                    .build());

            // Week W (Deployment & Release)
            generatedSteps.add(Roadmap.builder()
                    .project(project)
                    .weekNumber(duration)
                    .stepTitle("Testing, Performance Tuning & Deployment")
                    .stepDescription("Verify validation rules under load. Squash bugs, optimize assets, compile production build files, and deploy live online.")
                    .status("Pending")
                    .build());
        }

        List<Roadmap> savedSteps = roadmapRepository.saveAll(generatedSteps);
        project.getRoadmaps().clear();
        project.getRoadmaps().addAll(savedSteps);
        projectRepository.save(project);

        return savedSteps.stream()
                .map(this::mapToResponseDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<RoadmapResponseDTO> getRoadmapByProject(Long projectId) {
        if (!projectRepository.existsById(projectId)) {
            throw new ResourceNotFoundException("Project not found with id: " + projectId);
        }
        return roadmapRepository.findByProjectIdOrderByWeekNumberAsc(projectId)
                .stream()
                .map(this::mapToResponseDTO)
                .collect(Collectors.toList());
    }

    @Override
    public RoadmapResponseDTO updateRoadmapStatus(Long id, String status) {
        Roadmap step = roadmapRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Roadmap step not found with id: " + id));

        step.setStatus(status);
        Roadmap updated = roadmapRepository.save(step);
        return mapToResponseDTO(updated);
    }

    @Override
    public RoadmapResponseDTO addCustomStep(Long projectId, RoadmapRequestDTO request) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + projectId));

        Roadmap step = Roadmap.builder()
                .project(project)
                .stepTitle(request.getStepTitle())
                .stepDescription(request.getStepDescription())
                .weekNumber(request.getWeekNumber())
                .status(request.getStatus())
                .build();

        Roadmap saved = roadmapRepository.save(step);
        project.getRoadmaps().add(saved);
        projectRepository.save(project);

        return mapToResponseDTO(saved);
    }

    @Override
    public void deleteRoadmapStep(Long id) {
        Roadmap step = roadmapRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Roadmap step not found with id: " + id));
        
        Project project = step.getProject();
        if (project != null) {
            project.getRoadmaps().remove(step);
            projectRepository.save(project);
        }
        
        roadmapRepository.delete(step);
    }

    private RoadmapResponseDTO mapToResponseDTO(Roadmap step) {
        return RoadmapResponseDTO.builder()
                .id(step.getId())
                .projectId(step.getProject().getId())
                .stepTitle(step.getStepTitle())
                .stepDescription(step.getStepDescription())
                .weekNumber(step.getWeekNumber())
                .status(step.getStatus())
                .createdAt(step.getCreatedAt())
                .build();
    }
}
