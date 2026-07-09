package com.careerforge.controller;

import com.careerforge.dto.*;
import com.careerforge.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping("/{userId}")
    public ResponseEntity<ApiResponse<DashboardDTO>> getDashboard(@PathVariable Long userId) {
        return ResponseEntity.ok(ApiResponse.success(dashboardService.getDashboard(userId), "Dashboard loaded"));
    }
}
