package com.careerforge.service;

import com.careerforge.dto.AiMentorRequest;
import com.careerforge.dto.AiMentorResponse;
import com.careerforge.entity.Topic;
import com.careerforge.entity.User;
import com.careerforge.exception.ResourceNotFoundException;
import com.careerforge.repository.TopicRepository;
import com.careerforge.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

/**
 * AI Career Mentor Service — uses intelligent mock responses based on user data.
 * Designed to be replaced with real LLM API (OpenAI/Gemini) by swapping this service.
 */
@Service
@RequiredArgsConstructor
public class AiMentorService {

    private final UserRepository userRepository;
    private final TopicRepository topicRepository;

    private static final List<String> MOTIVATIONAL_QUOTES = List.of(
        "The expert in anything was once a beginner. Keep going!",
        "Success is not final, failure is not fatal: it is the courage to continue that counts.",
        "Your placement is not a destination, it's a milestone. Build skills every day.",
        "Consistency beats intensity. Show up every day.",
        "The best time to plant a tree was 20 years ago. The second best time is now.",
        "Code. Debug. Learn. Repeat. That's the journey.",
        "Every expert programmer once stared at a screen confused. You're on the right path.",
        "Placement success = Preparation + Persistence + Positive mindset."
    );

    public AiMentorResponse getMentorResponse(AiMentorRequest request) {
        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new ResourceNotFoundException("User", request.getUserId()));

        List<Topic> topics = topicRepository.findByUserId(request.getUserId());
        String type = request.getRequestType() != null ? request.getRequestType().toUpperCase() : "MOTIVATION";

