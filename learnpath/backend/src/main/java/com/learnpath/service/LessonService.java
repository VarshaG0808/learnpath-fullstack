package com.learnpath.service;

import com.learnpath.dto.lesson.LessonRequest;
import com.learnpath.dto.lesson.LessonResponse;
import com.learnpath.entity.Course;
import com.learnpath.entity.Lesson;
import com.learnpath.repository.LessonRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LessonService {

    private final LessonRepository lessonRepository;
    private final CourseService courseService;

    @Transactional
    public LessonResponse addLesson(Long courseId, Long instructorId, LessonRequest request) {
        Course course = courseService.getCourseEntityOrThrow(courseId);
        courseService.assertOwnership(course, instructorId);

        Lesson lesson = Lesson.builder()
                .title(request.getTitle())
                .content(request.getContent())
                .orderNumber(request.getOrderNumber())
                .course(course)
                .build();

        return LessonResponse.fromEntity(lessonRepository.save(lesson));
    }

    @Transactional(readOnly = true)
    public List<LessonResponse> getLessonsForCourse(Long courseId) {
        return lessonRepository.findByCourseIdOrderByOrderNumberAsc(courseId).stream()
                .map(LessonResponse::fromEntity)
                .toList();
    }
}
