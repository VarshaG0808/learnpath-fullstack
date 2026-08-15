package com.learnpath.controller;

import com.learnpath.dto.course.CourseResponse;
import com.learnpath.entity.enums.CourseStatus;
import com.learnpath.service.CourseService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/** All endpoints here require ROLE_ADMIN (enforced in SecurityConfig). */
@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final CourseService courseService;

    @GetMapping("/courses")
    public List<CourseResponse> allCourses() {
        return courseService.getAllCourses();
    }

    @PutMapping("/course/{courseId}")
    public CourseResponse setCourseStatus(@PathVariable Long courseId,
                                           @RequestParam CourseStatus status) {
        return courseService.updateStatus(courseId, status);
    }
}
