package com.careerforge.repository;

import com.careerforge.entity.Topic;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface TopicRepository extends JpaRepository<Topic, Long> {
    List<Topic> findByUserId(Long userId);
    List<Topic> findByUserIdAndCategory(Long userId, String category);
    List<Topic> findByUserIdAndIsCompleted(Long userId, Boolean isCompleted);
    List<Topic> findByUserIdAndIsBookmarked(Long userId, Boolean isBookmarked);
    List<Topic> findByUserIdAndPriority(Long userId, String priority);

    @Query("SELECT COUNT(t) FROM Topic t WHERE t.user.id = :userId")
    Long countByUserId(Long userId);

    @Query("SELECT COUNT(t) FROM Topic t WHERE t.user.id = :userId AND t.isCompleted = true")
    Long countCompletedByUserId(Long userId);

    @Query("SELECT t.category, AVG(t.progressPercent) FROM Topic t WHERE t.user.id = :userId GROUP BY t.category")
    List<Object[]> avgProgressByCategory(Long userId);
}
