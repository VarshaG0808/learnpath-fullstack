package com.learnpath.controller;

import com.learnpath.dto.course.CourseResponse;
import com.learnpath.dto.enrollment.EnrollmentResponse;
import com.learnpath.dto.lesson.LessonResponse;
import com.learnpath.entity.enums.ProgressStatus;
import com.learnpath.exception.ForbiddenActionException;
import com.learnpath.repository.EnrollmentRepository;
import com.learnpath.security.UserPrincipal;
import com.learnpath.service.CourseService;
import com.learnpath.service.EnrollmentService;
import com.learnpath.service.LessonService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * All endpoints here require ROLE_STUDENT (enforced in SecurityConfig).
 * studentId is always resolved from the authenticated JWT principal, never
 * trusted from the client, so one student can never act on another's data.
 */
@RestController
@RequestMapping("/api/student")
@RequiredArgsConstructor
public class StudentController {

    private final CourseService courseService;
    private final EnrollmentService enrollmentService;
    private final LessonService lessonService;
    private final EnrollmentRepository enrollmentRepository;

    @GetMapping("/courses")
    public ResponseEntity<List<CourseResponse>> browseCourses() {
        return ResponseEntity.ok(courseService.getApprovedCourses());
    }

    @PostMapping("/enroll")
    public ResponseEntity<EnrollmentResponse> enroll(@AuthenticationPrincipal UserPrincipal principal,
                                                       @RequestParam Long courseId,
                                                       @RequestParam(required = false) Long studentId) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(enrollmentService.enroll(principal.getId(), courseId));
    }

    @GetMapping("/enrollments")
    public ResponseEntity<List<EnrollmentResponse>> myEnrollments(@AuthenticationPrincipal UserPrincipal principal,
                                                                    @RequestParam(required = false) Long studentId) {
        return ResponseEntity.ok(enrollmentService.getEnrollmentsForStudent(principal.getId()));
    }

    @PutMapping("/progress")
    public ResponseEntity<EnrollmentResponse> updateProgress(@AuthenticationPrincipal UserPrincipal principal,
                                                               @RequestParam Long enrollmentId,
                                                               @RequestParam ProgressStatus status) {
        return ResponseEntity.ok(enrollmentService.updateProgress(enrollmentId, principal.getId(), status));
    }

    /** Not in the original spec's endpoint list: lets an enrolled student open the lesson content. */
    @GetMapping("/course/{courseId}/lessons")
    public ResponseEntity<List<LessonResponse>> lessonsForEnrolledCourse(@AuthenticationPrincipal UserPrincipal principal,
                                                                          @PathVariable Long courseId) {
        boolean enrolled = enrollmentRepository.existsByStudentIdAndCourseId(principal.getId(), courseId);
        if (!enrolled) {
            throw new ForbiddenActionException("Enroll in this course to view its lessons");
        }
        return ResponseEntity.ok(lessonService.getLessonsForCourse(courseId));
    }
}
