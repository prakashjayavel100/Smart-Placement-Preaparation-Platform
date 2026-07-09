package com.careerforge.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

/**
 * Resume Entity - manages student resume versions and scores
 */
@Entity
@Table(name = "resumes")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Resume {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "file_name")
    private String fileName;

    @Column(name = "file_url")
    private String fileUrl;

    @Column(name = "version_number")
    @Builder.Default
    private Integer versionNumber = 1;

    @Column(name = "resume_score")
    @Builder.Default
    private Integer resumeScore = 0;

    @Column(name = "has_projects")
    @Builder.Default
    private Boolean hasProjects = false;

    @Column(name = "has_skills")
    @Builder.Default
    private Boolean hasSkills = false;

    @Column(name = "has_certifications")
    @Builder.Default
    private Boolean hasCertifications = false;

    @Column(name = "has_achievements")
    @Builder.Default
    private Boolean hasAchievements = false;

    @Column(name = "has_summary")
    @Builder.Default
    private Boolean hasSummary = false;

    @Column(name = "has_experience")
    @Builder.Default
    private Boolean hasExperience = false;

    @Column(name = "has_education")
    @Builder.Default
    private Boolean hasEducation = false;

    @Column(name = "has_contact")
    @Builder.Default
    private Boolean hasContact = false;

    @Column(name = "missing_sections", columnDefinition = "TEXT")
    private String missingSections;

    @Column(name = "feedback", columnDefinition = "TEXT")
    private String feedback;

    @Column(name = "is_active")
    @Builder.Default
    private Boolean isActive = true;

    @Column(name = "uploaded_at")
    @Builder.Default
    private LocalDateTime uploadedAt = LocalDateTime.now();
}
