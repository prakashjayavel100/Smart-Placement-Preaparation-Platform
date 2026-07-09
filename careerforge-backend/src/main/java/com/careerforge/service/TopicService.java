package com.careerforge.service;

import com.careerforge.dto.TopicDTO;
import com.careerforge.entity.Topic;
import com.careerforge.entity.User;
import com.careerforge.exception.ResourceNotFoundException;
import com.careerforge.repository.TopicRepository;
import com.careerforge.repository.UserRepository;
import com.careerforge.util.MapperUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TopicService {

    private final TopicRepository topicRepository;
    private final UserRepository userRepository;

    public List<TopicDTO> getTopicsByUser(Long userId) {
        return topicRepository.findByUserId(userId).stream()
                .map(MapperUtil::toTopicDTO).collect(Collectors.toList());
    }

    public List<TopicDTO> getTopicsByCategory(Long userId, String category) {
        return topicRepository.findByUserIdAndCategory(userId, category).stream()
                .map(MapperUtil::toTopicDTO).collect(Collectors.toList());
    }

    public TopicDTO createTopic(Long userId, TopicDTO dto) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", userId));

        Topic topic = Topic.builder()
                .user(user).name(dto.getName()).category(dto.getCategory())
                .difficulty(dto.getDifficulty()).priority(dto.getPriority())
                .progressPercent(dto.getProgressPercent() != null ? dto.getProgressPercent() : 0)
                .totalSubtopics(dto.getTotalSubtopics() != null ? dto.getTotalSubtopics() : 0)
                .completedSubtopics(0).estimatedCompletionDate(dto.getEstimatedCompletionDate())
                .studyHours(dto.getStudyHours() != null ? dto.getStudyHours() : 0.0)
                .notes(dto.getNotes()).resourceUrl(dto.getResourceUrl())
                .build();
        return MapperUtil.toTopicDTO(topicRepository.save(topic));
    }

    public TopicDTO updateTopic(Long topicId, TopicDTO dto) {
        Topic topic = topicRepository.findById(topicId)
                .orElseThrow(() -> new ResourceNotFoundException("Topic", topicId));

        if (dto.getName() != null)             topic.setName(dto.getName());
        if (dto.getCategory() != null)         topic.setCategory(dto.getCategory());
        if (dto.getDifficulty() != null)       topic.setDifficulty(dto.getDifficulty());
        if (dto.getPriority() != null)         topic.setPriority(dto.getPriority());
        if (dto.getProgressPercent() != null)  topic.setProgressPercent(dto.getProgressPercent());
        if (dto.getTotalSubtopics() != null)   topic.setTotalSubtopics(dto.getTotalSubtopics());
        if (dto.getCompletedSubtopics() != null) topic.setCompletedSubtopics(dto.getCompletedSubtopics());
        if (dto.getIsCompleted() != null)      topic.setIsCompleted(dto.getIsCompleted());
        if (dto.getStudyHours() != null)       topic.setStudyHours(dto.getStudyHours());
        if (dto.getNotes() != null)            topic.setNotes(dto.getNotes());
        if (dto.getResourceUrl() != null)      topic.setResourceUrl(dto.getResourceUrl());
        if (dto.getEstimatedCompletionDate() != null) topic.setEstimatedCompletionDate(dto.getEstimatedCompletionDate());
        if (dto.getIsBookmarked() != null)     topic.setIsBookmarked(dto.getIsBookmarked());
        topic.setUpdatedAt(LocalDateTime.now());

        // Auto-set completion
        if (topic.getProgressPercent() != null && topic.getProgressPercent() >= 100) {
            topic.setIsCompleted(true);
        }
        return MapperUtil.toTopicDTO(topicRepository.save(topic));
    }

    public void deleteTopic(Long topicId) {
        if (!topicRepository.existsById(topicId))
            throw new ResourceNotFoundException("Topic", topicId);
        topicRepository.deleteById(topicId);
    }

    public TopicDTO toggleBookmark(Long topicId) {
        Topic topic = topicRepository.findById(topicId)
                .orElseThrow(() -> new ResourceNotFoundException("Topic", topicId));
        topic.setIsBookmarked(!topic.getIsBookmarked());
        return MapperUtil.toTopicDTO(topicRepository.save(topic));
    }
}
