package com.learnpath.dto.lesson;

import com.learnpath.entity.Lesson;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class LessonResponse {
    private Long id;
    private String title;
    private String content;
    private Integer orderNumber;
    private Long courseId;

    public static LessonResponse fromEntity(Lesson lesson) {
        return LessonResponse.builder()
                .id(lesson.getId())
                .title(lesson.getTitle())
                .content(lesson.getContent())
                .orderNumber(lesson.getOrderNumber())
                .courseId(lesson.getCourse().getId())
                .build();
    }
}
