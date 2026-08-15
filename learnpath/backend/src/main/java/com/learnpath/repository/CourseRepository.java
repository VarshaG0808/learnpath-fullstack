package com.learnpath.repository;

import com.learnpath.entity.Course;
import com.learnpath.entity.enums.CourseStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CourseRepository extends JpaRepository<Course, Long> {
    List<Course> findByStatus(CourseStatus status);
    List<Course> findByInstructorId(Long instructorId);
}
