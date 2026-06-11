package com.roadmap.generator.controller;

import com.roadmap.generator.dto.RoadmapRequestDTO;
import com.roadmap.generator.dto.RoadmapResponseDTO;
import com.roadmap.generator.service.RoadmapService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/roadmaps")
public class RoadmapController {

    @Autowired
    private RoadmapService roadmapService;

    @PostMapping("/generate/{projectId}")
    public ResponseEntity<List<RoadmapResponseDTO>> generateRoadmap(@PathVariable Long projectId) {
        List<RoadmapResponseDTO> response = roadmapService.generateRoadmap(projectId);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @GetMapping("/project/{projectId}")
    public ResponseEntity<List<RoadmapResponseDTO>> getRoadmapByProject(@PathVariable Long projectId) {
        List<RoadmapResponseDTO> response = roadmapService.getRoadmapByProject(projectId);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/project/{projectId}")
    public ResponseEntity<RoadmapResponseDTO> addCustomStep(
            @PathVariable Long projectId,
            @Valid @RequestBody RoadmapRequestDTO request) {
        RoadmapResponseDTO response = roadmapService.addCustomStep(projectId, request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<RoadmapResponseDTO> updateRoadmapStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> requestBody) {
        String status = requestBody.get("status");
        if (status == null || status.trim().isEmpty()) {
            throw new IllegalArgumentException("Status parameter is required");
        }
        RoadmapResponseDTO response = roadmapService.updateRoadmapStatus(id, status);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRoadmapStep(@PathVariable Long id) {
        roadmapService.deleteRoadmapStep(id);
        return ResponseEntity.noContent().build();
    }
}
