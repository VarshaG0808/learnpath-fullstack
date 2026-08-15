package com.learnpath.service;

import com.learnpath.dto.enrollment.EnrollmentResponse;
import com.learnpath.entity.Course;
import com.learnpath.entity.Enrollment;
import com.learnpath.entity.User;
import com.learnpath.entity.enums.CourseStatus;
import com.learnpath.entity.enums.ProgressStatus;
import com.learnpath.exception.DuplicateResourceException;
import com.learnpath.exception.ForbiddenActionException;
import com.learnpath.exception.ResourceNotFoundException;
import com.learnpath.repository.EnrollmentRepository;
import com.learnpath.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;
    private final UserRepository userRepository;
    private final CourseService courseService;

    @Transactional
    public EnrollmentResponse enroll(Long studentId, Long courseId) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
        Course course = courseService.getCourseEntityOrThrow(courseId);

        if (course.getStatus() != CourseStatus.APPROVED) {
            throw new ForbiddenActionException("Cannot enroll in a course that is not approved");
        }
        if (enrollmentRepository.existsByStudentIdAndCourseId(studentId, courseId)) {
            throw new DuplicateResourceException("Already enrolled in this course");
        }

        Enrollment enrollment = Enrollment.builder()
                .student(student)
                .course(course)
                .progressStatus(ProgressStatus.ENROLLED)
                .build();

        return EnrollmentResponse.fromEntity(enrollmentRepository.save(enrollment));
    }

    @Transactional(readOnly = true)
    public List<EnrollmentResponse> getEnrollmentsForStudent(Long studentId) {
        return enrollmentRepository.findByStudentId(studentId).stream()
                .map(EnrollmentResponse::fromEntity)
                .toList();
    }

    @Transactional
    public EnrollmentResponse updateProgress(Long enrollmentId, Long studentId, ProgressStatus status) {
        Enrollment enrollment = enrollmentRepository.findById(enrollmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Enrollment not found: " + enrollmentId));

        if (!enrollment.getStudent().getId().equals(studentId)) {
            throw new ForbiddenActionException("You cannot modify another student's enrollment");
        }

        enrollment.setProgressStatus(status);
        return EnrollmentResponse.fromEntity(enrollmentRepository.save(enrollment));
    }
}
