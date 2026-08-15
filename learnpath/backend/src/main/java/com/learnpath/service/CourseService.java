package com.learnpath.service;

import com.learnpath.dto.course.CourseRequest;
import com.learnpath.dto.course.CourseResponse;
import com.learnpath.entity.Course;
import com.learnpath.entity.User;
import com.learnpath.entity.enums.CourseStatus;
import com.learnpath.exception.ForbiddenActionException;
import com.learnpath.exception.ResourceNotFoundException;
import com.learnpath.repository.CourseRepository;
import com.learnpath.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CourseService {

    private final CourseRepository courseRepository;
    private final UserRepository userRepository;

    @Transactional
    public CourseResponse createCourse(Long instructorId, CourseRequest request) {
        User instructor = userRepository.findById(instructorId)
                .orElseThrow(() -> new ResourceNotFoundException("Instructor not found"));

        Course course = Course.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .category(request.getCategory())
                .level(request.getLevel() != null && !request.getLevel().isBlank() ? request.getLevel() : "All Levels")
                .price(request.getPrice() != null ? request.getPrice() : 19.99)
                .originalPrice(request.getOriginalPrice() != null ? request.getOriginalPrice() : 89.99)
                .durationHours(request.getDurationHours() != null ? request.getDurationHours() : 12.5)
                .thumbnailUrl(request.getThumbnailUrl())
                .status(CourseStatus.PENDING)
                .instructor(instructor)
                .build();

        return CourseResponse.fromEntity(courseRepository.save(course));
    }

    @Transactional(readOnly = true)
    public List<CourseResponse> getCoursesByInstructor(Long instructorId) {
        return courseRepository.findByInstructorId(instructorId).stream()
                .map(CourseResponse::fromEntity)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<CourseResponse> getApprovedCourses() {
        return courseRepository.findByStatus(CourseStatus.APPROVED).stream()
                .map(CourseResponse::fromEntity)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<CourseResponse> getAllCourses() {
        return courseRepository.findAll().stream()
                .map(CourseResponse::fromEntity)
                .toList();
    }

    @Transactional(readOnly = true)
    public Course getCourseEntityOrThrow(Long courseId) {
        return courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found: " + courseId));
    }

    @Transactional(readOnly = true)
    public CourseResponse getCourseById(Long courseId) {
        return CourseResponse.fromEntity(getCourseEntityOrThrow(courseId));
    }

    /** Verifies the given instructor owns the course; throws otherwise. */
    public void assertOwnership(Course course, Long instructorId) {
        if (!course.getInstructor().getId().equals(instructorId)) {
            throw new ForbiddenActionException("You do not own this course");
        }
    }

    @Transactional
    public CourseResponse updateStatus(Long courseId, CourseStatus status) {
        Course course = getCourseEntityOrThrow(courseId);
        course.setStatus(status);
        return CourseResponse.fromEntity(courseRepository.save(course));
    }
}
