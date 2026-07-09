package com.careerforge.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class InterviewDTO {
    private Long id;
    private Long userId;
    private String companyName;
    private String interviewType;
    private LocalDate interviewDate;
    private LocalTime interviewTime;
    private Integer durationMinutes;
    private String status;
    private String result;
    private Integer confidenceLevel;
    private String notes;
    private String hrQuestions;
    private String technicalQuestions;
    private String behavioralQuestions;
    private String feedback;
    private Integer roundNumber;
    private String interviewerName;
    private String platform;
    private LocalDateTime createdAt;
}
