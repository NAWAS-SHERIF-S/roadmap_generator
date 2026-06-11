package com.roadmap.generator.service;

import com.roadmap.generator.dto.RoadmapRequestDTO;
import com.roadmap.generator.dto.RoadmapResponseDTO;

import java.util.List;

public interface RoadmapService {
    List<RoadmapResponseDTO> generateRoadmap(Long projectId);
    List<RoadmapResponseDTO> getRoadmapByProject(Long projectId);
    RoadmapResponseDTO updateRoadmapStatus(Long id, String status);
    RoadmapResponseDTO addCustomStep(Long projectId, RoadmapRequestDTO request);
    void deleteRoadmapStep(Long id);
}