        return switch (type) {
            case "DAILY_PLAN"   -> buildDailyPlan(user, topics);
            case "NEXT_TOPIC"   -> buildNextTopicSuggestion(user, topics);
            case "READINESS"    -> buildReadinessPrediction(user, topics);
            case "WEAK_AREAS"   -> buildWeakAreaAnalysis(user, topics);
            case "ROADMAP"      -> buildPersonalizedRoadmap(user, topics);
            case "CAREER_INSIGHTS" -> buildCareerInsights(user, topics);
            default             -> buildMotivation(user);
        };
    }

    private AiMentorResponse buildDailyPlan(User user, List<Topic> topics) {
        List<Topic> pending = topics.stream()
                .filter(t -> !Boolean.TRUE.equals(t.getIsCompleted()))
                .sorted(Comparator.comparing(t -> t.getProgressPercent() == null ? 0 : -t.getProgressPercent()))
                .limit(4).collect(Collectors.toList());

        List<AiMentorResponse.PlanItem> plan = new ArrayList<>();
        plan.add(buildPlanItem("08:00 - 09:30", "🔥 DSA Practice: Solve 2 problems on " +
                (pending.isEmpty() ? "Arrays" : pending.get(0).getName())));
        plan.add(buildPlanItem("09:30 - 10:00", "☕ Short Break + Review yesterday's notes"));
        plan.add(buildPlanItem("10:00 - 11:30", "📚 Core Subject: " +
                (pending.size() > 1 ? pending.get(1).getName() : "System Design Basics")));
        plan.add(buildPlanItem("11:30 - 12:00", "📝 Mock Aptitude: 15 questions"));
        plan.add(buildPlanItem("14:00 - 15:00", "🎤 HR Question Practice: Tell me about yourself + 5 behavioral Qs"));
        plan.add(buildPlanItem("15:00 - 16:30", "💻 Project/Code Review: Refactor one module"));
        plan.add(buildPlanItem("16:30 - 17:00", "📓 Daily Notes: Document what you learned today"));

        return AiMentorResponse.builder()
                .requestType("DAILY_PLAN")
                .headline("Your Personalized Study Plan for Today")
                .message("Based on your progress (" + user.getPlacementReadinessScore() + "% readiness), " +
                         "I've crafted a balanced 8-hour plan that targets your weak areas while reinforcing strengths.")
                .dailyPlan(plan)
                .motivationalQuote(randomQuote())
                .build();
    }

    private AiMentorResponse buildNextTopicSuggestion(User user, List<Topic> topics) {
        // Find highest priority, lowest progress incomplete topic
        Optional<Topic> next = topics.stream()
                .filter(t -> !Boolean.TRUE.equals(t.getIsCompleted()))
                .min(Comparator.comparing(t -> t.getProgressPercent() == null ? 0 : t.getProgressPercent()));

        String topicName = next.map(Topic::getName).orElse("Dynamic Programming");
        String category  = next.map(t -> t.getCategory() != null ? t.getCategory() : "DSA").orElse("DSA");
        int progress     = next.map(t -> t.getProgressPercent() != null ? t.getProgressPercent() : 0).orElse(0);

        return AiMentorResponse.builder()
                .requestType("NEXT_TOPIC")
                .headline("Your Next Recommended Topic")
                .message("Focus on **" + topicName + "** (" + category + ") next. You're at " + progress +
                         "% completion. This topic has high placement weight and directly impacts your readiness score.")
                .nextRecommendedTopic(topicName)
                .suggestions(List.of(
                    "Start with fundamentals — watch one YouTube tutorial",
                    "Solve 5 easy problems before jumping to medium",
                    "Create flashcards for key concepts",
                    "Time yourself — aim for optimal solutions",
                    "Review similar patterns from past solved problems"
                ))
                .motivationalQuote(randomQuote())
                .build();
    }

    private AiMentorResponse buildReadinessPrediction(User user, List<Topic> topics) {
        long completed = topics.stream().filter(t -> Boolean.TRUE.equals(t.getIsCompleted())).count();
        double completion = topics.isEmpty() ? 0 : (completed * 100.0 / topics.size());
        int predicted = (int) Math.min(95, user.getPlacementReadinessScore() + (completion * 0.2) + (user.getDailyStreak() * 0.5));

        return AiMentorResponse.builder()
                .requestType("READINESS")
                .headline("Your Placement Readiness Prediction")
                .message("Based on your current trajectory, you're projected to reach **" + predicted +
                         "% readiness** in the next 3 weeks if you maintain your current pace of study. " +
                         "Your " + user.getDailyStreak() + "-day streak is a strong positive signal!")
                .predictedReadinessScore(predicted)
                .suggestions(List.of(
                    "Complete remaining DSA topics to boost score by ~8%",
                    "Schedule 2 more mock interviews this week",
                    "Update resume to score 85+ for maximum impact",
                    "Practice 10 aptitude questions daily",
                    "Revise HR questions — confidence boosts success rate"
                ))
                .motivationalQuote(randomQuote())
                .build();
    }

    private AiMentorResponse buildWeakAreaAnalysis(User user, List<Topic> topics) {
        List<String> weak = topics.stream()
                .filter(t -> t.getProgressPercent() != null && t.getProgressPercent() < 50)
                .map(Topic::getName).collect(Collectors.toList());

        List<String> strong = topics.stream()
                .filter(t -> t.getProgressPercent() != null && t.getProgressPercent() >= 80)
                .map(Topic::getName).collect(Collectors.toList());

        if (weak.isEmpty()) weak = List.of("System Design", "Dynamic Programming", "Behavioral Questions");
        if (strong.isEmpty()) strong = List.of("SQL", "OOP Concepts");

        return AiMentorResponse.builder()
                .requestType("WEAK_AREAS")
                .headline("Weak Area Detection & Improvement Plan")
                .message("I've analyzed your progress across all topics. Here are areas needing focused attention:")
                .weakAreas(weak)
                .strongAreas(strong)
                .suggestions(List.of(
                    "Dedicate 1 hour daily to your weakest topic",
                    "Use spaced repetition for concepts you keep forgetting",
                    "Build a small project combining your weak areas",
                    "Join a study group or find an accountability partner",
                    "Take a mock test every weekend to measure improvement"
                ))
                .motivationalQuote(randomQuote())
                .build();
    }

    private AiMentorResponse buildPersonalizedRoadmap(User user, List<Topic> topics) {
        return AiMentorResponse.builder()
                .requestType("ROADMAP")
                .headline("Your 8-Week Placement Preparation Roadmap")
                .message("Here's a structured 8-week plan designed for your profile at " +
                         user.getCollege() + " targeting: " + user.getTargetCompanies())
                .roadmapSteps(List.of(
                    "Week 1-2: Solidify DSA foundations (Arrays, LinkedList, Stack, Queue)",
                    "Week 3-4: Advanced DSA (Trees, Graphs, Heaps, Dynamic Programming)",
                    "Week 5: Core subjects (" + user.getDepartment() + " specific topics)",
                    "Week 6: Mock interviews — 3 technical + 2 HR sessions",
                    "Week 7: System design basics + resume polish to 90+ score",
                    "Week 8: Full mock tests, aptitude sprint, final HR prep",
                    "Ongoing: 30 min aptitude daily, 1 coding problem minimum",
                    "Final Week: Rest, review notes, confidence building"
                ))
                .suggestions(List.of(
                    "Track progress weekly — adjust plan if falling behind",
                    "Target companies early — tailor prep to their patterns",
                    "Build 2 strong projects to showcase in interviews",
                    "Network on LinkedIn — connect with alumni at target companies"
                ))
                .motivationalQuote(randomQuote())
                .build();
    }

    private AiMentorResponse buildCareerInsights(User user, List<Topic> topics) {
        return AiMentorResponse.builder()
                .requestType("CAREER_INSIGHTS")
                .headline("Career Insights & Industry Trends")
                .message("Top companies in 2025 are heavily focusing on these skills for campus placements:")
                .suggestions(List.of(
                    "🔥 AI/ML awareness is now expected even for SDE roles",
                    "📊 System Design skills differentiate top candidates",
                    "☁️ Cloud basics (AWS/Azure) are increasingly tested",
                    "🧪 Testing fundamentals matter more than ever",
                    "🤝 Soft skills account for 40% of final selection decisions",
                    "💡 Open source contributions significantly boost profiles",
                    "📱 Full-stack skills preferred over single-stack expertise",
                    "🔐 Security awareness is a differentiator for backend roles"
                ))
                .roadmapSteps(List.of(
                    "Google: Focus on Algorithms, Scalability, Problem Solving (LeetCode Hard)",
                    "Microsoft: OOP, Design Patterns, Behavioral (STAR method)",
                    "Amazon: Leadership Principles + DSA + System Design",
                    "Startups: Full-stack projects + communication + adaptability",
                    "Product companies: SQL, Analytics, Business sense + Tech"
                ))
                .motivationalQuote(randomQuote())
                .build();
    }

    private AiMentorResponse buildMotivation(User user) {
        return AiMentorResponse.builder()
                .requestType("MOTIVATION")
                .headline("Daily Motivation from Your AI Mentor")
                .message("Hey " + user.getName() + "! You've been on a " + user.getDailyStreak() +
                         "-day streak. That's incredible consistency! Keep pushing — your placement goal is within reach.")
                .motivationalQuote(randomQuote())
                .suggestions(List.of(
                    "Log your study session today to maintain the streak",
                    "Celebrate small wins — every topic completed counts",
                    "Share your progress with friends for accountability",
                    "Remember why you started — your goals are worth it!"
                ))
                .build();
    }

    private String randomQuote() {
        return MOTIVATIONAL_QUOTES.get(new Random().nextInt(MOTIVATIONAL_QUOTES.size()));
    }

    private AiMentorResponse.PlanItem buildPlanItem(String time, String activity) {
        return AiMentorResponse.PlanItem.builder().key(time).value(activity).build();
    }
}
