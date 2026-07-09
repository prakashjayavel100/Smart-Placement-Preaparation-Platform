package com.careerforge.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class NoteDTO {
    private Long id;
    private Long userId;

    @NotBlank(message = "Title is required")
    private String title;

    private String content;
    private String category;
    private Boolean isPinned;
    private Boolean isBookmarked;
    private String color;
    private String tags;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
