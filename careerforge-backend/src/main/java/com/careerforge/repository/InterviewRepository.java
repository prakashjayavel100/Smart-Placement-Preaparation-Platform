package com.careerforge.repository;

import com.careerforge.entity.Interview;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface InterviewRepository extends JpaRepository<Interview, Long> {

    List<Interview> findByUserId(Long userId);

    List<Interview> findByUserIdOrderByInterviewDateAsc(Long userId);

    List<Interview> findByUserIdAndStatus(Long userId, String status);

    List<Interview> findByUserIdAndInterviewDateAfterOrderByInterviewDateAsc(Long userId, LocalDate date);

    List<Interview> findByUserIdAndInterviewType(Long userId, String type);

    /** Count by status (Scheduled / Completed / Cancelled) */
    Long countByUserIdAndStatus(Long userId, String status);

    /**
     * Count interviews where result = 'Selected'.
     * AnalyticsService calls this for interviewSuccessRate calculation.
     */
    @Query("SELECT COUNT(i) FROM Interview i WHERE i.user.id = :userId AND i.result = :result")
    Long countByUserIdAndResult(Long userId, String result);
}
