package com.careerforge.service;

import com.careerforge.dto.*;
import com.careerforge.entity.User;
import com.careerforge.exception.BadRequestException;
import com.careerforge.exception.ResourceNotFoundException;
import com.careerforge.repository.UserRepository;
import com.careerforge.util.MapperUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email already registered: " + request.getEmail());
        }

        User user = User.builder()
                .name(request.getName())
                .college(request.getCollege())
                .department(request.getDepartment())
                .email(request.getEmail())
                .password(request.getPassword()) // plain text for MVP; use BCrypt in production
                .profileCompletion(calculateInitialCompletion(request))
                .build();

        User saved = userRepository.save(user);
        String token = "mock-jwt-" + UUID.randomUUID();

        return AuthResponse.builder()
                .success(true)
                .token(token)
                .user(MapperUtil.toUserDTO(saved))
                .message("Registration successful! Welcome to CareerForge AI.")
                .build();
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BadRequestException("Invalid email or password"));

        if (!user.getPassword().equals(request.getPassword())) {
            throw new BadRequestException("Invalid email or password");
        }

        String token = "mock-jwt-" + UUID.randomUUID();

        return AuthResponse.builder()
                .success(true)
                .token(token)
                .user(MapperUtil.toUserDTO(user))
                .message("Login successful!")
                .build();
    }

    private int calculateInitialCompletion(RegisterRequest r) {
        int score = 0;
        if (r.getName() != null && !r.getName().isBlank()) score += 25;
        if (r.getEmail() != null && !r.getEmail().isBlank()) score += 25;
        if (r.getCollege() != null && !r.getCollege().isBlank()) score += 25;
        if (r.getDepartment() != null && !r.getDepartment().isBlank()) score += 25;
        return score;
    }
}
