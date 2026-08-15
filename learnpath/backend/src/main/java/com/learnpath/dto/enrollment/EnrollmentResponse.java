package com.learnpath.dto.enrollment;

import com.learnpath.entity.Enrollment;
import com.learnpath.entity.enums.ProgressStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class EnrollmentResponse {
    private Long id;
    private Long studentId;
    private String studentUsername;
    private Long courseId;
    private String courseTitle;
    private LocalDateTime enrollDate;
    private ProgressStatus progressStatus;

    public static EnrollmentResponse fromEntity(Enrollment enrollment) {
        return EnrollmentResponse.builder()
                .id(enrollment.getId())
                .studentId(enrollment.getStudent().getId())
                .studentUsername(enrollment.getStudent().getUsername())
                .courseId(enrollment.getCourse().getId())
                .courseTitle(enrollment.getCourse().getTitle())
                .enrollDate(enrollment.getEnrollDate())
                .progressStatus(enrollment.getProgressStatus())
                .build();
    }
}
