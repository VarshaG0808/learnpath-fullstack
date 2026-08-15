package com.learnpath.controller;

import com.learnpath.dto.course.CourseResponse;
import com.learnpath.dto.lesson.LessonResponse;
import com.learnpath.entity.enums.CourseStatus;
import com.learnpath.repository.CourseRepository;
import com.learnpath.repository.UserRepository;
import com.learnpath.entity.enums.Role;
import com.learnpath.service.CourseService;
import com.learnpath.service.LessonService;
import lombok.Builder;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/public")
@RequiredArgsConstructor
public class PublicController {

    private final CourseService courseService;
    private final LessonService lessonService;
    private final CourseRepository courseRepository;
    private final UserRepository userRepository;

    @GetMapping("/courses")
    public ResponseEntity<List<CourseResponse>> getPublicCourses(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String category) {
        
        List<CourseResponse> approved = courseService.getApprovedCourses();

        if (category != null && !category.isBlank() && !"All".equalsIgnoreCase(category)) {
            approved = approved.stream()
                    .filter(c -> c.getCategory() != null && c.getCategory().equalsIgnoreCase(category))
                    .toList();
        }

        if (search != null && !search.isBlank()) {
            String q = search.toLowerCase();
            approved = approved.stream()
                    .filter(c -> (c.getTitle() != null && c.getTitle().toLowerCase().contains(q)) ||
                                 (c.getDescription() != null && c.getDescription().toLowerCase().contains(q)) ||
                                 (c.getCategory() != null && c.getCategory().toLowerCase().contains(q)) ||
                                 (c.getInstructorUsername() != null && c.getInstructorUsername().toLowerCase().contains(q)))
                    .toList();
        }

        return ResponseEntity.ok(approved);
    }

    @GetMapping("/courses/{id}")
    public ResponseEntity<CourseResponse> getCourseDetail(@PathVariable Long id) {
        return ResponseEntity.ok(courseService.getCourseById(id));
    }

    @GetMapping("/courses/{id}/lessons")
    public ResponseEntity<List<LessonResponse>> getPublicLessonsPreview(@PathVariable Long id) {
        return ResponseEntity.ok(lessonService.getLessonsForCourse(id));
    }

    @GetMapping("/instructors")
    public ResponseEntity<List<InstructorInfo>> getInstructors() {
        List<InstructorInfo> list = userRepository.findByRole(Role.INSTRUCTOR).stream()
                .map(u -> InstructorInfo.builder()
                        .id(u.getId())
                        .username(u.getUsername())
                        .email(u.getEmail())
                        .courseCount(courseRepository.findByInstructorId(u.getId()).size())
                        .build())
                .toList();
        return ResponseEntity.ok(list);
    }

    @GetMapping("/categories")
    public ResponseEntity<List<CategoryInfo>> getCategories() {
        Map<String, Integer> counts = new HashMap<>();
        courseRepository.findByStatus(CourseStatus.APPROVED).forEach(c -> {
            String cat = c.getCategory() != null ? c.getCategory() : "General";
            counts.put(cat, counts.getOrDefault(cat, 0) + 1);
        });

        List<CategoryInfo> list = counts.entrySet().stream()
                .map(e -> new CategoryInfo(e.getKey(), e.getValue()))
                .toList();

        return ResponseEntity.ok(list);
    }

    @Data
    @Builder
    public static class InstructorInfo {
        private Long id;
        private String username;
        private String email;
        private int courseCount;
    }

    @Data
    public static class CategoryInfo {
        private String name;
        private int courseCount;

        public CategoryInfo(String name, int courseCount) {
            this.name = name;
            this.courseCount = courseCount;
        }
    }
}
