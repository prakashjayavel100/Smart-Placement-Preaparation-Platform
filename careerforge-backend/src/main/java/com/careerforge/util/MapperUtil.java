package com.careerforge.util;

import com.careerforge.dto.*;
import com.careerforge.entity.*;

/**
 * Manual mapper utility — converts entities ↔ DTOs without extra dependencies
 */
public class MapperUtil {

    private MapperUtil() {}

    public static UserDTO toUserDTO(User u) {
        return UserDTO.builder()
                .id(u.getId()).name(u.getName()).college(u.getCollege())
                .department(u.getDepartment()).email(u.getEmail())
                .profilePicture(u.getProfilePicture()).graduationYear(u.getGraduationYear())
                .targetCompanies(u.getTargetCompanies()).linkedinUrl(u.getLinkedinUrl())
                .githubUrl(u.getGithubUrl()).placementReadinessScore(u.getPlacementReadinessScore())
                .dailyStreak(u.getDailyStreak()).totalPoints(u.getTotalPoints())
                .profileCompletion(u.getProfileCompletion()).createdAt(u.getCreatedAt())
                .lastActive(u.getLastActive()).isDarkMode(u.getIsDarkMode())
                .build();
    }

    public static TopicDTO toTopicDTO(Topic t) {
        return TopicDTO.builder()
                .id(t.getId()).userId(t.getUser().getId()).name(t.getName())
                .category(t.getCategory()).difficulty(t.getDifficulty()).priority(t.getPriority())
                .progressPercent(t.getProgressPercent()).totalSubtopics(t.getTotalSubtopics())
                .completedSubtopics(t.getCompletedSubtopics()).isCompleted(t.getIsCompleted())
                .estimatedCompletionDate(t.getEstimatedCompletionDate())
                .actualCompletionDate(t.getActualCompletionDate()).studyHours(t.getStudyHours())
                .notes(t.getNotes()).resourceUrl(t.getResourceUrl()).isBookmarked(t.getIsBookmarked())
                .createdAt(t.getCreatedAt()).updatedAt(t.getUpdatedAt())
                .build();
    }

    public static ResumeDTO toResumeDTO(Resume r) {
        return ResumeDTO.builder()
                .id(r.getId()).userId(r.getUser().getId()).fileName(r.getFileName())
                .fileUrl(r.getFileUrl()).versionNumber(r.getVersionNumber())
                .resumeScore(r.getResumeScore()).hasProjects(r.getHasProjects())
                .hasSkills(r.getHasSkills()).hasCertifications(r.getHasCertifications())
                .hasAchievements(r.getHasAchievements()).hasSummary(r.getHasSummary())
                .hasExperience(r.getHasExperience()).hasEducation(r.getHasEducation())
                .hasContact(r.getHasContact()).missingSections(r.getMissingSections())
                .feedback(r.getFeedback()).isActive(r.getIsActive()).uploadedAt(r.getUploadedAt())
                .build();
    }

    public static InterviewDTO toInterviewDTO(Interview i) {
        return InterviewDTO.builder()
                .id(i.getId()).userId(i.getUser().getId()).companyName(i.getCompanyName())
                .interviewType(i.getInterviewType()).interviewDate(i.getInterviewDate())
                .interviewTime(i.getInterviewTime()).durationMinutes(i.getDurationMinutes())
                .status(i.getStatus()).result(i.getResult()).confidenceLevel(i.getConfidenceLevel())
                .notes(i.getNotes()).hrQuestions(i.getHrQuestions())
                .technicalQuestions(i.getTechnicalQuestions())
                .behavioralQuestions(i.getBehavioralQuestions()).feedback(i.getFeedback())
                .roundNumber(i.getRoundNumber()).interviewerName(i.getInterviewerName())
                .platform(i.getPlatform()).createdAt(i.getCreatedAt())
                .build();
    }

    public static NoteDTO toNoteDTO(Note n) {
        return NoteDTO.builder()
                .id(n.getId()).userId(n.getUser().getId()).title(n.getTitle())
                .content(n.getContent()).category(n.getCategory()).isPinned(n.getIsPinned())
                .isBookmarked(n.getIsBookmarked()).color(n.getColor()).tags(n.getTags())
                .createdAt(n.getCreatedAt()).updatedAt(n.getUpdatedAt())
                .build();
    }

    public static AchievementDTO toAchievementDTO(Achievement a) {
        return AchievementDTO.builder()
                .id(a.getId()).userId(a.getUser().getId()).title(a.getTitle())
                .description(a.getDescription()).icon(a.getIcon()).category(a.getCategory())
                .pointsAwarded(a.getPointsAwarded()).isUnlocked(a.getIsUnlocked())
                .unlockedAt(a.getUnlockedAt()).createdAt(a.getCreatedAt())
                .build();
    }
}
