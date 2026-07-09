package com.careerforge.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

/**
 * Interview Entity - manages mock interviews and schedules
 */
@Entity
@Table(name = "interviews")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Interview {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "company_name")
    private String companyName;

    @Column(name = "interview_type")
    private String interviewType; // Technical, HR, Behavioral, Mock

    @Column(name = "interview_date")
    private LocalDate interviewDate;

    @Column(name = "interview_time")
    private LocalTime interviewTime;

    @Column(name = "duration_minutes")
    @Builder.Default
    private Integer durationMinutes = 60;

    @Column(name = "status")
    @Builder.Default
    private String status = "Scheduled"; // Scheduled, Completed, Cancelled

    @Column(name = "result")
    private String result; // Selected, Rejected, Pending, On Hold

    @Column(name = "confidence_level")
    @Builder.Default
    private Integer confidenceLevel = 50;

    @Column(name = "notes", columnDefinition = "TEXT")
    private String notes;

    @Column(name = "hr_questions", columnDefinition = "TEXT")
    private String hrQuestions;

    @Column(name = "technical_questions", columnDefinition = "TEXT")
    private String technicalQuestions;

    @Column(name = "behavioral_questions", columnDefinition = "TEXT")
    private String behavioralQuestions;

    @Column(name = "feedback", columnDefinition = "TEXT")
    private String feedback;

    @Column(name = "round_number")
    @Builder.Default
    private Integer roundNumber = 1;

    @Column(name = "interviewer_name")
    private String interviewerName;

    @Column(name = "platform")
    private String platform; // Zoom, Teams, In-person, etc.

    @Column(name = "created_at")
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();
}
