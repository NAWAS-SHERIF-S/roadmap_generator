package com.roadmap.generator.service;

import com.roadmap.generator.dto.ProjectRequestDTO;
import com.roadmap.generator.dto.ProjectResponseDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.Map;

public interface ProjectService {
    ProjectResponseDTO createProject(ProjectRequestDTO request);
    Page<ProjectResponseDTO> getAllProjects(String search, String domain, Pageable pageable);
    ProjectResponseDTO getProjectById(Long id);
    ProjectResponseDTO updateProject(Long id, ProjectRequestDTO request);
    void deleteProject(Long id);
    Map<String, Object> getDashboardStats();
}
