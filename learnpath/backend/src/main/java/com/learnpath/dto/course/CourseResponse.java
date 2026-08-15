package com.learnpath.dto.course;

import com.learnpath.entity.Course;
import com.learnpath.entity.enums.CourseStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class CourseResponse {
    private Long id;
    private String title;
    private String description;
    private String category;
    private String level;
    private Double price;
    private Double originalPrice;
    private Double rating;
    private Integer ratingCount;
    private Double durationHours;
    private String thumbnailUrl;
    private CourseStatus status;
    private Long instructorId;
    private String instructorUsername;
    private int lessonCount;
    private LocalDateTime createdAt;

    public static CourseResponse fromEntity(Course course) {
        return CourseResponse.builder()
                .id(course.getId())
                .title(course.getTitle())
                .description(course.getDescription())
                .category(course.getCategory())
                .level(course.getLevel() != null ? course.getLevel() : "All Levels")
                .price(course.getPrice() != null ? course.getPrice() : 19.99)
                .originalPrice(course.getOriginalPrice() != null ? course.getOriginalPrice() : 89.99)
                .rating(course.getRating() != null ? course.getRating() : 4.8)
                .ratingCount(course.getRatingCount() != null ? course.getRatingCount() : 1250)
                .durationHours(course.getDurationHours() != null ? course.getDurationHours() : 12.5)
                .thumbnailUrl(course.getThumbnailUrl())
                .status(course.getStatus())
                .instructorId(course.getInstructor().getId())
                .instructorUsername(course.getInstructor().getUsername())
                .lessonCount(course.getLessons() == null ? 0 : course.getLessons().size())
                .createdAt(course.getCreatedAt())
                .build();
    }
}
