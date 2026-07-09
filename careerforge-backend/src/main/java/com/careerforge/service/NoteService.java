package com.careerforge.service;

import com.careerforge.dto.NoteDTO;
import com.careerforge.entity.Note;
import com.careerforge.entity.User;
import com.careerforge.exception.ResourceNotFoundException;
import com.careerforge.repository.NoteRepository;
import com.careerforge.repository.UserRepository;
import com.careerforge.util.MapperUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class NoteService {

    private final NoteRepository noteRepository;
    private final UserRepository userRepository;

    public List<NoteDTO> getNotesByUser(Long userId) {
        return noteRepository.findByUserIdOrderByIsPinnedDescCreatedAtDesc(userId)
                .stream().map(MapperUtil::toNoteDTO).collect(Collectors.toList());
    }

    public NoteDTO createNote(Long userId, NoteDTO dto) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", userId));
        Note note = Note.builder()
                .user(user).title(dto.getTitle()).content(dto.getContent())
                .category(dto.getCategory()).isPinned(dto.getIsPinned() != null && dto.getIsPinned())
                .isBookmarked(dto.getIsBookmarked() != null && dto.getIsBookmarked())
                .color(dto.getColor()).tags(dto.getTags())
                .build();
        return MapperUtil.toNoteDTO(noteRepository.save(note));
    }

    public NoteDTO updateNote(Long noteId, NoteDTO dto) {
        Note note = noteRepository.findById(noteId)
                .orElseThrow(() -> new ResourceNotFoundException("Note", noteId));
        if (dto.getTitle() != null)    note.setTitle(dto.getTitle());
        if (dto.getContent() != null)  note.setContent(dto.getContent());
        if (dto.getCategory() != null) note.setCategory(dto.getCategory());
        if (dto.getIsPinned() != null) note.setIsPinned(dto.getIsPinned());
        if (dto.getIsBookmarked() != null) note.setIsBookmarked(dto.getIsBookmarked());
        if (dto.getColor() != null)    note.setColor(dto.getColor());
        if (dto.getTags() != null)     note.setTags(dto.getTags());
        note.setUpdatedAt(LocalDateTime.now());
        return MapperUtil.toNoteDTO(noteRepository.save(note));
    }

    public void deleteNote(Long noteId) {
        if (!noteRepository.existsById(noteId))
            throw new ResourceNotFoundException("Note", noteId);
        noteRepository.deleteById(noteId);
    }

    public NoteDTO togglePin(Long noteId) {
        Note note = noteRepository.findById(noteId)
                .orElseThrow(() -> new ResourceNotFoundException("Note", noteId));
        note.setIsPinned(!note.getIsPinned());
        return MapperUtil.toNoteDTO(noteRepository.save(note));
    }
}
