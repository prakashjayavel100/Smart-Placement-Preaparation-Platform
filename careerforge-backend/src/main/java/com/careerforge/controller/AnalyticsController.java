package com.careerforge.controller;

import com.careerforge.dto.*;
import com.careerforge.service.AnalyticsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @GetMapping("/{userId}")
    public ResponseEntity<ApiResponse<AnalyticsDTO>> getAnalytics(@PathVariable Long userId) {
        return ResponseEntity.ok(ApiResponse.success(analyticsService.getAnalytics(userId), "Analytics loaded"));
    }
}
