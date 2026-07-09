package com.careerforge.service;

import com.careerforge.dto.ResumeDTO;
import com.careerforge.entity.Resume;
import com.careerforge.entity.User;
import com.careerforge.exception.ResourceNotFoundException;
import com.careerforge.repository.ResumeRepository;
import com.careerforge.repository.UserRepository;
import com.careerforge.util.MapperUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ResumeService {

    private final ResumeRepository resumeRepository;
    private final UserRepository userRepository;

    public List<ResumeDTO> getResumeHistory(Long userId) {
        return resumeRepository.findByUserIdOrderByVersionNumberDesc(userId)
                .stream().map(MapperUtil::toResumeDTO).collect(Collectors.toList());
    }

    public ResumeDTO getActiveResume(Long userId) {
        return resumeRepository.findByUserIdAndIsActive(userId, true)
                .map(MapperUtil::toResumeDTO)
                .orElseThrow(() -> new ResourceNotFoundException("No active resume found for user " + userId));
    }

    public ResumeDTO uploadResume(Long userId, ResumeDTO dto) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", userId));

        // Deactivate previous resumes
        resumeRepository.findByUserIdOrderByVersionNumberDesc(userId)
                .forEach(r -> { r.setIsActive(false); resumeRepository.save(r); });

        int nextVersion = resumeRepository.findTopByUserIdOrderByVersionNumberDesc(userId)
                .map(r -> r.getVersionNumber() + 1).orElse(1);

        // Unpack Boolean fields from DTO — avoids Lombok getter-name issues on JDK 25
        boolean contact       = Boolean.TRUE.equals(dto.getHasContact());
        boolean education     = Boolean.TRUE.equals(dto.getHasEducation());
        boolean summary       = Boolean.TRUE.equals(dto.getHasSummary());
        boolean skills        = Boolean.TRUE.equals(dto.getHasSkills());
        boolean projects      = Boolean.TRUE.equals(dto.getHasProjects());
        boolean experience    = Boolean.TRUE.equals(dto.getHasExperience());
        boolean certs         = Boolean.TRUE.equals(dto.getHasCertifications());
        boolean achievements  = Boolean.TRUE.equals(dto.getHasAchievements());

        int score   = scoreFromFlags(contact, education, summary, skills, projects, experience, certs, achievements);
        String missing = missingFromFlags(contact, education, summary, skills, projects, experience, certs, achievements);

        Resume resume = Resume.builder()
                .user(user)
                .fileName(dto.getFileName())
                .fileUrl(dto.getFileUrl())
                .versionNumber(nextVersion)
                .resumeScore(score)
                .hasProjects(projects)
                .hasSkills(skills)
                .hasCertifications(certs)
                .hasAchievements(achievements)
                .hasSummary(summary)
                .hasExperience(experience)
                .hasEducation(education)
                .hasContact(contact)
                .missingSections(missing)
                .feedback(dto.getFeedback())
                .isActive(true)
                .uploadedAt(LocalDateTime.now())
                .build();

        return MapperUtil.toResumeDTO(resumeRepository.save(resume));
    }

    public ResumeDTO updateResumeChecklist(Long resumeId, ResumeDTO dto) {
        Resume resume = resumeRepository.findById(resumeId)
                .orElseThrow(() -> new ResourceNotFoundException("Resume", resumeId));

        // Apply only the fields that are non-null in the incoming DTO
        if (dto.getHasProjects()      != null) resume.setHasProjects(dto.getHasProjects());
        if (dto.getHasSkills()        != null) resume.setHasSkills(dto.getHasSkills());
        if (dto.getHasCertifications()!= null) resume.setHasCertifications(dto.getHasCertifications());
        if (dto.getHasAchievements()  != null) resume.setHasAchievements(dto.getHasAchievements());
        if (dto.getHasSummary()       != null) resume.setHasSummary(dto.getHasSummary());
        if (dto.getHasExperience()    != null) resume.setHasExperience(dto.getHasExperience());
        if (dto.getHasEducation()     != null) resume.setHasEducation(dto.getHasEducation());
        if (dto.getHasContact()       != null) resume.setHasContact(dto.getHasContact());
        if (dto.getFeedback()         != null) resume.setFeedback(dto.getFeedback());

        // Recalculate score from the now-updated Resume entity (reads directly — no getter naming issues)
        boolean contact      = Boolean.TRUE.equals(resume.getHasContact());
        boolean education    = Boolean.TRUE.equals(resume.getHasEducation());
        boolean summary      = Boolean.TRUE.equals(resume.getHasSummary());
        boolean skills       = Boolean.TRUE.equals(resume.getHasSkills());
        boolean projects     = Boolean.TRUE.equals(resume.getHasProjects());
        boolean experience   = Boolean.TRUE.equals(resume.getHasExperience());
        boolean certs        = Boolean.TRUE.equals(resume.getHasCertifications());
        boolean achievements = Boolean.TRUE.equals(resume.getHasAchievements());

        resume.setResumeScore(scoreFromFlags(contact, education, summary, skills, projects, experience, certs, achievements));
        resume.setMissingSections(missingFromFlags(contact, education, summary, skills, projects, experience, certs, achievements));

        return MapperUtil.toResumeDTO(resumeRepository.save(resume));
    }

    // ── private helpers ─────────────────────────────────────────────────────

    /**
     * Calculates a 0–100 resume score from individual boolean section flags.
     * Accepts plain booleans — avoids any Lombok getter-name ambiguity.
     */
    private static int scoreFromFlags(boolean contact, boolean education, boolean summary,
                                      boolean skills, boolean projects, boolean experience,
                                      boolean certs, boolean achievements) {
        int s = 0;
        if (contact)      s += 15;
        if (education)    s += 15;
        if (summary)      s += 10;
        if (skills)       s += 15;
        if (projects)     s += 20;
        if (experience)   s += 15;
        if (certs)        s +=  5;
        if (achievements) s +=  5;
        return s;
    }

    /**
     * Builds a comma-separated list of missing resume sections.
     */
    private static String missingFromFlags(boolean contact, boolean education, boolean summary,
                                           boolean skills, boolean projects, boolean experience,
                                           boolean certs, boolean achievements) {
        StringBuilder sb = new StringBuilder();
        if (!contact)      sb.append("Contact, ");
        if (!education)    sb.append("Education, ");
        if (!summary)      sb.append("Summary, ");
        if (!skills)       sb.append("Skills, ");
        if (!projects)     sb.append("Projects, ");
        if (!experience)   sb.append("Experience, ");
        if (!certs)        sb.append("Certifications, ");
        if (!achievements) sb.append("Achievements, ");
        String result = sb.toString();
        return result.endsWith(", ") ? result.substring(0, result.length() - 2) : result;
    }
}
