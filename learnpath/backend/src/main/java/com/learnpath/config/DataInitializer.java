package com.learnpath.config;

import com.learnpath.entity.Course;
import com.learnpath.entity.Lesson;
import com.learnpath.entity.User;
import com.learnpath.entity.enums.CourseStatus;
import com.learnpath.entity.enums.Role;
import com.learnpath.repository.CourseRepository;
import com.learnpath.repository.LessonRepository;
import com.learnpath.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final CourseRepository courseRepository;
    private final LessonRepository lessonRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        if (courseRepository.count() == 0) {
            log.info("Seeding Udemy-like platform data...");
            seedData();
            log.info("Data seeding completed successfully!");
        } else {
            log.info("Database already contains course data, skipping seed.");
        }
    }

    private User getOrCreateUser(String username, String email, String rawPassword, Role role) {
        return userRepository.findByUsername(username).orElseGet(() -> 
            userRepository.save(User.builder()
                    .username(username)
                    .email(email)
                    .password(passwordEncoder.encode(rawPassword))
                    .role(role)
                    .build())
        );
    }

    private void seedData() {
        // 1. Create Instructors
        User angela = getOrCreateUser("dr_angela", "angela@learnpath.com", "password123", Role.INSTRUCTOR);
        User colt = getOrCreateUser("colt_steele", "colt@learnpath.com", "password123", Role.INSTRUCTOR);
        User max = getOrCreateUser("max_schwarz", "max@learnpath.com", "password123", Role.INSTRUCTOR);
        User brad = getOrCreateUser("brad_traversy", "brad@learnpath.com", "password123", Role.INSTRUCTOR);
        User stefanie = getOrCreateUser("stefanie_rice", "stefanie@learnpath.com", "password123", Role.INSTRUCTOR);

        // 2. Create Students & Admin
        getOrCreateUser("student1", "student1@example.com", "password123", Role.STUDENT);
        getOrCreateUser("alex_learner", "alex@example.com", "password123", Role.STUDENT);
        getOrCreateUser("admin", "admin@learnpath.com", "admin123", Role.ADMIN);

        // 3. Create Courses
        Course webBootcamp = courseRepository.save(Course.builder()
                .title("The Complete 2026 Web Development Bootcamp")
                .description("Become a full-stack web developer with just ONE course. Includes HTML, CSS, JavaScript, Node, React, PostgreSQL, Web3 and DApps!")
                .category("Web Development")
                .level("All Levels")
                .price(14.99)
                .originalPrice(84.99)
                .rating(4.9)
                .ratingCount(12450)
                .durationHours(65.5)
                .thumbnailUrl("https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800&q=80")
                .status(CourseStatus.APPROVED)
                .instructor(angela)
                .build());

        seedLessons(webBootcamp, List.of(
                new String[]{"01. Introduction to Web Development & Setup", "Welcome to the bootcamp! In this module, you will set up your code editor (VS Code), learn how the internet works, HTTP protocols, and build your very first index.html webpage with HTML5 semantics."},
                new String[]{"02. CSS Modern Layouts & Flexbox/Grid", "Master modern CSS styling. Learn CSS Variables, Flexbox centering, Grid layouts, media queries for responsive mobile design, and glassmorphism UI design patterns."},
                new String[]{"03. JavaScript ES6+ Core & DOM Manipulation", "Learn core JavaScript programming concepts: variables, functions, ES6 arrow syntax, promises, async/await, fetching APIs, and dynamic DOM manipulation with event listeners."},
                new String[]{"04. React 18 & Component-Driven Architecture", "Step into front-end engineering with React! Master React Hooks (useState, useEffect, useMemo, useContext), custom hooks, state management, and building single page apps."},
                new String[]{"05. Node.js & Express REST APIs", "Build robust backend microservices using Node.js and Express framework. Learn routing, middleware, CORS, JWT authentication, and connecting to relational SQL databases."}
        ));

        Course pythonMl = courseRepository.save(Course.builder()
                .title("Python for Data Science & Machine Learning Essentials")
                .description("Learn how to use NumPy, Pandas, Seaborn, Matplotlib, Plotly, Scikit-Learn, Machine Learning, TensorFlow, and Deep Learning in Python!")
                .category("Data Science")
                .level("Intermediate")
                .price(19.99)
                .originalPrice(94.99)
                .rating(4.8)
                .ratingCount(8910)
                .durationHours(42.0)
                .thumbnailUrl("https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80")
                .status(CourseStatus.APPROVED)
                .instructor(colt)
                .build());

        seedLessons(pythonMl, List.of(
                new String[]{"01. Python Data Analysis with NumPy & Pandas", "Introduction to high-performance vector calculations using NumPy arrays. Learn Pandas DataFrames, indexing, data cleaning, handling missing values, and group-by aggregations."},
                new String[]{"02. Data Visualization with Seaborn & Matplotlib", "Transform raw numbers into stunning visual charts. Create scatter plots, histograms, heatmaps, and interactive dashboards to reveal key business insights."},
                new String[]{"03. Supervised Machine Learning Algorithms", "Understand Linear & Logistic Regression, Decision Trees, Random Forests, and Support Vector Machines (SVM). Evaluate models using Precision, Recall, and ROC-AUC curves."},
                new String[]{"04. Neural Networks & Deep Learning with PyTorch", "Build deep neural networks from scratch. Learn forward/backward propagation, activation functions (ReLU, Sigmoid), optimizer loss reduction, and image classification."}
        ));

        Course springBoot = courseRepository.save(Course.builder()
                .title("Mastering Spring Boot 3 & Microservices Architecture")
                .description("Build production-ready Java Spring Boot applications with Spring Security, Spring Data JPA, Spring Cloud, Kafka, Docker, and Kubernetes deployment.")
                .category("Software Engineering")
                .level("Advanced")
                .price(16.99)
                .originalPrice(79.99)
                .rating(4.9)
                .ratingCount(6230)
                .durationHours(38.0)
                .thumbnailUrl("https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80")
                .status(CourseStatus.APPROVED)
                .instructor(max)
                .build());

        seedLessons(springBoot, List.of(
                new String[]{"01. Spring Boot 3 Foundations & Inversion of Control", "Deep dive into Spring Core, Beans, Dependency Injection (@Autowired, Constructor injection), component scanning, and application environment profiles."},
                new String[]{"02. Spring Data JPA & Database Migration", "Master ORM mapping with JPA/Hibernate. Learn entity relationships (@OneToMany, @ManyToMany), custom repository queries, transactions, and Flyway database migrations."},
                new String[]{"03. Stateless Authentication with Spring Security 6 & JWT", "Secure REST APIs using Spring Security 6. Implement OAuth2, stateless JWT tokens, role-based authorization rules, and CORS configuration."}
        ));

        Course designFigma = courseRepository.save(Course.builder()
                .title("UI/UX Design Masterclass: Figma to Product Design")
                .description("Master Figma from scratch. Learn user research, wireframing, component design systems, auto-layout 5.0, visual hierarchy, and interactive prototypes.")
                .category("Design")
                .level("Beginner")
                .price(12.99)
                .originalPrice(69.99)
                .rating(4.7)
                .ratingCount(4120)
                .durationHours(22.5)
                .thumbnailUrl("https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80")
                .status(CourseStatus.APPROVED)
                .instructor(stefanie)
                .build());

        seedLessons(designFigma, List.of(
                new String[]{"01. Fundamentals of Visual Hierarchy & Typography", "Learn color theory, grid systems, font pairings, visual contrast, and spacing guidelines that make modern apps look polished and intuitive."},
                new String[]{"02. Figma Auto-Layout & Design Tokens", "Master Figma Auto-Layout constraints, responsive frames, component variants, design tokens, and building scalable UI design libraries."}
        ));

        Course nextjsHandbook = courseRepository.save(Course.builder()
                .title("Full Stack Next.js 14 & TypeScript Masterclass")
                .description("Build ultra-fast modern web apps with Next.js App Router, React Server Components, Server Actions, Tailwind CSS, Prisma ORM, and NextAuth.js.")
                .category("Web Development")
                .level("Intermediate")
                .price(17.99)
                .originalPrice(89.99)
                .rating(4.9)
                .ratingCount(9840)
                .durationHours(28.0)
                .thumbnailUrl("https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&q=80")
                .status(CourseStatus.APPROVED)
                .instructor(brad)
                .build());

        seedLessons(nextjsHandbook, List.of(
                new String[]{"01. Next.js App Router & Server Components", "Understand client vs server components, file-system routing, layout nesting, loading skeletons, and server-side rendering performance."},
                new String[]{"02. Full Stack Data Mutations with Server Actions", "Perform type-safe server database mutations without writing boilerplate REST API endpoints. Integrates Prisma ORM seamlessly."}
        ));

        Course awsCloud = courseRepository.save(Course.builder()
                .title("AWS Certified Solutions Architect Associate 2026")
                .description("Pass the AWS Certified Solutions Architect exam! Learn EC2, VPC, S3, IAM, CloudFront, RDS, DynamoDB, Lambda, and CloudFormation hands-on.")
                .category("Cloud & IT")
                .level("All Levels")
                .price(24.99)
                .originalPrice(119.99)
                .rating(4.8)
                .ratingCount(15300)
                .durationHours(45.0)
                .thumbnailUrl("https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80")
                .status(CourseStatus.APPROVED)
                .instructor(colt)
                .build());

        seedLessons(awsCloud, List.of(
                new String[]{"01. AWS Identity & Access Management (IAM)", "Configure users, roles, policies, multi-factor authentication (MFA), and zero-trust security infrastructure on AWS cloud."},
                new String[]{"02. Amazon EC2 Compute & Virtual Private Cloud (VPC)", "Launch Linux/Windows instances, configure Auto Scaling Groups, Elastic Load Balancers (ALB), subnets, routing tables, and security groups."}
        ));
    }

    private void seedLessons(Course course, List<String[]> lessonData) {
        int order = 1;
        for (String[] item : lessonData) {
            lessonRepository.save(Lesson.builder()
                    .title(item[0])
                    .content(item[1])
                    .orderNumber(order++)
                    .course(course)
                    .build());
        }
    }
}
