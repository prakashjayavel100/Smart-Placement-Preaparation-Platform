package com.careerforge.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class UserDTO {
    private Long id;
    private String name;
    private String college;
    private String department;
    private String email;
    private String profilePicture;
    private Integer graduationYear;
    private String targetCompanies;
    private String linkedinUrl;
    private String githubUrl;
    private Integer placementReadinessScore;
    private Integer dailyStreak;
    private Integer totalPoints;
    private Integer profileCompletion;
    private LocalDateTime createdAt;
    private LocalDateTime lastActive;
    private Boolean isDarkMode;
}
