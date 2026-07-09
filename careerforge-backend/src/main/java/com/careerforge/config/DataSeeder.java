package com.careerforge.config;

import com.careerforge.entity.*;
import com.careerforge.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

/**
 * Seeds the H2 database with realistic demo data on startup
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final TopicRepository topicRepository;
    private final ResumeRepository resumeRepository;
    private final InterviewRepository interviewRepository;
    private final NoteRepository noteRepository;
    private final AchievementRepository achievementRepository;
    private final DailyActivityRepository dailyActivityRepository;

    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) return; // skip if already seeded

        log.info("Seeding demo data...");

        // --- Demo User ---
        User user = userRepository.save(User.builder()
                .name("Arjun Sharma")
                .college("IIT Bombay")
                .department("Computer Science")
                .email("arjun@demo.com")
                .password("password123")
                .graduationYear(2025)
                .targetCompanies("Google, Microsoft, Amazon, Flipkart")
                .linkedinUrl("https://linkedin.com/in/arjunsharma")
                .githubUrl("https://github.com/arjunsharma")
                .placementReadinessScore(72)
                .dailyStreak(14)
                .totalPoints(1850)
                .profileCompletion(85)
                .build());

        // --- Topics ---
        List<Topic> topics = List.of(
            Topic.builder().user(user).name("Arrays & Strings").category("DSA").difficulty("Intermediate").priority("High").progressPercent(85).totalSubtopics(10).completedSubtopics(9).studyHours(12.5).build(),
            Topic.builder().user(user).name("Trees & Graphs").category("DSA").difficulty("Advanced").priority("High").progressPercent(60).totalSubtopics(12).completedSubtopics(7).studyHours(8.0).build(),
            Topic.builder().user(user).name("Dynamic Programming").category("DSA").difficulty("Advanced").priority("High").progressPercent(40).totalSubtopics(15).completedSubtopics(6).studyHours(6.5).build(),
            Topic.builder().user(user).name("OOP Concepts").category("Java").difficulty("Intermediate").priority("Medium").progressPercent(90).totalSubtopics(8).completedSubtopics(7).isCompleted(false).studyHours(10.0).build(),
            Topic.builder().user(user).name("Collections Framework").category("Java").difficulty("Intermediate").priority("High").progressPercent(75).totalSubtopics(10).completedSubtopics(8).studyHours(7.5).build(),
            Topic.builder().user(user).name("Spring Boot Basics").category("Spring Boot").difficulty("Intermediate").priority("High").progressPercent(65).totalSubtopics(12).completedSubtopics(8).studyHours(9.0).build(),
            Topic.builder().user(user).name("React Hooks").category("React").difficulty("Intermediate").priority("Medium").progressPercent(80).totalSubtopics(8).completedSubtopics(6).studyHours(6.0).build(),
            Topic.builder().user(user).name("SQL Queries").category("SQL").difficulty("Beginner").priority("Medium").progressPercent(95).totalSubtopics(10).completedSubtopics(10).isCompleted(true).studyHours(5.0).build(),
            Topic.builder().user(user).name("Quantitative Aptitude").category("Aptitude").difficulty("Intermediate").priority("High").progressPercent(55).totalSubtopics(20).completedSubtopics(11).studyHours(8.0).build(),
            Topic.builder().user(user).name("Logical Reasoning").category("Reasoning").difficulty("Intermediate").priority("Medium").progressPercent(70).totalSubtopics(15).completedSubtopics(10).studyHours(6.5).build(),
            Topic.builder().user(user).name("Python Basics").category("Python").difficulty("Beginner").priority("Low").progressPercent(100).totalSubtopics(8).completedSubtopics(8).isCompleted(true).studyHours(4.0).build(),
            Topic.builder().user(user).name("HR Questions").category("HR").difficulty("Beginner").priority("High").progressPercent(50).totalSubtopics(20).completedSubtopics(10).studyHours(3.5).build(),
            Topic.builder().user(user).name("System Design Basics").category("DSA").difficulty("Advanced").priority("High").progressPercent(30).totalSubtopics(10).completedSubtopics(3).studyHours(4.0).build(),
            Topic.builder().user(user).name("Communication Skills").category("Communication").difficulty("Beginner").priority("Medium").progressPercent(60).totalSubtopics(5).completedSubtopics(3).studyHours(2.5).build()
        );
        topicRepository.saveAll(topics);

        // --- Resume ---
        resumeRepository.save(Resume.builder()
                .user(user).fileName("Arjun_Sharma_Resume_v2.pdf").fileUrl("/resumes/arjun_v2.pdf")
                .versionNumber(2).resumeScore(78)
                .hasProjects(true).hasSkills(true).hasCertifications(true)
                .hasAchievements(false).hasSummary(true).hasExperience(false)
                .hasEducation(true).hasContact(true)
                .missingSections("Achievements, Work Experience")
                .feedback("Strong technical skills section. Add quantified achievements and internship experience.")
                .isActive(true).build());

        resumeRepository.save(Resume.builder()
                .user(user).fileName("Arjun_Sharma_Resume_v1.pdf").fileUrl("/resumes/arjun_v1.pdf")
                .versionNumber(1).resumeScore(62)
                .hasProjects(true).hasSkills(true).hasCertifications(false)
                .hasAchievements(false).hasSummary(false).hasExperience(false)
                .hasEducation(true).hasContact(true)
                .isActive(false).build());

        // --- Interviews ---
        interviewRepository.save(Interview.builder()
                .user(user).companyName("Google").interviewType("Technical")
                .interviewDate(LocalDate.now().plusDays(5)).interviewTime(java.time.LocalTime.of(10, 0))
                .durationMinutes(60).status("Scheduled").roundNumber(1)
                .platform("Google Meet").confidenceLevel(70)
                .technicalQuestions("Arrays, Trees, Dynamic Programming, System Design")
                .build());

        interviewRepository.save(Interview.builder()
                .user(user).companyName("Microsoft").interviewType("HR")
                .interviewDate(LocalDate.now().plusDays(12)).interviewTime(java.time.LocalTime.of(14, 30))
                .durationMinutes(45).status("Scheduled").roundNumber(2)
                .platform("Teams").confidenceLevel(80)
                .hrQuestions("Tell me about yourself, Strengths, Weaknesses, 5-year plan")
                .build());

        interviewRepository.save(Interview.builder()
                .user(user).companyName("Amazon").interviewType("Mock")
                .interviewDate(LocalDate.now().minusDays(3)).interviewTime(java.time.LocalTime.of(11, 0))
                .durationMinutes(60).status("Completed").result("Pending")
                .platform("Zoom").confidenceLevel(65).roundNumber(1)
                .feedback("Good problem-solving approach. Work on time complexity explanations.")
                .technicalQuestions("LinkedList, Binary Search, OOP Design")
                .build());

        // --- Notes ---
        noteRepository.save(Note.builder()
                .user(user).title("DP Patterns").category("DSA")
                .content("Key DP patterns: 0/1 Knapsack, LCS, LIS, Matrix Chain. Always think: what is the subproblem?")
                .isPinned(true).color("#6366f1").tags("dp,dynamic-programming,important").build());

        noteRepository.save(Note.builder()
                .user(user).title("HR Interview Tips").category("HR")
                .content("STAR method: Situation, Task, Action, Result. Always quantify achievements.")
                .isPinned(false).isBookmarked(true).color("#10b981").tags("hr,interview").build());

        noteRepository.save(Note.builder()
                .user(user).title("Spring Boot Annotations").category("Spring Boot")
                .content("@RestController, @Service, @Repository, @Autowired, @Entity, @GetMapping, @PostMapping")
                .color("#f59e0b").tags("spring,java,backend").build());

        // --- Achievements ---
        List<Achievement> achievements = List.of(
            Achievement.builder().user(user).title("First Login").description("Logged in for the first time").icon("🎯").category("Milestone").pointsAwarded(10).isUnlocked(true).unlockedAt(LocalDateTime.now().minusDays(30)).build(),
            Achievement.builder().user(user).title("7-Day Streak").description("Studied 7 days in a row").icon("🔥").category("Streak").pointsAwarded(50).isUnlocked(true).unlockedAt(LocalDateTime.now().minusDays(14)).build(),
            Achievement.builder().user(user).title("Topic Master").description("Completed 5 topics").icon("📚").category("Progress").pointsAwarded(100).isUnlocked(true).unlockedAt(LocalDateTime.now().minusDays(10)).build(),
            Achievement.builder().user(user).title("Resume Builder").description("Uploaded your first resume").icon("📄").category("Resume").pointsAwarded(30).isUnlocked(true).unlockedAt(LocalDateTime.now().minusDays(20)).build(),
            Achievement.builder().user(user).title("Interview Ready").description("Scheduled first mock interview").icon("🎤").category("Interview").pointsAwarded(50).isUnlocked(true).unlockedAt(LocalDateTime.now().minusDays(5)).build(),
            Achievement.builder().user(user).title("14-Day Streak").description("Studied 14 days in a row").icon("⚡").category("Streak").pointsAwarded(150).isUnlocked(true).unlockedAt(LocalDateTime.now()).build(),
            Achievement.builder().user(user).title("DSA Champion").description("Complete all DSA topics").icon("🏆").category("Progress").pointsAwarded(500).isUnlocked(false).build(),
            Achievement.builder().user(user).title("Placement Ready").description("Reach 90% readiness score").icon("🚀").category("Milestone").pointsAwarded(1000).isUnlocked(false).build(),
            Achievement.builder().user(user).title("30-Day Streak").description("Study 30 consecutive days").icon("💎").category("Streak").pointsAwarded(300).isUnlocked(false).build()
        );
        achievementRepository.saveAll(achievements);

        // --- Daily Activity (last 14 days) ---
        int[] scores      = {45, 60, 55, 80, 70, 90, 65, 75, 85, 40, 70, 80, 90, 95};
        int[] topicCounts = {2,  3,  2,  4,  3,  5,  3,  4,  4,  2,  3,  4,  5,  5};
        int[] mins        = {60, 90, 75, 120, 90, 150, 90, 110, 120, 60, 95, 110, 130, 140};
        for (int i = 0; i < 14; i++) {
            dailyActivityRepository.save(DailyActivity.builder()
                    .user(user)
                    .activityDate(LocalDate.now().minusDays(13 - i))
                    .topicsStudied(topicCounts[i])
                    .studyMinutes(mins[i])
                    .dailyScore(scores[i])
                    .problemsSolved(topicCounts[i] * 2)
                    .build());
        }

        log.info("Demo data seeded successfully. Login: arjun@demo.com / password123");
    }
}
