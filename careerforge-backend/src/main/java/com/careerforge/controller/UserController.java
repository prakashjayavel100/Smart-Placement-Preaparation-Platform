package com.careerforge.controller;

import com.careerforge.dto.*;
import com.careerforge.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<UserDTO>> getUser(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success(userService.getUserById(id), "User fetched"));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<UserDTO>> updateProfile(@PathVariable Long id,
                                                               @RequestBody UserDTO dto) {
        return ResponseEntity.ok(ApiResponse.success(userService.updateProfile(id, dto), "Profile updated"));
    }

    @GetMapping("/leaderboard")
    public ResponseEntity<ApiResponse<List<UserDTO>>> getLeaderboard() {
        return ResponseEntity.ok(ApiResponse.success(userService.getLeaderboard(), "Leaderboard fetched"));
    }
}
