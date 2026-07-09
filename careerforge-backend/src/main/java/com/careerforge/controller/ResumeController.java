package com.careerforge.controller;

import com.careerforge.dto.*;
import com.careerforge.service.ResumeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/resumes")
@RequiredArgsConstructor
public class ResumeController {

    private final ResumeService resumeService;

    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<List<ResumeDTO>>> getHistory(@PathVariable Long userId) {
        return ResponseEntity.ok(ApiResponse.success(resumeService.getResumeHistory(userId), "Resume history fetched"));
    }

    @GetMapping("/user/{userId}/active")
    public ResponseEntity<ApiResponse<ResumeDTO>> getActive(@PathVariable Long userId) {
        return ResponseEntity.ok(ApiResponse.success(resumeService.getActiveResume(userId), "Active resume fetched"));
    }

    @PostMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<ResumeDTO>> upload(@PathVariable Long userId,
                                                          @RequestBody ResumeDTO dto) {
        return ResponseEntity.ok(ApiResponse.success(resumeService.uploadResume(userId, dto), "Resume uploaded"));
    }

    @PatchMapping("/{resumeId}/checklist")
    public ResponseEntity<ApiResponse<ResumeDTO>> updateChecklist(@PathVariable Long resumeId,
                                                                    @RequestBody ResumeDTO dto) {
        return ResponseEntity.ok(ApiResponse.success(resumeService.updateResumeChecklist(resumeId, dto), "Checklist updated"));
    }
}
