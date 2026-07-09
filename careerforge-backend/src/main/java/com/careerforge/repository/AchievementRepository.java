package com.careerforge.repository;

import com.careerforge.entity.Achievement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface AchievementRepository extends JpaRepository<Achievement, Long> {
    List<Achievement> findByUserId(Long userId);
    List<Achievement> findByUserIdAndIsUnlocked(Long userId, Boolean isUnlocked);
    Long countByUserIdAndIsUnlocked(Long userId, Boolean isUnlocked);
}
