package com.careerforge.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.*;
import java.time.LocalDateTime;

/**
 * User Entity - represents a student on the platform
 */
@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Column(nullable = false)
    private String name;

    @NotBlank
    @Column(nullable = false)
    private String college;

    @NotBlank
    @Column(nullable = false)
    private String department;

    @Email
    @NotBlank
    @Column(nullable = false, unique = true)
    private String email;

    @NotBlank
    @Column(nullable = false)
    private String password;

    @Column(name = "profile_picture")
    private String profilePicture;

    @Column(name = "graduation_year")
    private Integer graduationYear;

    @Column(name = "target_companies")
    private String targetCompanies;

    @Column(name = "linkedin_url")
    private String linkedinUrl;

    @Column(name = "github_url")
    private String githubUrl;

    @Column(name = "placement_readiness_score")
    @Builder.Default
    private Integer placementReadinessScore = 0;

    @Column(name = "daily_streak")
    @Builder.Default
    private Integer dailyStreak = 0;

    @Column(name = "total_points")
    @Builder.Default
    private Integer totalPoints = 0;

    @Column(name = "profile_completion")
    @Builder.Default
    private Integer profileCompletion = 0;

    @Column(name = "created_at")
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "last_active")
    @Builder.Default
    private LocalDateTime lastActive = LocalDateTime.now();

    @Column(name = "is_dark_mode")
    @Builder.Default
    private Boolean isDarkMode = false;
}
