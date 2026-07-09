package com.careerforge.controller;

import com.careerforge.dto.*;
import com.careerforge.service.InterviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/interviews")
@RequiredArgsConstructor
public class InterviewController {

    private final InterviewService interviewService;

    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<List<InterviewDTO>>> getAll(@PathVariable Long userId) {
        return ResponseEntity.ok(ApiResponse.success(interviewService.getAllInterviews(userId), "Interviews fetched"));
    }

    @GetMapping("/user/{userId}/upcoming")
    public ResponseEntity<ApiResponse<List<InterviewDTO>>> getUpcoming(@PathVariable Long userId) {
        return ResponseEntity.ok(ApiResponse.success(interviewService.getUpcomingInterviews(userId), "Upcoming interviews fetched"));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<InterviewDTO>> getOne(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(interviewService.getInterview(id), "Interview fetched"));
    }

    @PostMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<InterviewDTO>> schedule(@PathVariable Long userId,
                                                               @RequestBody InterviewDTO dto) {
        return ResponseEntity.ok(ApiResponse.success(interviewService.scheduleInterview(userId, dto), "Interview scheduled"));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<InterviewDTO>> update(@PathVariable Long id,
                                                             @RequestBody InterviewDTO dto) {
        return ResponseEntity.ok(ApiResponse.success(interviewService.updateInterview(id, dto), "Interview updated"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        interviewService.deleteInterview(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Interview deleted"));
    }
}
