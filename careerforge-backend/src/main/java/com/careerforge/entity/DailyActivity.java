package com.careerforge.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * DailyActivity Entity - tracks daily learning activity for streaks and analytics
 */
@Entity
@Table(name = "daily_activities")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DailyActivity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "activity_date", nullable = false)
    private LocalDate activityDate;

    @Column(name = "topics_studied")
    @Builder.Default
    private Integer topicsStudied = 0;

    @Column(name = "problems_solved")
    @Builder.Default
    private Integer problemsSolved = 0;

    @Column(name = "study_minutes")
    @Builder.Default
    private Integer studyMinutes = 0;

    @Column(name = "mock_interviews")
    @Builder.Default
    private Integer mockInterviews = 0;

    @Column(name = "daily_score")
    @Builder.Default
    private Integer dailyScore = 0;

    @Column(name = "notes_taken")
    @Builder.Default
    private Integer notesTaken = 0;

    @Column(name = "created_at")
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();
}
