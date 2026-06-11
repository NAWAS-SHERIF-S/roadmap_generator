package com.roadmap.generator.dto;

import jakarta.validation.constraints.*;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProjectRequestDTO {

    @NotBlank(message = "Project name is required")
    @Size(max = 255, message = "Project name cannot exceed 255 characters")
    private String projectName;

    @NotBlank(message = "Domain is required")
    @Size(max = 100, message = "Domain cannot exceed 100 characters")
    private String domain;

    @NotBlank(message = "Technology stack is required")
    @Size(max = 255, message = "Technology stack cannot exceed 255 characters")
    private String techStack;

    @NotBlank(message = "Difficulty level is required")
    @Pattern(regexp = "^(Beginner|Intermediate|Advanced)$", message = "Difficulty level must be Beginner, Intermediate, or Advanced")
    private String difficulty;

    @NotNull(message = "Duration is required")
    @Min(value = 1, message = "Duration must be at least 1 week")
    private Integer durationWeeks;
}
