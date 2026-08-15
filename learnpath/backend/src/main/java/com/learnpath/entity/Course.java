package com.learnpath.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.learnpath.entity.enums.CourseStatus;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "courses")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Course {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String title;

    @Column(length = 2000)
    private String description;

    @Column(length = 100)
    private String category;

    @Column(length = 50)
    @Builder.Default
    private String level = "All Levels";

    @Builder.Default
    private Double price = 19.99;

    @Builder.Default
    private Double originalPrice = 89.99;

    @Builder.Default
    private Double rating = 4.8;

    @Builder.Default
    private Integer ratingCount = 1250;

    @Builder.Default
    private Double durationHours = 12.5;

    @Column(length = 500)
    private String thumbnailUrl;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    @Builder.Default
    private CourseStatus status = CourseStatus.PENDING;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "instructor_id", nullable = false)
    private User instructor;

    @OneToMany(mappedBy = "course", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("orderNumber ASC")
    @JsonIgnore
    @Builder.Default
    private List<Lesson> lessons = new ArrayList<>();

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    public void onCreate() {
        createdAt = LocalDateTime.now();
    }
}