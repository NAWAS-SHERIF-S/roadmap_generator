package com.roadmap.generator.dto;

import jakarta.validation.constraints.*;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RoadmapRequestDTO {

    @NotBlank(message = "Step title is required")
    @Size(max = 255, message = "Step title cannot exceed 255 characters")
    private String stepTitle;

    private String stepDescription;

    @NotNull(message = "Week number is required")
    @Min(value = 1, message = "Week number must be at least 1")
    private Integer weekNumber;

    @NotBlank(message = "Status is required")
    @Pattern(regexp = "^(Pending|In Progress|Completed)$", message = "Status must be Pending, In Progress, or Completed")
    private String status;
}
