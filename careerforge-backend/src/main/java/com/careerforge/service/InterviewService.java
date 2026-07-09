package com.careerforge.service;

import com.careerforge.dto.InterviewDTO;
import com.careerforge.entity.Interview;
import com.careerforge.entity.User;
import com.careerforge.exception.ResourceNotFoundException;
import com.careerforge.repository.InterviewRepository;
import com.careerforge.repository.UserRepository;
import com.careerforge.util.MapperUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class InterviewService {

    private final InterviewRepository interviewRepository;
    private final UserRepository userRepository;

    public List<InterviewDTO> getAllInterviews(Long userId) {
        return interviewRepository.findByUserIdOrderByInterviewDateAsc(userId)
                .stream().map(MapperUtil::toInterviewDTO).collect(Collectors.toList());
    }

    public List<InterviewDTO> getUpcomingInterviews(Long userId) {
        return interviewRepository
                .findByUserIdAndInterviewDateAfterOrderByInterviewDateAsc(userId, LocalDate.now().minusDays(1))
                .stream().map(MapperUtil::toInterviewDTO).collect(Collectors.toList());
    }

    public InterviewDTO getInterview(Long id) {
        return MapperUtil.toInterviewDTO(interviewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Interview", id)));
    }

    public InterviewDTO scheduleInterview(Long userId, InterviewDTO dto) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", userId));

        Interview interview = Interview.builder()
                .user(user).companyName(dto.getCompanyName()).interviewType(dto.getInterviewType())
                .interviewDate(dto.getInterviewDate()).interviewTime(dto.getInterviewTime())
                .durationMinutes(dto.getDurationMinutes() != null ? dto.getDurationMinutes() : 60)
                .status("Scheduled").confidenceLevel(dto.getConfidenceLevel() != null ? dto.getConfidenceLevel() : 50)
                .notes(dto.getNotes()).hrQuestions(dto.getHrQuestions())
                .technicalQuestions(dto.getTechnicalQuestions()).behavioralQuestions(dto.getBehavioralQuestions())
                .roundNumber(dto.getRoundNumber() != null ? dto.getRoundNumber() : 1)
                .interviewerName(dto.getInterviewerName()).platform(dto.getPlatform())
                .build();
        return MapperUtil.toInterviewDTO(interviewRepository.save(interview));
    }

    public InterviewDTO updateInterview(Long id, InterviewDTO dto) {
        Interview interview = interviewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Interview", id));

        if (dto.getCompanyName() != null)        interview.setCompanyName(dto.getCompanyName());
        if (dto.getInterviewType() != null)      interview.setInterviewType(dto.getInterviewType());
        if (dto.getInterviewDate() != null)      interview.setInterviewDate(dto.getInterviewDate());
        if (dto.getInterviewTime() != null)      interview.setInterviewTime(dto.getInterviewTime());
        if (dto.getDurationMinutes() != null)    interview.setDurationMinutes(dto.getDurationMinutes());
        if (dto.getStatus() != null)             interview.setStatus(dto.getStatus());
        if (dto.getResult() != null)             interview.setResult(dto.getResult());
        if (dto.getConfidenceLevel() != null)    interview.setConfidenceLevel(dto.getConfidenceLevel());
        if (dto.getNotes() != null)              interview.setNotes(dto.getNotes());
        if (dto.getHrQuestions() != null)        interview.setHrQuestions(dto.getHrQuestions());
        if (dto.getTechnicalQuestions() != null) interview.setTechnicalQuestions(dto.getTechnicalQuestions());
        if (dto.getBehavioralQuestions() != null) interview.setBehavioralQuestions(dto.getBehavioralQuestions());
        if (dto.getFeedback() != null)           interview.setFeedback(dto.getFeedback());
        if (dto.getPlatform() != null)           interview.setPlatform(dto.getPlatform());

        return MapperUtil.toInterviewDTO(interviewRepository.save(interview));
    }

    public void deleteInterview(Long id) {
        if (!interviewRepository.existsById(id))
            throw new ResourceNotFoundException("Interview", id);
        interviewRepository.deleteById(id);
    }
}
