package com.careerforge.repository;

import com.careerforge.entity.Note;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface NoteRepository extends JpaRepository<Note, Long> {
    List<Note> findByUserIdOrderByIsPinnedDescCreatedAtDesc(Long userId);
    List<Note> findByUserIdAndCategory(Long userId, String category);
    List<Note> findByUserIdAndIsBookmarked(Long userId, Boolean isBookmarked);
    List<Note> findByUserIdAndIsPinned(Long userId, Boolean isPinned);
}
