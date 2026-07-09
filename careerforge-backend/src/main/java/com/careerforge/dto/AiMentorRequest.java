package com.careerforge.dto;

import lombok.Data;

@Data
public class AiMentorRequest {
    private Long userId;
    private String requestType; // DAILY_PLAN, NEXT_TOPIC, READINESS, WEAK_AREAS, MOTIVATION, ROADMAP
    private String context;     // optional extra context
}
