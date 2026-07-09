package com.careerforge.service;

import com.careerforge.dto.*;
import com.careerforge.entity.DailyActivity;
import com.careerforge.exception.ResourceNotFoundException;
import com.careerforge.repository.*;
import com.careerforge.util.MapperUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.TextStyle;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final UserRepository userRepository;
    private final TopicRepository topicRepository;
    private final ResumeRepository resumeRepository;
    private final InterviewRepository interviewRepository;
    private final AchievementRepository achievementRepository;
    private final DailyActivityRepository dailyActivityRepository;

    public DashboardDTO getDashboard(Long userId) {
        var user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", userId));

        long total     = topicRepository.countByUserId(userId);
        long completed = topicRepository.countCompletedByUserId(userId);
        double overallProgress = total > 0 ? (completed * 100.0 / total) : 0;

        // Category progress map
        Map<String, Double> categoryProgress = new LinkedHashMap<>();
        topicRepository.avgProgressByCategory(userId)
                .forEach(row -> categoryProgress.put((String) row[0], Math.round((Double) row[1] * 10.0) / 10.0));

        // Resume status
        String resumeStatus = "Not Uploaded";
        int resumeScore = 0;
        var activeResume = resumeRepository.findByUserIdAndIsActive(userId, true);
        if (activeResume.isPresent()) {
            resumeStatus = activeResume.get().getResumeScore() >= 70 ? "Strong" :
                           activeResume.get().getResumeScore() >= 50 ? "Needs Improvement" : "Weak";
            resumeScore = activeResume.get().getResumeScore();
        }

        // Upcoming interviews
        var upcoming = interviewRepository.findByUserIdAndInterviewDateAfterOrderByInterviewDateAsc(
                userId, LocalDate.now().minusDays(1));
        List<InterviewDTO> nextInterviews = upcoming.stream()
                .limit(3).map(MapperUtil::toInterviewDTO).collect(Collectors.toList());

        // Recent achievements
        List<AchievementDTO> recentAchievements = achievementRepository.findByUserIdAndIsUnlocked(userId, true)
                .stream().sorted(Comparator.comparing(a -> a.getUnlockedAt() == null ?
                        a.getCreatedAt() : a.getUnlockedAt(), Comparator.reverseOrder()))
                .limit(3).map(MapperUtil::toAchievementDTO).collect(Collectors.toList());

        // Weekly progress chart (last 7 days)
        List<Map<String, Object>> weeklyProgress = buildWeeklyProgress(userId);

        // Today's goals
        List<String> todayGoals = List.of(
                "Complete 2 DSA problems",
                "Review Spring Boot annotations",
                "Practice 5 HR questions",
                "Update resume checklist"
        );

        // Recent activities
        List<String> recentActivities = buildRecentActivities(userId);

        return DashboardDTO.builder()
                .user(MapperUtil.toUserDTO(user))
                .placementReadinessScore(user.getPlacementReadinessScore())
                .profileCompletion(user.getProfileCompletion())
                .dailyStreak(user.getDailyStreak())
                .totalPoints(user.getTotalPoints())
                .totalTopics((int) total)
                .completedTopics((int) completed)
                .overallProgress(Math.round(overallProgress * 10.0) / 10.0)
                .upcomingInterviews(upcoming.size())
                .resumeStatus(resumeStatus)
                .resumeScore(resumeScore)
                .categoryProgress(categoryProgress)
                .recentActivities(recentActivities)
                .todayGoals(todayGoals)
                .nextInterviews(nextInterviews)
                .recentAchievements(recentAchievements)
                .weeklyProgress(weeklyProgress)
                .build();
    }

    private List<Map<String, Object>> buildWeeklyProgress(Long userId) {
        List<Map<String, Object>> result = new ArrayList<>();
        for (int i = 6; i >= 0; i--) {
            LocalDate date = LocalDate.now().minusDays(i);
            String dayName = date.getDayOfWeek().getDisplayName(TextStyle.SHORT, Locale.ENGLISH);
            Optional<DailyActivity> activity = dailyActivityRepository.findByUserIdAndActivityDate(userId, date);
            Map<String, Object> point = new LinkedHashMap<>();
            point.put("day", dayName);
            point.put("date", date.toString());
            point.put("score", activity.map(DailyActivity::getDailyScore).orElse(0));
            point.put("topics", activity.map(DailyActivity::getTopicsStudied).orElse(0));
            point.put("minutes", activity.map(DailyActivity::getStudyMinutes).orElse(0));
            result.add(point);
        }
        return result;
    }

    private List<String> buildRecentActivities(Long userId) {
        List<String> activities = new ArrayList<>();
        var topics = topicRepository.findByUserId(userId);
        topics.stream().filter(t -> Boolean.TRUE.equals(t.getIsCompleted()))
                .sorted(Comparator.comparing(t -> t.getUpdatedAt() == null ? t.getCreatedAt() : t.getUpdatedAt(), Comparator.reverseOrder()))
                .limit(2)
                .forEach(t -> activities.add("Completed topic: " + t.getName()));
        var interviews = interviewRepository.findByUserIdAndStatus(userId, "Completed");
        interviews.stream().limit(2)
                .forEach(i -> activities.add("Completed mock interview with " + i.getCompanyName()));
        activities.add("Updated preparation progress");
        activities.add("Earned daily streak bonus");
        return activities.stream().limit(5).collect(Collectors.toList());
    }
}
