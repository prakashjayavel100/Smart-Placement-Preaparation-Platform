package com.careerforge.controller;

import com.careerforge.dto.*;
import com.careerforge.service.AiMentorService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai-mentor")
@RequiredArgsConstructor
public class AiMentorController {

    private final AiMentorService aiMentorService;

    @PostMapping
    public ResponseEntity<ApiResponse<AiMentorResponse>> getMentorAdvice(@RequestBody AiMentorRequest request) {
        AiMentorResponse response = aiMentorService.getMentorResponse(request);
        return ResponseEntity.ok(ApiResponse.success(response, "AI Mentor response generated"));
    }
}
