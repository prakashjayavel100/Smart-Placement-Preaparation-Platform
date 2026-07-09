package com.careerforge.repository;

import com.careerforge.entity.DailyActivity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface DailyActivityRepository extends JpaRepository<DailyActivity, Long> {
    Optional<DailyActivity> findByUserIdAndActivityDate(Long userId, LocalDate date);
    List<DailyActivity> findByUserIdOrderByActivityDateDesc(Long userId);

    @Query("SELECT d FROM DailyActivity d WHERE d.user.id = :userId AND d.activityDate >= :startDate ORDER BY d.activityDate ASC")
    List<DailyActivity> findByUserIdAndDateRange(Long userId, LocalDate startDate);
}
