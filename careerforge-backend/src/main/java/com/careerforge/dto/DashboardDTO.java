package com.careerforge.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;
import java.util.Map;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class DashboardDTO {
    private UserDTO user;
    private Integer placementReadinessScore;
    private Integer profileCompletion;
    private Integer dailyStreak;
    private Integer totalPoints;
    private Integer totalTopics;
    private Integer completedTopics;
    private Double overallProgress;
    private Integer upcomingInterviews;
    private String resumeStatus;
    private Integer resumeScore;
    private Map<String, Double> categoryProgress;   // DSA -> 65%, Java -> 80%, etc.
    private List<String> recentActivities;
    private List<String> todayGoals;
    private List<InterviewDTO> nextInterviews;
    private List<AchievementDTO> recentAchievements;
    private List<Map<String, Object>> weeklyProgress;  // chart data
}
