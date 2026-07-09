package com.careerforge.service;

import com.careerforge.dto.AnalyticsDTO;
import com.careerforge.entity.DailyActivity;
import com.careerforge.exception.ResourceNotFoundException;
import com.careerforge.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.TextStyle;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AnalyticsService {

    private final UserRepository userRepository;
    private final TopicRepository topicRepository;
    private final InterviewRepository interviewRepository;
    private final AchievementRepository achievementRepository;
    private final DailyActivityRepository dailyActivityRepository;

    public AnalyticsDTO getAnalytics(Long userId) {
        var user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", userId));

        long total     = topicRepository.countByUserId(userId);
        long completed = topicRepository.countCompletedByUserId(userId);
        double completionRate = total > 0 ? (completed * 100.0 / total) : 0;

        long totalInterviews = interviewRepository.countByUserIdAndStatus(userId, "Completed")
                + interviewRepository.countByUserIdAndStatus(userId, "Scheduled");
        long successful = interviewRepository.countByUserIdAndStatus(userId, "Selected");
        double interviewSuccess = totalInterviews > 0 ? (successful * 100.0 / totalInterviews) : 0;

        // Skills radar
        Map<String, Double> skillsRadar = new LinkedHashMap<>();
        topicRepository.avgProgressByCategory(userId)
                .forEach(row -> skillsRadar.put((String) row[0], (Double) row[1]));

        // Category completion count
        Map<String, Integer> categoryCompletion = new LinkedHashMap<>();
        topicRepository.findByUserId(userId).stream()
                .filter(t -> Boolean.TRUE.equals(t.getIsCompleted()))
                .forEach(t -> categoryCompletion.merge(t.getCategory(), 1, Integer::sum));

        // Total study hours from topics
        int totalStudyHours = (int) topicRepository.findByUserId(userId)
                .stream().mapToDouble(t -> t.getStudyHours() != null ? t.getStudyHours() : 0).sum();

        // Weekly progress (last 7 days)
        List<Map<String, Object>> weeklyProgress = buildWeeklyProgress(userId, 7);

        // Monthly progress (last 30 days, grouped by week)
        List<Map<String, Object>> monthlyProgress = buildMonthlyProgress(userId);

        // Progress timeline
        List<Map<String, Object>> timeline = buildTimeline(userId);

        long achievementsUnlocked = achievementRepository.countByUserIdAndIsUnlocked(userId, true);

        return AnalyticsDTO.builder()
                .userId(userId)
                .totalStudyHours(totalStudyHours)
                .totalTopics((int) total)
                .completedTopics((int) completed)
                .completionRate(Math.round(completionRate * 10.0) / 10.0)
                .totalInterviews((int) totalInterviews)
                .successfulInterviews((int) successful)
                .interviewSuccessRate(Math.round(interviewSuccess * 10.0) / 10.0)
                .skillsRadar(skillsRadar)
                .categoryCompletion(categoryCompletion)
                .weeklyProgress(weeklyProgress)
                .monthlyProgress(monthlyProgress)
                .progressTimeline(timeline)
                .currentStreak(user.getDailyStreak())
                .longestStreak(user.getDailyStreak()) // simplified for MVP
                .totalAchievements((int) achievementsUnlocked)
                .placementReadinessScore(user.getPlacementReadinessScore())
                .build();
    }

    private List<Map<String, Object>> buildWeeklyProgress(Long userId, int days) {
        List<Map<String, Object>> result = new ArrayList<>();
        for (int i = days - 1; i >= 0; i--) {
            LocalDate date = LocalDate.now().minusDays(i);
            String day = date.getDayOfWeek().getDisplayName(TextStyle.SHORT, Locale.ENGLISH);
            Optional<DailyActivity> act = dailyActivityRepository.findByUserIdAndActivityDate(userId, date);
            Map<String, Object> pt = new LinkedHashMap<>();
            pt.put("day", day);
            pt.put("date", date.toString());
            pt.put("score", act.map(DailyActivity::getDailyScore).orElse(0));
            pt.put("topics", act.map(DailyActivity::getTopicsStudied).orElse(0));
            pt.put("minutes", act.map(DailyActivity::getStudyMinutes).orElse(0));
            result.add(pt);
        }
        return result;
    }

    private List<Map<String, Object>> buildMonthlyProgress(Long userId) {
        List<Map<String, Object>> result = new ArrayList<>();
        String[] weeks = {"Week 1", "Week 2", "Week 3", "Week 4"};
        int[] offsets = {28, 21, 14, 7};
        for (int w = 0; w < 4; w++) {
            LocalDate start = LocalDate.now().minusDays(offsets[w]);
            List<DailyActivity> acts = dailyActivityRepository.findByUserIdAndDateRange(userId, start)
                    .stream().limit(7).collect(Collectors.toList());
            int avg = acts.isEmpty() ? 0 : (int) acts.stream().mapToInt(DailyActivity::getDailyScore).average().orElse(0);
            Map<String, Object> pt = new LinkedHashMap<>();
            pt.put("week", weeks[w]);
            pt.put("avgScore", avg);
            pt.put("totalTopics", acts.stream().mapToInt(DailyActivity::getTopicsStudied).sum());
            result.add(pt);
        }
        return result;
    }

    private List<Map<String, Object>> buildTimeline(Long userId) {
        List<Map<String, Object>> result = new ArrayList<>();
        var activities = dailyActivityRepository.findByUserIdOrderByActivityDateDesc(userId);
        activities.stream().limit(10).forEach(a -> {
            Map<String, Object> pt = new LinkedHashMap<>();
            pt.put("date", a.getActivityDate().toString());
            pt.put("score", a.getDailyScore());
            pt.put("topics", a.getTopicsStudied());
            result.add(pt);
        });
        Collections.reverse(result);
        return result;
    }
}
