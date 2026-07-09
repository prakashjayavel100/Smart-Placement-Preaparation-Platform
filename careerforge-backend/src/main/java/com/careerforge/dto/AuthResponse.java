package com.careerforge.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class AuthResponse {
    private String token;       // mock JWT token for MVP
    private UserDTO user;
    private String message;
    private boolean success;
}
