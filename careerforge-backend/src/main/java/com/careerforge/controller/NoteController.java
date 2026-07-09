package com.careerforge.controller;

import com.careerforge.dto.*;
import com.careerforge.service.NoteService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notes")
@RequiredArgsConstructor
public class NoteController {

    private final NoteService noteService;

    @GetMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<List<NoteDTO>>> getNotes(@PathVariable Long userId) {
        return ResponseEntity.ok(ApiResponse.success(noteService.getNotesByUser(userId), "Notes fetched"));
    }

    @PostMapping("/user/{userId}")
    public ResponseEntity<ApiResponse<NoteDTO>> create(@PathVariable Long userId,
                                                        @Valid @RequestBody NoteDTO dto) {
        return ResponseEntity.ok(ApiResponse.success(noteService.createNote(userId, dto), "Note created"));
    }

    @PutMapping("/{noteId}")
    public ResponseEntity<ApiResponse<NoteDTO>> update(@PathVariable Long noteId,
                                                        @RequestBody NoteDTO dto) {
        return ResponseEntity.ok(ApiResponse.success(noteService.updateNote(noteId, dto), "Note updated"));
    }

    @DeleteMapping("/{noteId}")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long noteId) {
        noteService.deleteNote(noteId);
        return ResponseEntity.ok(ApiResponse.success(null, "Note deleted"));
    }

    @PatchMapping("/{noteId}/pin")
    public ResponseEntity<ApiResponse<NoteDTO>> togglePin(@PathVariable Long noteId) {
        return ResponseEntity.ok(ApiResponse.success(noteService.togglePin(noteId), "Pin toggled"));
    }
}
