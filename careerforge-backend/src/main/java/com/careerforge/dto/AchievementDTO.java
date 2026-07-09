package com.careerforge.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class AchievementDTO {
    private Long id;
    private Long userId;
    private String title;
    private String description;
    private String icon;
    private String category;
    private Integer pointsAwarded;
    private Boolean isUnlocked;
    private LocalDateTime unlockedAt;
    private LocalDateTime createdAt;
}
