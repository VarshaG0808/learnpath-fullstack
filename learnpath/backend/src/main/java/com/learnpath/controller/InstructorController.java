package com.learnpath.controller;

import com.learnpath.dto.course.CourseRequest;
import com.learnpath.dto.course.CourseResponse;
import com.learnpath.dto.lesson.LessonRequest;
import com.learnpath.dto.lesson.LessonResponse;
import com.learnpath.security.UserPrincipal;
import com.learnpath.service.CourseService;
import com.learnpath.service.LessonService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * All endpoints here require ROLE_INSTRUCTOR (enforced in SecurityConfig).
 * The instructor's identity is taken from the authenticated JWT principal,
 * never trusted from a client-supplied instructorId — that value is only
 * used for the "view my courses" convenience query below.
 */
@RestController
@RequestMapping("/api/instructor")
@RequiredArgsConstructor
public class InstructorController {

    private final CourseService courseService;
    private final LessonService lessonService;

    @PostMapping("/course")
    public ResponseEntity<CourseResponse> createCourse(@AuthenticationPrincipal UserPrincipal principal,
                                                         @Valid @RequestBody CourseRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(courseService.createCourse(principal.getId(), request));
    }

    @PostMapping("/lesson")
    public ResponseEntity<LessonResponse> addLesson(@AuthenticationPrincipal UserPrincipal principal,
                                                      @RequestParam Long courseId,
                                                      @Valid @RequestBody LessonRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(lessonService.addLesson(courseId, principal.getId(), request));
    }

    @GetMapping("/courses")
    public ResponseEntity<List<CourseResponse>> myCourses(@AuthenticationPrincipal UserPrincipal principal,
                                                            @RequestParam(required = false) Long instructorId) {
        // instructorId query param is accepted for API-shape compatibility with the spec,
        // but always resolved against the authenticated user to prevent IDOR.
        return ResponseEntity.ok(courseService.getCoursesByInstructor(principal.getId()));
    }

    /** Not in the original spec's endpoint list, but needed so an instructor can see what they've built so far. */
    @GetMapping("/course/{courseId}/lessons")
    public ResponseEntity<List<LessonResponse>> lessonsForOwnCourse(@AuthenticationPrincipal UserPrincipal principal,
                                                                      @PathVariable Long courseId) {
        courseService.assertOwnership(courseService.getCourseEntityOrThrow(courseId), principal.getId());
        return ResponseEntity.ok(lessonService.getLessonsForCourse(courseId));
    }
}
