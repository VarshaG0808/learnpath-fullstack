package com.learnpath.dto.course;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class CourseRequest {

    @NotBlank(message = "Title is required")
    @Size(max = 150)
    private String title;

    @Size(max = 2000)
    private String description;

    @NotBlank(message = "Category is required")
    private String category;

    private String level;

    private Double price;

    private Double originalPrice;

    private Double durationHours;

    private String thumbnailUrl;
}
