package com.careerforge.service;

import com.careerforge.dto.AchievementDTO;
import com.careerforge.exception.ResourceNotFoundException;
import com.careerforge.repository.AchievementRepository;
import com.careerforge.util.MapperUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AchievementService {

    private final AchievementRepository achievementRepository;

    public List<AchievementDTO> getAllAchievements(Long userId) {
        return achievementRepository.findByUserId(userId)
                .stream().map(MapperUtil::toAchievementDTO).collect(Collectors.toList());
    }

    public List<AchievementDTO> getUnlockedAchievements(Long userId) {
        return achievementRepository.findByUserIdAndIsUnlocked(userId, true)
                .stream().map(MapperUtil::toAchievementDTO).collect(Collectors.toList());
    }
}
