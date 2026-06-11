package com.roadmap.generator.dto;

import lombok.*;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProjectResponseDTO {
    private Long id;
    private String projectName;
    private String domain;
    private String techStack;
    private String difficulty;
    private Integer durationWeeks;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private boolean hasRoadmap;
}
