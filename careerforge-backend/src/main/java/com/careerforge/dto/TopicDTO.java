package com.careerforge.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class TopicDTO {
    private Long id;
    private Long userId;

    @NotBlank(message = "Topic name is required")
    private String name;

    private String category;
    private String difficulty;
    private String priority;
    private Integer progressPercent;
    private Integer totalSubtopics;
    private Integer completedSubtopics;
    private Boolean isCompleted;
    private LocalDate estimatedCompletionDate;
    private LocalDate actualCompletionDate;
    private Double studyHours;
    private String notes;
    private String resourceUrl;
    private Boolean isBookmarked;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
