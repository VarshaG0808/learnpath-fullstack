package com.learnpath.repository;

import com.learnpath.entity.Lesson;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LessonRepository extends JpaRepository<Lesson, Long> {
    List<Lesson> findByCourseIdOrderByOrderNumberAsc(Long courseId);
    long countByCourseId(Long courseId);
}
