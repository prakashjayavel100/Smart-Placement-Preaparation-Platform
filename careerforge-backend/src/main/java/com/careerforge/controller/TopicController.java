package com.careerforge.controller;

import com.careerforge.dto.*;
import com.careerforge.service.TopicService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/topics")
@RequiredArgsConstructor
public class TopicController {

    private final TopicService topicService;

    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<List<TopicDTO>>> getTopics(@PathVariable Long userId,
                                                                   @RequestParam(required = false) String category) {
        List<TopicDTO> topics = category != null
                ? topicService.getTopicsByCategory(userId, category)
                : topicService.getTopicsByUser(userId);
        return ResponseEntity.ok(ApiResponse.success(topics, "Topics fetched"));
    }

    @PostMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<TopicDTO>> createTopic(@PathVariable Long userId,
                                                              @Valid @RequestBody TopicDTO dto) {
        return ResponseEntity.ok(ApiResponse.success(topicService.createTopic(userId, dto), "Topic created"));
    }

    @PutMapping("/{topicId}")
    public ResponseEntity<ApiResponse<TopicDTO>> updateTopic(@PathVariable Long topicId,
                                                              @RequestBody TopicDTO dto) {
        return ResponseEntity.ok(ApiResponse.success(topicService.updateTopic(topicId, dto), "Topic updated"));
    }

    @DeleteMapping("/{topicId}")
    public ResponseEntity<ApiResponse<Void>> deleteTopic(@PathVariable Long topicId) {
        topicService.deleteTopic(topicId);
        return ResponseEntity.ok(ApiResponse.success(null, "Topic deleted"));
    }

    @PatchMapping("/{topicId}/bookmark")
    public ResponseEntity<ApiResponse<TopicDTO>> toggleBookmark(@PathVariable Long topicId) {
        return ResponseEntity.ok(ApiResponse.success(topicService.toggleBookmark(topicId), "Bookmark toggled"));
    }
}
