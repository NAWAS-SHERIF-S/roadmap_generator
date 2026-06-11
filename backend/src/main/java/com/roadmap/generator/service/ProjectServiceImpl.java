package com.roadmap.generator.service;

import com.roadmap.generator.dto.ProjectRequestDTO;
import com.roadmap.generator.dto.ProjectResponseDTO;
import com.roadmap.generator.entity.Project;
import com.roadmap.generator.exception.DuplicateProjectException;
import com.roadmap.generator.exception.ResourceNotFoundException;
import com.roadmap.generator.repository.ProjectRepository;
import com.roadmap.generator.repository.RoadmapRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@Transactional
public class ProjectServiceImpl implements ProjectService {

    @Autowired
    private ProjectRepository projectRepository;

    @Autowired
    private RoadmapRepository roadmapRepository;

    @Override
    public ProjectResponseDTO createProject(ProjectRequestDTO request) {
        if (projectRepository.existsByProjectName(request.getProjectName())) {
            throw new DuplicateProjectException("Project with name '" + request.getProjectName() + "' already exists.");
        }
        Project project = Project.builder()
                .projectName(request.getProjectName())
                .domain(request.getDomain())
                .techStack(request.getTechStack())
                .difficulty(request.getDifficulty())
                .durationWeeks(request.getDurationWeeks())
                .build();
        Project saved = projectRepository.save(project);
        return mapToResponseDTO(saved);
    }

    @Override
    public Page<ProjectResponseDTO> getAllProjects(String search, String domain, Pageable pageable) {
        Page<Project> projects = projectRepository.searchProjects(search, domain, pageable);
        return projects.map(this::mapToResponseDTO);
    }

    @Override
    public ProjectResponseDTO getProjectById(Long id) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + id));
        return mapToResponseDTO(project);
    }

    @Override
    public ProjectResponseDTO updateProject(Long id, ProjectRequestDTO request) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + id));
        
        if (projectRepository.existsByProjectNameAndIdNot(request.getProjectName(), id)) {
            throw new DuplicateProjectException("Project with name '" + request.getProjectName() + "' already exists.");
        }

        project.setProjectName(request.getProjectName());
        project.setDomain(request.getDomain());
        project.setTechStack(request.getTechStack());
        project.setDifficulty(request.getDifficulty());
        project.setDurationWeeks(request.getDurationWeeks());

        Project updated = projectRepository.save(project);
        return mapToResponseDTO(updated);
    }

    @Override
    public void deleteProject(Long id) {
        if (!projectRepository.existsById(id)) {
            throw new ResourceNotFoundException("Project not found with id: " + id);
        }
        projectRepository.deleteById(id);
    }

    @Override
    public Map<String, Object> getDashboardStats() {
        Map<String, Object> stats = new HashMap<>();
        
        stats.put("totalProjects", projectRepository.count());
        stats.put("totalRoadmaps", projectRepository.countProjectsWithRoadmaps());
        stats.put("completedRoadmaps", projectRepository.countCompletedRoadmaps());
        stats.put("pendingSteps", roadmapRepository.countByStatus("Pending"));
        stats.put("inProgressSteps", roadmapRepository.countByStatus("In Progress"));

        // Get 5 most recently created projects
        Pageable topFive = PageRequest.of(0, 5, Sort.by(Sort.Direction.DESC, "createdAt"));
        List<ProjectResponseDTO> recentProjects = projectRepository.findAll(topFive)
                .stream()
                .map(this::mapToResponseDTO)
                .collect(Collectors.toList());
        stats.put("recentProjects", recentProjects);

        return stats;
    }

    private ProjectResponseDTO mapToResponseDTO(Project project) {
        return ProjectResponseDTO.builder()
                .id(project.getId())
                .projectName(project.getProjectName())
                .domain(project.getDomain())
                .techStack(project.getTechStack())
                .difficulty(project.getDifficulty())
                .durationWeeks(project.getDurationWeeks())
                .createdAt(project.getCreatedAt())
                .updatedAt(project.getUpdatedAt())
                .hasRoadmap(project.getRoadmaps() != null && !project.getRoadmaps().isEmpty())
                .build();
    }
}
