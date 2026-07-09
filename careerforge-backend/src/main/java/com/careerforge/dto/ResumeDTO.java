package com.careerforge.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ResumeDTO {
    private Long id;
    private Long userId;
    private String fileName;
    private String fileUrl;
    private Integer versionNumber;
    private Integer resumeScore;
    private Boolean hasProjects;
    private Boolean hasSkills;
    private Boolean hasCertifications;
    private Boolean hasAchievements;
    private Boolean hasSummary;
    private Boolean hasExperience;
    private Boolean hasEducation;
    private Boolean hasContact;
    private String missingSections;
    private String feedback;
    private Boolean isActive;
    private LocalDateTime uploadedAt;
}
