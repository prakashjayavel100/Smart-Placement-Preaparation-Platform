package com.careerforge.service;

import com.careerforge.dto.UserDTO;
import com.careerforge.entity.User;
import com.careerforge.exception.ResourceNotFoundException;
import com.careerforge.repository.UserRepository;
import com.careerforge.util.MapperUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    public UserDTO getUserById(Long id) {
        return MapperUtil.toUserDTO(findUser(id));
    }

    public UserDTO updateProfile(Long id, UserDTO dto) {
        User user = findUser(id);
        if (dto.getName() != null)           user.setName(dto.getName());
        if (dto.getCollege() != null)         user.setCollege(dto.getCollege());
        if (dto.getDepartment() != null)      user.setDepartment(dto.getDepartment());
        if (dto.getGraduationYear() != null)  user.setGraduationYear(dto.getGraduationYear());
        if (dto.getTargetCompanies() != null) user.setTargetCompanies(dto.getTargetCompanies());
        if (dto.getLinkedinUrl() != null)     user.setLinkedinUrl(dto.getLinkedinUrl());
        if (dto.getGithubUrl() != null)       user.setGithubUrl(dto.getGithubUrl());
        if (dto.getProfilePicture() != null)  user.setProfilePicture(dto.getProfilePicture());
        if (dto.getIsDarkMode() != null)      user.setIsDarkMode(dto.getIsDarkMode());
        user.setLastActive(LocalDateTime.now());
        user.setProfileCompletion(recalculateProfileCompletion(user));
        return MapperUtil.toUserDTO(userRepository.save(user));
    }

    public List<UserDTO> getLeaderboard() {
        return userRepository.findAll().stream()
                .sorted((a, b) -> b.getTotalPoints().compareTo(a.getTotalPoints()))
                .map(MapperUtil::toUserDTO)
                .collect(Collectors.toList());
    }

    private User findUser(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", id));
    }

    private int recalculateProfileCompletion(User u) {
        int score = 0;
        if (u.getName() != null && !u.getName().isBlank())                  score += 15;
        if (u.getEmail() != null && !u.getEmail().isBlank())                score += 15;
        if (u.getCollege() != null && !u.getCollege().isBlank())            score += 10;
        if (u.getDepartment() != null && !u.getDepartment().isBlank())      score += 10;
        if (u.getGraduationYear() != null)                                  score += 10;
        if (u.getTargetCompanies() != null && !u.getTargetCompanies().isBlank()) score += 10;
        if (u.getLinkedinUrl() != null && !u.getLinkedinUrl().isBlank())    score += 10;
        if (u.getGithubUrl() != null && !u.getGithubUrl().isBlank())        score += 10;
        if (u.getProfilePicture() != null && !u.getProfilePicture().isBlank()) score += 10;
        return score;
    }
}
