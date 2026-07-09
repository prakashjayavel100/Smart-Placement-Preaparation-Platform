package com.careerforge.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;
import java.util.Map;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class AnalyticsDTO {
    private Long userId;
    private Integer totalStudyHours;
    private Integer totalTopics;
    private Integer completedTopics;
    private Double completionRate;
    private Integer totalInterviews;
    private Integer successfulInterviews;
    private Double interviewSuccessRate;
    private Map<String, Double> skillsRadar;        // skill -> proficiency score
    private Map<String, Integer> categoryCompletion; // category -> count
    private List<Map<String, Object>> weeklyProgress;
    private List<Map<String, Object>> monthlyProgress;
    private List<Map<String, Object>> progressTimeline;
    private Integer currentStreak;
    private Integer longestStreak;
    private Integer totalAchievements;
    private Integer placementReadinessScore;
}
