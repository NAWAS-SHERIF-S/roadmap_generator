package com.roadmap.generator.dto;

import lombok.*;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RoadmapResponseDTO {
    private Long id;
    private Long projectId;
    private String stepTitle;
    private String stepDescription;
    private Integer weekNumber;
    private String status;
    private LocalDateTime createdAt;
}
