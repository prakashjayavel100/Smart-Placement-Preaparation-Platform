package com.careerforge.controller;

import com.careerforge.dto.*;
import com.careerforge.service.AchievementService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/achievements")
@RequiredArgsConstructor
public class AchievementController {

    private final AchievementService achievementService;

    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<List<AchievementDTO>>> getAll(@PathVariable Long userId) {
        return ResponseEntity.ok(ApiResponse.success(achievementService.getAllAchievements(userId), "Achievements fetched"));
    }

    @GetMapping("/user/{userId}/unlocked")
    public ResponseEntity<ApiResponse<List<AchievementDTO>>> getUnlocked(@PathVariable Long userId) {
        return ResponseEntity.ok(ApiResponse.success(achievementService.getUnlockedAchievements(userId), "Unlocked achievements fetched"));
    }
}
