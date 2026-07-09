package com.careerforge.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AiMentorResponse {

    private String requestType;
    private String headline;
    private String message;
    private List<String> suggestions;
    private List<String> weakAreas;
    private List<String> strongAreas;
    private List<String> roadmapSteps;
    private Integer predictedReadinessScore;
    private String motivationalQuote;
    private String nextRecommendedTopic;
    private List<PlanItem> dailyPlan;

    /**
     * One time-slot/activity pair in the daily study plan.
     * Named PlanItem (not Map) to avoid shadowing java.util.Map in service classes.
     */
    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class PlanItem {
        private String key;   // e.g. "08:00 - 09:30"
        private String value; // e.g. "DSA Practice: Arrays"
    }
}
